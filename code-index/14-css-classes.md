# CSS 类索引、变量与断点

按 class 名反查：在哪条 CSS 规则里定义、哪些 HTML 元素用到、哪些 JS 字符串里出现。JS 一列是按「字符串中出现同名词」匹配的，拼接出来的 class 名匹配不到。

[← 返回索引首页](README.md)

## `public/_v024/minigames/pass`（763 个 class）

- 只在 CSS 中出现、HTML/JS 里没找到同名词的（40）：`dex-source-list` `ghost` `green` `kind-activity` `kind-announce` `kind-update` `mk-bg-down` `mk-kind-earnings` `mk-kind-liq` `mk-kind-macro` `mk-kind-review` `mk-kind-rumor` `mk-kind-split` `mk-side-long` `mk-side-short` `num` `pen-time` `pin-farm` `pin-inn` `pin-ranch` `plot-issue` `plot-ready` `pond-empty` `pond-ready` `r-common` `r-epic` `r-legendary` `r-rare` `r-ultimate` `task-diff-1` `task-diff-2` `task-diff-3` `token` `tone-farm` `tone-inn` `tone-issue` `tone-pond` `tone-process` `tone-ranch` `tone-ready`
- 在 HTML/JS 中出现但没有任何 CSS 规则的（2）：`me-id` `top-btn-help`

| class | CSS 规则 | HTML | JS |
|---|---|---|---|
| `account-status` | style.css:441 ui.css:377 ui.css:457 ui.css:458 ui.css:459 | index.html:419 |  |
| `active` | market.css:107 market.css:427 style.css:475 style.css:897 style.css:904 ui.css:115 …+6 | index.html:89 | app.js:629 app.js:631 app.js:633 app.js:749 app.js:974 app.js:1204 …+5 |
| `almanac` | ui.css:303 | index.html:163 |  |
| `almanac-date` | ui.css:36 ui.css:304 ui.css:305 ui.css:306 | index.html:164 |  |
| `almanac-lines` | ui.css:307 ui.css:308 ui.css:309 ui.css:310 ui.css:311 | index.html:165 |  |
| `art` | style.css:379 style.css:385 style.css:412 style.css:413 style.css:816 ui.css:422 …+7 |  | app.js:851 card-viewer.js:32 art-assets.js:13 pass-model.js:79 reveal.js:299 showcase.js:63 …+1 |
| `art-creature` | base.css:440 base.css:444 base.css:454 base.css:459 base.css:463 |  | art-assets.js:92 |
| `art-token` | base.css:418 base.css:425 base.css:433 base.css:436 |  | art-assets.js:64 |
| `at-right` | market.css:196 |  | market-chart.js:181 |
| `auth-field` | ui.css:119 ui.css:120 ui.css:121 ui.css:122 | index.html:94 index.html:95 index.html:96 |  |
| `auth-form` | style.css:111 style.css:112 style.css:113 style.css:122 style.css:123 ui.css:118 …+1 | index.html:93 | app.js:1380 app.js:1771 market.js:707 |
| `auth-tab` | ui.css:116 ui.css:117 | index.html:89 index.html:90 |  |
| `auth-tabs` | ui.css:112 ui.css:113 ui.css:114 ui.css:115 | index.html:88 |  |
| `avatar` | market.css:346 market.css:347 showcase.css:28 showcase.css:29 ui.css:453 ui.css:454 …+2 |  | avatar.js:11 avatar.js:16 ui-friends.js:15 profile-edit.js:88 |
| `back` | card-viewer.css:79 |  | card-viewer.js:40 card-viewer.js:100 |
| `badge` | style.css:386 |  | app.js:558 app.js:1182 app.js:1213 app.js:1237 card-viewer.js:99 |
| `bag-copy` | light.css:236 light.css:237 overlays.css:45 overlays.css:46 overlays.css:47 responsive.css:211 …+1 |  | ui-modals.js:32 |
| `bag-count` | light.css:238 light.css:239 overlays.css:48 overlays.css:49 overlays.css:50 |  | ui-modals.js:34 |
| `bag-empty` | light.css:241 light.css:242 light.css:243 overlays.css:53 overlays.css:54 overlays.css:55 …+1 |  | ui-friends.js:181 ui-modals.js:89 |
| `bag-list` | light.css:328 light.css:329 light.css:330 overlays.css:33 ui-refresh.css:10 ui-refresh.css:15 …+3 |  | ui-modals.js:102 |
| `bag-merchant-tag` | light.css:269 overlays.css:138 |  | ui-modals.js:27 |
| `bag-note` | light.css:240 overlays.css:52 |  | ui-friends.js:191 ui-modals.js:103 |
| `bag-quality` | light.css:244 overlays.css:59 |  | ui-modals.js:33 |
| `bag-row` | light.css:235 overlays.css:34 overlays.css:51 responsive.css:210 |  | ui-modals.js:30 |
| `bag-summary` | light.css:229 light.css:230 light.css:231 overlays.css:1 overlays.css:6 overlays.css:16 …+1 |  | ui-friends.js:189 ui-modals.js:98 |
| `bag-token` | overlays.css:44 |  | ui-modals.js:31 ui-modals.js:50 ui-process.js:84 |
| `balance-pill` | style.css:210 style.css:222 style.css:223 style.css:489 style.css:575 style.css:588 …+3 | index.html:124 |  |
| `balance-popover` | style.css:236 | index.html:128 |  |
| `balance-popover-label` | style.css:250 | index.html:129 |  |
| `balance-popover-value` | style.css:257 ui.css:36 | index.html:130 |  |
| `balance-wrap` | style.css:209 | index.html:123 |  |
| `bar` | reveal.css:62 reveal.css:63 |  | market-chart.js:174 reveal.js:104 |
| `batch-bar` | inn.css:210 inn.css:211 light.css:208 light.css:209 |  | ui-inn.js:145 |
| `batch-done` | inn.css:209 inn.css:214 inn.css:215 inn.css:216 inn.css:217 inn.css:263 …+2 |  | ui-inn.js:155 |
| `batch-idle` | inn.css:209 inn.css:214 inn.css:215 inn.css:216 inn.css:217 inn.css:263 …+2 |  | ui-inn.js:158 |
| `batch-line` | inn.css:212 inn.css:213 light.css:210 light.css:211 |  | ui-inn.js:146 |
| `batch-live` | inn.css:209 |  | ui-inn.js:144 |
| `batch-note` | inn.css:214 inn.css:263 inn.css:264 inn.css:265 inn.css:266 light.css:212 …+4 |  | ui-inn.js:141 ui-inn.js:147 ui-inn.js:154 |
| `batch-panel` | inn.css:209 |  | ui-inn.js:161 |
| `batch-penalty` | inn.css:267 light.css:221 |  | ui-inn.js:153 |
| `boot` | style.css:92 style.css:100 ui.css:60 ui.css:61 ui.css:62 | index.html:72 |  |
| `boot-note` | style.css:101 | index.html:75 | index.html:47 |
| `brand` | base.css:87 responsive.css:2 responsive.css:15 responsive.css:56 responsive.css:196 | index.html:43 |  |
| `brand-copy` | base.css:100 base.css:101 base.css:102 light.css:11 light.css:12 responsive.css:58 …+2 | index.html:45 |  |
| `brand-lockup` | style.css:181 style.css:785 | index.html:113 |  |
| `brand-logo` | style.css:187 style.css:572 style.css:587 style.css:762 style.css:773 style.css:786 …+5 | index.html:73 index.html:84 index.html:114 |  |
| `brand-mark` | base.css:88 responsive.css:57 style.css:100 style.css:103 style.css:573 style.css:586 …+3 | index.html:44 index.html:74 index.html:116 |  |
| `brand-sub` | style.css:201 style.css:574 style.css:774 ui.css:186 | index.html:117 |  |
| `brand-text` | style.css:200 | index.html:115 |  |
| `btn` | draw.css:113 base.css:349 base.css:365 base.css:366 base.css:367 base.css:368 …+53 | index.html:76 index.html:98 index.html:101 index.html:299 index.html:300 index.html:423 …+2 | app.js:1114 app.js:1125 app.js:1163 app.js:1213 app.js:1380 app.js:1505 …+62 |
| `btn-drink` | inn.css:284 inn.css:285 light.css:226 light.css:227 |  | ui-inn.js:92 |
| `btn-ghost` | base.css:375 base.css:376 light.css:62 light.css:63 |  | ui-farm.js:55 ui-farm.js:68 ui-farm.js:103 ui-farm.js:119 ui-farm.js:138 ui-friends.js:49 …+11 |
| `btn-green` | base.css:371 base.css:372 light.css:58 light.css:59 |  | ui-farm.js:139 ui-ranch.js:114 |
| `btn-primary` | base.css:369 base.css:370 light.css:56 light.css:57 |  | ui-farm.js:38 ui-farm.js:51 ui-farm.js:117 ui-friends.js:48 ui-friends.js:51 ui-friends.js:84 …+15 |
| `btn-sm` | base.css:377 |  | ui-farm.js:38 ui-farm.js:51 ui-farm.js:53 ui-farm.js:55 ui-farm.js:68 ui-farm.js:103 …+37 |
| `btn-warm` | base.css:373 base.css:374 light.css:60 light.css:61 |  | ui-farm.js:53 ui-ranch.js:47 ui-ranch.js:74 |
| `btn-wide` | base.css:378 |  | ui-farm.js:38 ui-farm.js:51 ui-farm.js:53 ui-farm.js:55 ui-farm.js:117 ui-farm.js:119 …+4 |
| `build-note` | base.css:177 base.css:188 light.css:30 |  | ui-farm.js:105 ui-farm.js:115 ui-inn.js:175 |
| `card-viewer-open` | style.css:814 |  | card-viewer.js:127 card-viewer.js:155 |
| `climate-card` | overview.css:13 responsive.css:63 |  | ui-overview.js:164 |
| `climate-desc` | light.css:81 overview.css:19 |  | ui-overview.js:168 |
| `climate-grid` | light.css:82 light.css:83 light.css:84 overview.css:20 overview.css:21 overview.css:22 …+2 |  | ui-overview.js:169 |
| `climate-head` | overview.css:14 overview.css:15 |  | ui-overview.js:165 |
| `climate-pill` | light.css:79 light.css:80 overview.css:17 overview.css:18 |  | ui-overview.js:166 |
| `climate-tags` | overview.css:16 |  | ui-overview.js:165 |
| `codex-showcase` | style.css:819 | index.html:409 |  |
| `coin-mark` | draw.css:88 style.css:224 style.css:589 ui.css:51 | index.html:125 index.html:233 index.html:234 index.html:235 |  |
| `collection-back` | style.css:724 style.css:740 style.css:741 style.css:742 style.css:756 ui.css:211 …+1 | index.html:382 index.html:397 |  |
| `collection-grid` | style.css:426 style.css:580 style.css:818 style.css:982 style.css:985 | index.html:410 |  |
| `common` | style.css:395 style.css:623 |  | app.js:557 app.js:848 app.js:1616 card-viewer.js:84 foley.js:8 foley.js:126 …+4 |
| `compact` | base.css:341 |  | ui-farm.js:110 ui-farm.js:148 ui-farm.js:155 ui-inn.js:66 ui-inn.js:162 ui-inn.js:188 …+3 |
| `content` | draw.css:4 draw.css:131 draw.css:153 style.css:266 style.css:577 style.css:668 …+5 | index.html:150 | app.js:164 market.js:610 motion.js:68 |
| `creature-animal` | base.css:406 base.css:408 |  | art-assets.js:92 art-creatures.js:23 |
| `creature-badge` | base.css:394 base.css:407 base.css:440 base.css:444 base.css:454 base.css:459 …+1 |  | art-assets.js:92 art-creatures.js:23 art-creatures.js:28 |
| `cv` | card-viewer.css:2 card-viewer.css:16 card-viewer.css:17 card-viewer.css:18 card-viewer.css:19 card-viewer.css:20 …+4 |  | card-viewer.js:93 |
| `cv-facts` | card-viewer.css:60 card-viewer.css:61 card-viewer.css:62 card-viewer.css:63 card-viewer.css:64 card-viewer.css:106 |  | card-viewer.js:100 |
| `cv-flat` | card-viewer.css:78 card-viewer.css:79 card-viewer.css:80 card-viewer.css:81 card-viewer.css:82 card-viewer.css:109 |  | card-viewer.js:31 |
| `cv-head` | card-viewer.css:22 card-viewer.css:23 card-viewer.css:24 card-viewer.css:25 card-viewer.css:86 |  | card-viewer.js:100 |
| `cv-hint` | card-viewer.css:31 card-viewer.css:87 card-viewer.css:96 card-viewer.css:102 |  | card-viewer.js:100 |
| `cv-info` | card-viewer.css:39 card-viewer.css:40 card-viewer.css:48 card-viewer.css:89 card-viewer.css:90 card-viewer.css:99 …+2 |  | card-viewer.js:100 |
| `cv-note` | card-viewer.css:65 |  | card-viewer.js:67 card-viewer.js:100 card-viewer.js:122 |
| `cv-poster` | card-viewer.css:30 |  | card-viewer.js:100 card-viewer.js:130 |
| `cv-scale` | card-viewer.css:57 card-viewer.css:58 card-viewer.css:59 |  | card-viewer.js:71 |
| `cv-serial` | card-viewer.css:49 card-viewer.css:50 card-viewer.css:51 |  | card-viewer.js:100 card-viewer.js:118 |
| `cv-share` | card-viewer.css:70 card-viewer.css:71 card-viewer.css:109 |  | card-viewer.js:185 card-viewer.js:196 share-card.js:57 |
| `cv-share-acts` | card-viewer.css:74 card-viewer.css:75 card-viewer.css:76 |  | share-card.js:58 |
| `cv-share-view` | card-viewer.css:72 card-viewer.css:73 card-viewer.css:109 |  | share-card.js:58 share-card.js:79 |
| `cv-stage` | card-viewer.css:26 card-viewer.css:27 card-viewer.css:28 |  | card-viewer.js:100 card-viewer.js:129 |
| `cv-tier` | card-viewer.css:46 card-viewer.css:47 |  | card-viewer.js:100 |
| `cv-title` | card-viewer.css:44 card-viewer.css:45 |  | card-viewer.js:100 |
| `cv-toast` | card-viewer.css:66 card-viewer.css:67 |  | card-viewer.js:100 card-viewer.js:140 card-viewer.js:142 |
| `cv-tools` | card-viewer.css:32 card-viewer.css:33 card-viewer.css:34 card-viewer.css:35 card-viewer.css:36 card-viewer.css:88 …+1 |  | card-viewer.js:100 |
| `cv-wear` | card-viewer.css:52 card-viewer.css:53 card-viewer.css:54 card-viewer.css:55 card-viewer.css:56 card-viewer.css:105 |  | card-viewer.js:71 |
| `cv-word` | card-viewer.css:29 card-viewer.css:91 card-viewer.css:96 |  | card-viewer.js:100 |
| `danger` | style.css:992 style.css:993 |  | market-chart.js:133 |
| `danger-solid` | style.css:994 style.css:995 |  | app.js:1505 |
| `delete-guest-target` | style.css:996 style.css:1004 style.css:1005 style.css:1006 |  | app.js:1505 |
| `dex-face` | style.css:962 style.css:963 style.css:964 |  | app.js:1083 |
| `dex-form` | style.css:949 style.css:961 style.css:964 style.css:965 style.css:968 |  | app.js:1083 app.js:1997 |
| `dex-form-meta` | style.css:966 ui.css:437 |  | app.js:1083 |
| `dex-forms` | style.css:948 |  | app.js:1089 |
| `dex-pair` | style.css:938 style.css:978 |  | app.js:1089 |
| `dex-pair-head` | style.css:945 style.css:946 style.css:947 style.css:979 ui.css:434 ui.css:437 |  | app.js:1089 |
| `dex-pairs` | style.css:932 style.css:972 |  | app.js:1094 |
| `dex-source` | style.css:907 style.css:927 style.css:983 |  | app.js:1094 |
| `dex-source-count` | style.css:931 ui.css:434 |  | app.js:1094 |
| `dex-source-head` | style.css:915 style.css:925 style.css:926 style.css:927 style.css:973 |  | app.js:1094 |
| `dex-source-list` | style.css:906 |  |  |
| `dex-source-title` | style.css:928 style.css:929 style.css:930 ui.css:433 ui.css:434 |  | app.js:1094 |
| `dex-state` | style.css:967 style.css:968 ui.css:437 |  | app.js:1083 |
| `dialog` | base.css:526 light.css:72 responsive.css:165 |  | card-viewer.js:95 ui-friends.js:183 ui-modals.js:92 ui-modals.js:139 reveal.js:30 share-card.js:58 |
| `dialog-body` | base.css:542 responsive.css:168 |  | ui-modals.js:144 |
| `dialog-close` | base.css:513 base.css:524 base.css:543 light.css:70 light.css:71 responsive.css:169 |  | ui-modals.js:142 |
| `dialog-head` | base.css:539 responsive.css:166 |  | ui-modals.js:140 |
| `dialog-kicker` | base.css:540 light.css:73 |  | ui-modals.js:141 |
| `dialog-title` | base.css:541 light.css:74 responsive.css:167 |  | ui-modals.js:141 |
| `dialog-wrap` | base.css:525 responsive.css:164 |  | ui-modals.js:138 |
| `dish-pick` | inn.css:238 inn.css:270 inn.css:271 responsive.css:206 ui-refresh.css:281 |  | ui-inn.js:79 |
| `dish-picker` | inn.css:235 inn.css:272 inn.css:280 ui-refresh.css:254 |  | ui-inn.js:96 |
| `dish-picker-empty` | inn.css:237 inn.css:274 light.css:214 ui-refresh.css:282 |  | ui-inn.js:87 ui-inn.js:94 |
| `dish-picker-label` | inn.css:236 inn.css:273 inn.css:283 ui-refresh.css:280 |  | ui-inn.js:86 ui-inn.js:93 |
| `dish-special` | inn.css:240 light.css:215 ui-refresh.css:193 |  | ui-inn.js:62 |
| `dragging` | style.css:296 style.css:303 |  | app.js:2046 app.js:2080 |
| `draw-box` | draw.css:53 draw.css:54 draw.css:55 draw.css:63 draw.css:64 draw.css:65 …+1 | index.html:220 |  |
| `draw-confirm` | draw.css:102 | index.html:459 |  |
| `draw-confirm-actions` | draw.css:112 draw.css:113 | index.html:470 |  |
| `draw-confirm-card` | draw.css:103 draw.css:104 | index.html:460 |  |
| `draw-confirm-head` | draw.css:105 draw.css:106 draw.css:107 | index.html:461 |  |
| `draw-confirm-list` | draw.css:108 draw.css:109 draw.css:110 draw.css:111 | index.html:465 |  |
| `draw-cta` | draw.css:83 draw.css:84 draw.css:85 draw.css:86 draw.css:87 draw.css:88 …+9 | index.html:233 index.html:234 index.html:235 |  |
| `draw-cta-row` | draw.css:82 draw.css:135 draw.css:162 draw.css:166 | index.html:232 |  |
| `draw-faces` | draw.css:68 draw.css:69 draw.css:70 draw.css:124 draw.css:125 draw.css:143 …+2 | index.html:222 |  |
| `draw-info` | draw.css:49 draw.css:50 draw.css:51 draw.css:118 draw.css:119 draw.css:120 …+3 | index.html:215 |  |
| `draw-links` | draw.css:77 draw.css:78 draw.css:79 draw.css:80 draw.css:81 draw.css:133 …+3 | index.html:227 |  |
| `draw-main` | draw.css:42 draw.css:117 draw.css:156 draw.css:157 | index.html:214 |  |
| `draw-pool` | draw.css:21 draw.css:37 draw.css:38 draw.css:39 draw.css:138 draw.css:168 |  | app.js:749 |
| `draw-pools` | draw.css:19 draw.css:20 draw.css:155 draw.css:162 | index.html:212 |  |
| `draw-results-panel` | draw.css:97 draw.css:98 draw.css:99 draw.css:139 draw.css:140 | index.html:238 |  |
| `draw-roster` | draw.css:67 draw.css:123 draw.css:149 draw.css:161 draw.css:171 | index.html:221 |  |
| `draw-roster-text` | draw.css:71 draw.css:72 draw.css:73 draw.css:74 draw.css:126 draw.css:127 …+1 | index.html:223 |  |
| `draw-timer` | draw.css:51 draw.css:52 draw.css:121 draw.css:122 | index.html:218 |  |
| `draw-view` | draw.css:5 draw.css:16 draw.css:132 draw.css:154 | index.html:211 |  |
| `drink-group` | inn.css:282 inn.css:292 inn.css:293 light.css:225 ui-refresh.css:274 ui-refresh.css:275 |  | ui-inn.js:93 |
| `drink-tag` | inn.css:277 inn.css:290 light.css:223 ui-refresh.css:185 |  | ui-inn.js:62 |
| `empty` | style.css:421 |  | app.js:900 app.js:1103 engine-farm.js:302 engine-farm.js:313 engine-state.js:167 engine-state.js:171 …+7 |
| `entry` | ui.css:31 ui.css:63 ui.css:76 ui.css:128 ui.css:134 ui.css:144 | index.html:79 | market.js:403 market.js:430 market.js:707 |
| `entry-brand` | ui.css:108 ui.css:109 ui.css:110 ui.css:111 ui.css:147 | index.html:83 |  |
| `entry-card` | ui.css:107 ui.css:129 ui.css:137 ui.css:140 ui.css:146 | index.html:82 |  |
| `entry-fan` | ui.css:88 ui.css:89 ui.css:103 ui.css:104 ui.css:136 | index.html:81 |  |
| `entry-hero` | ui.css:87 ui.css:135 ui.css:145 | index.html:81 |  |
| `entry-links` | ui.css:130 ui.css:131 | index.html:102 |  |
| `entry-note` | ui.css:132 | index.html:106 |  |
| `entry-theme` | ui.css:83 ui.css:84 | index.html:80 |  |
| `epic` | style.css:397 style.css:625 |  | foley.js:8 foley.js:139 pass-model.js:79 pass-traits.js:3 |
| `error` | style.css:566 |  | app.js:994 app.js:1028 app.js:1148 app.js:1502 app.js:1579 app.js:1841 …+17 |
| `event-badge` | style.css:357 ui.css:354 |  | app.js:1182 app.js:1237 |
| `event-card` | style.css:344 style.css:356 style.css:367 style.css:368 style.css:489 ui.css:352 |  | app.js:1237 |
| `event-list` | style.css:343 | index.html:207 |  |
| `event-panel` | ui.css:259 | index.html:200 |  |
| `expanded-view` | style.css:695 |  | app.js:1883 app.js:664 |
| `eyebrow` | base.css:285 light.css:44 responsive.css:75 |  | ui-shared.js:44 |
| `f` | light.css:320 process.css:67 |  | box-art.js:19 box-art.js:24 card-viewer.js:183 index.html:22 art-hero.js:7 art-inn.js:7 …+4 |
| `farm-board` | farm-compact.css:29 farm.css:7 responsive.css:117 |  | ui-farm.js:134 |
| `farm-board-foot` | farm-compact.css:41 farm.css:149 farm.css:160 farm.css:161 light.css:147 light.css:148 …+1 |  | ui-farm.js:143 |
| `farm-layout` | farm.css:1 responsive.css:42 responsive.css:111 responsive.css:114 |  | ui-farm.js:166 |
| `farm-loading` | friends.css:5 |  | app.js:775 app.js:799 |
| `farm-notes` | farm-compact.css:6 responsive.css:44 responsive.css:118 |  | ui-farm.js:154 |
| `farm-side` | farm.css:8 responsive.css:43 responsive.css:112 responsive.css:113 responsive.css:114 responsive.css:115 |  | ui-farm.js:146 |
| `few` | reveal.css:126 reveal.css:130 |  | reveal.js:299 |
| `filter-tab` | light.css:232 light.css:233 light.css:234 overlays.css:20 overlays.css:21 overlays.css:31 …+1 |  | ui-modals.js:81 |
| `filter-tabs` | overlays.css:18 overlays.css:19 overlays.css:20 responsive.css:213 |  | ui-modals.js:99 |
| `fish` | light.css:169 ranch.css:27 |  | data.js:126 data.js:135 engine-inn.js:160 ui-modals.js:76 ui-ranch.js:63 ui-ranch.js:76 |
| `flow-arrow` | light.css:300 process.css:37 |  | ui-process.js:47 |
| `flow-node` | light.css:296 light.css:297 light.css:298 light.css:299 process.css:32 process.css:33 …+4 |  | ui-process.js:46 ui-process.js:48 |
| `flow-token` | process.css:36 |  | ui-process.js:46 ui-process.js:48 |
| `form-error` | style.css:124 ui.css:125 ui.css:126 ui.css:474 | index.html:97 | app.js:1380 app.js:1505 app.js:1673 app.js:1771 profile-edit.js:88 profile-edit.js:106 |
| `friend-add-row` | friends.css:40 friends.css:60 friends.css:73 friends.css:74 light.css:272 light.css:273 |  | ui-friends.js:154 |
| `friend-avatar` | friends.css:117 friends.css:118 friends.css:131 light.css:276 |  | ui-friends.js:16 |
| `friend-copy` | friends.css:132 friends.css:133 friends.css:134 |  | ui-friends.js:58 |
| `friend-empty` | friends.css:75 friends.css:87 friends.css:89 |  | ui-friends.js:129 |
| `friend-list` | friends.css:104 |  | ui-friends.js:129 ui-friends.js:163 |
| `friend-row` | friends.css:109 friends.css:116 friends.css:240 light.css:274 light.css:275 |  | ui-friends.js:57 |
| `friend-row-actions` | friends.css:137 friends.css:241 friends.css:254 |  | ui-friends.js:59 |
| `friend-wait` | friends.css:138 friends.css:242 friends.css:250 |  | ui-friends.js:54 ui-friends.js:104 |
| `friends-add` | friends.css:22 friends.css:30 friends.css:33 friends.css:237 friends.css:243 |  | ui-friends.js:151 |
| `friends-columns` | friends.css:139 friends.css:144 friends.css:238 friends.css:239 |  | ui-friends.js:164 |
| `friends-inbox-card` | friends.css:22 friends.css:30 friends.css:231 friends.css:237 |  | ui-friends.js:157 |
| `friends-loading` | friends.css:75 friends.css:87 friends.css:89 |  | ui-friends.js:121 |
| `friends-me` | friends.css:22 friends.css:30 friends.css:33 friends.css:237 friends.css:243 |  | ui-friends.js:145 |
| `friends-page` | friends.css:15 friends.css:28 friends.css:29 friends.css:235 |  | ui-friends.js:95 ui-friends.js:119 ui-friends.js:132 |
| `friends-panel` | friends.css:22 |  | ui-friends.js:128 ui-friends.js:163 |
| `friends-rule-panel` | friends.css:192 friends.css:201 friends.css:202 friends.css:249 light.css:280 |  | ui-friends.js:106 |
| `friends-toolbar` | friends.css:135 friends.css:136 friends.css:145 friends.css:250 |  | ui-friends.js:103 |
| `friends-top` | friends.css:16 friends.css:230 friends.css:236 |  | ui-friends.js:144 |
| `fs-enter` | style.css:719 | index.html:135 |  |
| `fs-exit` | style.css:719 | index.html:136 |  |
| `fullscreen-btn` | base.css:152 base.css:165 base.css:166 base.css:167 base.css:168 base.css:169 …+19 | index.html:77 index.html:133 |  |
| `game` | style.css:154 style.css:489 style.css:655 | index.html:110 |  |
| `game-locked` | style.css:632 style.css:637 |  | app.js:1308 app.js:1334 |
| `game-open` | draw.css:4 draw.css:131 draw.css:153 market.css:19 style.css:488 style.css:489 …+21 |  | app.js:1307 app.js:1333 |
| `ghost` | style.css:147 style.css:148 |  |  |
| `glyph-token` | base.css:382 base.css:418 base.css:425 base.css:433 base.css:436 farm-compact.css:24 …+8 |  | art-assets.js:64 art-icons.js:50 |
| `gold` | base.css:479 |  | pass-model.js:79 |
| `gourmet-badge` | inn.css:219 inn.css:232 light.css:213 ui-refresh.css:389 ui-refresh.css:392 |  | ui-inn.js:28 |
| `green` | base.css:480 |  |  |
| `guest-bubble` | inn.css:73 inn.css:85 responsive.css:150 responsive.css:151 ui-refresh.css:239 ui-refresh.css:338 …+1 |  | ui-inn.js:112 ui-inn.js:120 |
| `guest-dots` | inn.css:157 inn.css:158 inn.css:159 inn.css:160 |  | ui-inn.js:103 |
| `guest-drink-req` | inn.css:279 responsive.css:227 ui-refresh.css:253 |  | ui-inn.js:123 |
| `guest-empty` | inn.css:155 responsive.css:138 responsive.css:156 responsive.css:157 ui-refresh.css:323 ui-refresh.css:353 |  | ui-inn.js:102 |
| `guest-figure` | inn.css:112 responsive.css:51 responsive.css:153 ui-refresh.css:284 ui-refresh.css:350 |  | ui-inn.js:113 ui-inn.js:126 |
| `guest-foot` | inn.css:132 inn.css:152 responsive.css:155 responsive.css:158 responsive.css:207 responsive.css:208 …+3 |  | ui-inn.js:114 ui-inn.js:127 |
| `guest-img` | inn.css:122 responsive.css:154 ui-refresh.css:292 ui-refresh.css:351 |  | ui-inn.js:108 |
| `guest-name` | inn.css:97 inn.css:98 inn.css:99 ui-refresh.css:250 ui-refresh.css:251 ui-refresh.css:387 …+4 |  | ui-inn.js:112 ui-inn.js:121 |
| `guest-order` | inn.css:110 responsive.css:152 responsive.css:198 ui-refresh.css:252 |  | ui-inn.js:112 ui-inn.js:122 |
| `guest-placeholder` | inn.css:156 |  | ui-inn.js:103 |
| `guest-reward` | inn.css:153 |  | ui-inn.js:112 |
| `guest-slot` | inn.css:64 inn.css:233 responsive.css:138 responsive.css:157 ui-refresh.css:229 ui-refresh.css:323 …+1 |  | ui-inn.js:102 ui-inn.js:111 ui-inn.js:119 |
| `guide-actions` | overlays.css:133 responsive.css:172 |  | ui-modals.js:149 |
| `guide-card` | light.css:258 light.css:262 light.css:263 overlays.css:94 overlays.css:117 overlays.css:118 |  | ui-modals.js:132 |
| `guide-card-title` | light.css:260 light.css:261 overlays.css:114 overlays.css:115 overlays.css:116 |  | ui-modals.js:134 |
| `guide-carousel` | style.css:296 style.css:303 ui.css:254 ui.css:266 | index.html:152 | app.js:198 |
| `guide-carousel-footer` | ui.css:296 ui.css:370 | index.html:156 |  |
| `guide-carousel-track` | style.css:297 style.css:303 ui.css:267 | index.html:154 |  |
| `guide-carousel-viewport` | style.css:289 style.css:296 ui.css:267 | index.html:153 | app.js:199 |
| `guide-counter` | ui.css:300 | index.html:158 |  |
| `guide-dot` | ui.css:298 ui.css:299 |  | app.js:1202 app.js:1226 |
| `guide-dots` | ui.css:297 | index.html:157 |  |
| `guide-grid` | overlays.css:93 responsive.css:163 |  | ui-modals.js:147 |
| `guide-icon` | light.css:259 overlays.css:102 overlays.css:113 |  | ui-modals.js:133 |
| `guide-intro` | light.css:253 overlays.css:77 |  | ui-modals.js:145 |
| `guide-more-head` | style.css:371 style.css:372 style.css:373 |  | app.js:1168 app.js:1182 |
| `guide-more-item` | style.css:370 style.css:374 |  | app.js:1168 app.js:1182 |
| `guide-more-list` | style.css:369 |  | app.js:1163 |
| `guide-note` | light.css:264 light.css:265 light.css:266 light.css:267 overlays.css:119 overlays.css:129 …+3 |  | ui-modals.js:148 |
| `guide-slide` | ui.css:269 ui.css:283 ui.css:284 ui.css:285 ui.css:286 ui.css:289 …+6 |  | app.js:1213 |
| `guide-slide-badge` | ui.css:288 |  | app.js:1213 |
| `guide-slide-btn` | ui.css:291 ui.css:366 |  | app.js:1213 |
| `guide-slide-copy` | ui.css:287 ui.css:363 |  | app.js:1213 |
| `guide-slide-print` | ui.css:293 ui.css:294 ui.css:295 ui.css:367 ui.css:368 ui.css:369 |  | app.js:1213 |
| `has-art` | base.css:433 base.css:463 |  | art-assets.js:64 art-assets.js:92 |
| `hb` | reveal.css:132 reveal.css:143 |  | reveal.js:299 reveal.js:380 |
| `hb-face` | reveal.css:133 reveal.css:145 reveal.css:146 reveal.css:150 |  | reveal.js:299 reveal.js:306 |
| `hb-halo` | reveal.css:138 reveal.css:139 reveal.css:140 reveal.css:141 |  | reveal.js:299 |
| `hb-name` | reveal.css:148 reveal.css:151 |  | reveal.js:299 reveal.js:304 |
| `hb-new` | reveal.css:147 |  | reveal.js:299 reveal.js:302 |
| `hb-pack` | reveal.css:133 reveal.css:135 reveal.css:136 reveal.css:137 reveal.css:143 reveal.css:152 …+1 |  | reveal.js:299 |
| `hb-style` | reveal.css:149 |  | reveal.js:299 reveal.js:302 |
| `head-main` | base.css:284 |  | ui-shared.js:43 |
| `head-stats` | base.css:304 responsive.css:76 |  | ui-shared.js:48 |
| `hero-grid` | overview.css:3 responsive.css:8 responsive.css:45 ui-refresh.css:400 |  | ui-overview.js:242 |
| `hero-left` | overview.css:9 overview.css:10 |  | ui-overview.js:242 |
| `hero-map` | overview.css:33 |  | art-hero.js:7 |
| `hidden` | style.css:81 | index.html:79 index.html:96 index.html:104 index.html:110 index.html:128 index.html:211 …+13 | app.js:400 app.js:660 app.js:661 app.js:679 app.js:680 app.js:862 …+31 |
| `hold` | reveal.css:158 |  | reveal.js:336 reveal.js:397 |
| `home-card` | ui.css:339 ui.css:340 ui.css:341 |  | home.js:73 |
| `home-codex` | ui.css:36 ui.css:315 ui.css:316 ui.css:317 | index.html:167 |  |
| `home-empty` | ui.css:342 ui.css:343 |  | home.js:74 |
| `home-index` | ui.css:36 ui.css:325 ui.css:326 ui.css:327 ui.css:328 |  | home.js:83 |
| `home-market` | ui.css:256 ui.css:321 ui.css:322 | index.html:174 |  |
| `home-market-body` | ui.css:319 ui.css:320 | index.html:179 |  |
| `home-mine` | ui.css:335 |  | home.js:83 |
| `home-movers` | ui.css:332 ui.css:333 ui.css:334 |  | home.js:83 |
| `home-recent` | ui.css:257 | index.html:182 |  |
| `home-recent-list` | ui.css:337 ui.css:338 | index.html:187 |  |
| `home-spark` | ui.css:329 ui.css:330 ui.css:331 |  | home.js:27 |
| `home-today` | ui.css:255 ui.css:302 | index.html:162 |  |
| `home-view` | ui.css:245 ui.css:253 ui.css:260 ui.css:261 ui.css:262 ui.css:263 …+3 | index.html:151 |  |
| `home-welfare` | ui.css:312 ui.css:313 ui.css:314 | index.html:171 |  |
| `hot` | draw.css:89 draw.css:90 draw.css:94 | index.html:234 |  |
| `icon` | draw.css:80 base.css:68 base.css:122 base.css:168 base.css:188 base.css:239 …+42 | index.html:80 index.html:94 index.html:95 index.html:96 index.html:143 index.html:144 …+17 | art-icons.js:44 market.js:748 |
| `icon-btn` | draw.css:99 draw.css:107 market.css:396 style.css:431 style.css:440 | index.html:244 index.html:308 index.html:453 index.html:463 |  |
| `icon-sprite` | ui.css:45 | index.html:52 |  |
| `immersive` | base.css:170 style.css:758 style.css:762 |  | app.js:1879 app.js:1880 app.js:1891 app.js:1892 app.js:1898 app.js:1903 …+8 |
| `in-app` | base.css:165 ui.css:159 |  | app.js:2249 index.html:26 |
| `inbox-amount` | friends.css:217 |  | ui-friends.js:178 |
| `inbox-copy` | friends.css:213 friends.css:214 friends.css:215 friends.css:216 |  | ui-friends.js:177 |
| `inbox-list` | friends.css:104 friends.css:204 |  | ui-friends.js:190 |
| `inbox-row` | friends.css:205 friends.css:212 light.css:281 light.css:282 |  | ui-friends.js:175 |
| `inn-layout` | inn.css:1 responsive.css:42 responsive.css:111 responsive.css:114 |  | ui-inn.js:235 |
| `inn-rating` | inn.css:162 |  | ui-inn.js:224 |
| `inn-scene-svg` | inn.css:34 responsive.css:134 ui-refresh.css:313 |  | art-inn.js:7 |
| `inn-side` | inn.css:7 responsive.css:43 responsive.css:112 |  | ui-inn.js:247 ui-ranch.js:106 |
| `inn-slots` | inn.css:55 responsive.css:50 responsive.css:137 ui-refresh.css:221 ui-refresh.css:315 |  | ui-inn.js:244 |
| `inn-stage` | inn.css:24 inn.css:35 light.css:346 responsive.css:133 responsive.css:134 ui-refresh.css:215 …+19 |  | ui-inn.js:241 |
| `inn-stage-head` | inn.css:42 inn.css:52 inn.css:53 responsive.css:135 responsive.css:136 ui-refresh.css:314 |  | ui-inn.js:243 |
| `inn-stage-panel` | inn.css:8 responsive.css:130 |  | ui-inn.js:236 |
| `inventory-list` | style.css:377 ui.css:405 | index.html:391 |  |
| `is-active` | base.css:241 base.css:247 light.css:38 light.css:39 light.css:234 overlays.css:32 …+1 |  | app.js:196 ui-modals.js:81 |
| `is-detail` | market.css:407 market.css:444 market.css:445 market.css:446 |  | market.js:478 market.js:616 market.js:623 market.js:909 |
| `is-done` | light.css:90 light.css:91 overview.css:169 overview.css:170 |  | ui-overview.js:104 |
| `is-drink` | inn.css:278 inn.css:283 light.css:224 light.css:337 ui-refresh.css:161 |  | ui-inn.js:60 ui-inn.js:93 |
| `is-eating` | inn.css:150 |  | ui-inn.js:114 |
| `is-gold` | base.css:318 |  | ui-shared.js:39 |
| `is-gourmet` | inn.css:233 |  | ui-inn.js:119 |
| `is-hungry` | light.css:171 ranch.css:29 |  | ui-ranch.js:51 |
| `is-locked` | farm.css:190 farm.css:191 inn.css:250 inn.css:252 light.css:156 light.css:217 |  | ui-farm.js:86 ui-inn.js:60 |
| `is-max` | market.css:211 market.css:219 market.css:222 market.css:223 market.css:468 |  | market.js:628 market.js:792 market.js:891 |
| `is-neg` | inn.css:269 light.css:222 |  | ui-inn.js:229 |
| `is-out` | base.css:570 |  | app.js:51 |
| `is-placeholder-art` | base.css:436 base.css:454 base.css:459 |  | art-assets.js:64 art-assets.js:92 |
| `is-ready` | light.css:170 ranch.css:28 |  | ui-ranch.js:51 ui-ranch.js:76 |
| `is-selected` | base.css:379 farm.css:188 farm.css:189 light.css:64 light.css:154 light.css:155 …+2 |  | ui-farm.js:86 ui-ranch.js:101 |
| `is-warn` | friends.css:191 inn.css:265 inn.css:266 light.css:219 light.css:220 |  | ui-friends.js:82 ui-inn.js:141 |
| `is-weather` | light.css:80 overview.css:18 |  | ui-overview.js:166 |
| `kind-activity` | style.css:340 |  |  |
| `kind-announce` | style.css:338 |  |  |
| `kind-update` | style.css:339 |  |  |
| `lack` | draw.css:93 draw.css:94 |  | app.js:837 |
| `land` | light.css:168 ranch.css:26 |  | ui-ranch.js:36 ui-ranch.js:51 |
| `legendary` | style.css:398 style.css:626 |  | foley.js:8 foley.js:159 pass-traits.js:3 |
| `link-btn` | market.css:417 style.css:304 style.css:312 ui.css:131 ui.css:150 ui.css:151 …+1 | index.html:103 index.html:104 index.html:177 index.html:185 index.html:195 index.html:205 …+1 |  |
| `live` | draw.css:64 |  | draw-stage.js:15 draw-stage.js:39 |
| `live-tag` | inn.css:10 inn.css:22 light.css:194 light.css:195 |  | ui-inn.js:239 ui-ranch.js:140 |
| `locked` | style.css:964 style.css:965 style.css:968 |  | app.js:1083 |
| `loop-band` | light.css:118 light.css:125 overview.css:289 overview.css:321 |  | ui-overview.js:244 |
| `loop-band-title` | light.css:119 overview.css:302 overview.css:303 overview.css:304 |  | ui-overview.js:245 |
| `loop-flow` | overview.css:305 |  | ui-overview.js:246 |
| `loop-link` | light.css:124 overview.css:319 overview.css:320 |  | ui-overview.js:238 |
| `loop-node` | light.css:255 light.css:256 overlays.css:89 overlays.css:90 responsive.css:171 |  | ui-modals.js:127 |
| `loop-step` | light.css:120 light.css:121 light.css:122 light.css:123 overview.css:306 overview.css:316 …+2 |  | ui-overview.js:237 |
| `loop-strip` | light.css:254 light.css:257 overlays.css:78 overlays.css:91 overlays.css:92 responsive.css:170 |  | ui-modals.js:146 |
| `lv-actions` | ranch.css:38 ranch.css:39 ranch.css:58 |  | ui-ranch.js:55 ui-ranch.js:65 ui-ranch.js:80 |
| `lv-art` | ranch.css:31 |  | ui-ranch.js:52 ui-ranch.js:77 |
| `lv-badge` | light.css:170 light.css:171 ranch.css:28 ranch.css:29 |  | ui-ranch.js:51 ui-ranch.js:76 |
| `lv-buy-group` | ranch.css:48 |  | ui-ranch.js:118 ui-ranch.js:119 |
| `lv-card` | light.css:165 light.css:166 ranch.css:21 ranch.css:22 ranch.css:23 ranch.css:57 …+2 |  | ui-ranch.js:35 ui-ranch.js:50 ui-ranch.js:62 ui-ranch.js:75 |
| `lv-empty` | ranch.css:23 ranch.css:57 |  | ui-ranch.js:35 ui-ranch.js:62 |
| `lv-empty-copy` | light.css:176 light.css:177 ranch.css:40 ranch.css:41 |  | ui-ranch.js:37 ui-ranch.js:64 |
| `lv-expand-row` | ranch.css:50 ranch.css:51 |  | ui-ranch.js:120 |
| `lv-grid` | ranch.css:20 ranch.css:52 ranch.css:56 ranch.css:57 responsive.css:217 responsive.css:229 |  | ui-ranch.js:141 |
| `lv-group-title` | light.css:182 ranch.css:49 |  | ui-ranch.js:118 ui-ranch.js:119 |
| `lv-hero` | ranch.css:30 |  | ui-ranch.js:52 ui-ranch.js:77 |
| `lv-kind` | light.css:168 light.css:169 ranch.css:25 ranch.css:26 ranch.css:27 |  | ui-ranch.js:36 ui-ranch.js:51 ui-ranch.js:63 ui-ranch.js:76 |
| `lv-layout` | ranch.css:19 ranch.css:53 |  | ui-ranch.js:138 |
| `lv-meter` | light.css:174 ranch.css:34 ranch.css:35 ranch.css:36 responsive.css:220 |  | ui-ranch.js:53 ui-ranch.js:78 |
| `lv-mt` | ranch.css:46 |  | ui-ranch.js:114 |
| `lv-opt` | light.css:183 light.css:184 light.css:185 ranch.css:59 ranch.css:60 ranch.css:61 …+1 |  | ui-ranch.js:94 ui-ranch.js:101 |
| `lv-opt-ico` | ranch.css:63 |  | ui-ranch.js:95 ui-ranch.js:102 |
| `lv-opt-price` | light.css:188 ranch.css:67 |  | ui-ranch.js:95 ui-ranch.js:102 |
| `lv-opt-txt` | light.css:186 light.css:187 ranch.css:64 ranch.css:65 ranch.css:66 |  | ui-ranch.js:95 ui-ranch.js:102 |
| `lv-simplify-note` | light.css:181 ranch.css:47 |  | ui-ranch.js:115 |
| `lv-stat` | light.css:178 light.css:179 light.css:180 ranch.css:43 ranch.css:44 ranch.css:45 |  | ui-ranch.js:109 ui-ranch.js:110 ui-ranch.js:111 |
| `lv-stats` | ranch.css:42 |  | ui-ranch.js:108 |
| `lv-sub` | light.css:175 ranch.css:37 responsive.css:220 |  | ui-ranch.js:54 ui-ranch.js:79 |
| `lv-title` | light.css:172 light.css:173 ranch.css:32 ranch.css:33 responsive.css:219 |  | ui-ranch.js:52 ui-ranch.js:77 |
| `lv-top` | light.css:167 ranch.css:24 |  | ui-ranch.js:36 ui-ranch.js:51 ui-ranch.js:63 ui-ranch.js:76 |
| `main` | card-viewer.css:76 |  | market.js:21 market.js:125 market.js:437 market.js:767 pass-glow.js:5 pass-glow.js:6 …+10 |
| `map-caption` | overview.css:117 responsive.css:94 |  | ui-overview.js:207 |
| `map-card` | light.css:346 overview.css:10 overview.css:25 responsive.css:82 |  | ui-overview.js:198 |
| `map-head` | overview.css:48 overview.css:63 overview.css:69 responsive.css:83 responsive.css:84 responsive.css:85 …+1 |  | ui-overview.js:201 |
| `map-kicker` | inn.css:52 overview.css:55 |  | ui-inn.js:243 ui-overview.js:201 |
| `map-pin` | overview.css:77 overview.css:93 responsive.css:86 |  | ui-overview.js:139 |
| `map-shade` | overview.css:40 |  | ui-overview.js:200 |
| `market-view` | market.css:4 market.css:19 market.css:26 market.css:27 market.css:358 market.css:376 …+10 | index.html:250 |  |
| `me` | market.css:348 |  | app.js:261 app.js:1144 app.js:1254 app.js:1267 app.js:1327 app.js:1370 …+3 |
| `me-card` | ui.css:375 ui.css:376 ui.css:379 ui.css:381 ui.css:382 | index.html:415 |  |
| `me-delete` | ui.css:400 ui.css:401 | index.html:443 |  |
| `me-exit` | ui.css:396 | index.html:441 |  |
| `me-face` | ui.css:455 ui.css:456 ui.css:457 ui.css:458 ui.css:459 | index.html:416 |  |
| `me-id` |  | index.html:418 |  |
| `me-list` | ui.css:387 | index.html:426 index.html:433 |  |
| `me-logout` | ui.css:397 ui.css:398 ui.css:399 | index.html:442 |  |
| `me-row` | ui.css:388 ui.css:389 ui.css:390 ui.css:391 ui.css:392 ui.css:393 …+2 | index.html:427 index.html:428 index.html:429 index.html:430 index.html:431 index.html:434 …+1 |  |
| `me-stats` | ui.css:36 ui.css:384 ui.css:385 ui.css:386 | index.html:424 |  |
| `me-value` | ui.css:393 | index.html:427 index.html:428 index.html:430 index.html:439 | update.js:47 |
| `me-view` | ui.css:374 | index.html:414 |  |
| `menu-copy` | inn.css:202 inn.css:203 inn.css:204 inn.css:205 inn.css:287 inn.css:291 …+15 |  | ui-inn.js:62 |
| `menu-glyph` | inn.css:201 ui-refresh.css:162 ui-refresh.css:163 |  | ui-inn.js:61 |
| `menu-grid` | inn.css:185 inn.css:262 light.css:328 light.css:329 light.css:330 light.css:331 …+9 |  | ui-inn.js:67 |
| `menu-item` | inn.css:191 inn.css:250 inn.css:252 inn.css:278 light.css:203 light.css:217 …+7 |  | ui-inn.js:60 |
| `menu-list-wrap` | light.css:333 light.css:335 ui-refresh.css:84 ui-refresh.css:130 ui-refresh.css:373 |  | ui-inn.js:67 |
| `menu-note` | inn.css:206 inn.css:261 light.css:207 light.css:341 responsive.css:203 ui-refresh.css:204 …+2 |  | ui-inn.js:68 |
| `menu-panel` | inn.css:261 light.css:336 light.css:337 light.css:338 light.css:339 light.css:340 …+21 |  | ui-inn.js:65 |
| `menu-state` | inn.css:251 inn.css:252 light.css:216 light.css:217 responsive.css:202 ui-refresh.css:195 |  | ui-inn.js:62 |
| `merchant-panel` | light.css:268 overlays.css:136 overlays.css:137 |  | ui-modals.js:61 |
| `meter` | base.css:578 base.css:584 farm.css:90 farm.css:123 light.css:76 light.css:77 …+2 |  | ui-farm.js:67 ui-ranch.js:53 ui-ranch.js:78 |
| `mix` | draw.css:37 |  | app.js:749 pass-glow.js:6 pass-glow.js:72 pass-glow.js:92 pass-model.js:79 unbox.js:102 …+1 |
| `mk-account` | market.css:284 market.css:285 market.css:286 market.css:433 market.css:434 | index.html:372 |  |
| `mk-back` | market.css:121 market.css:123 market.css:219 market.css:448 | index.html:274 |  |
| `mk-bg-down` | market.css:276 |  |  |
| `mk-bg-up` | market.css:275 | index.html:331 index.html:356 |  |
| `mk-board` | market.css:53 market.css:407 | index.html:252 |  |
| `mk-board-bar` | market.css:77 market.css:420 | index.html:254 |  |
| `mk-box` | market.css:234 | index.html:319 index.html:329 |  |
| `mk-breadth` | market.css:72 market.css:73 market.css:74 market.css:75 |  | market.js:166 |
| `mk-brief` | market.css:54 market.css:70 market.css:418 market.css:419 | index.html:253 |  |
| `mk-brief-change` | market.css:71 |  | market.js:166 |
| `mk-brief-foot` | market.css:76 |  | market.js:166 |
| `mk-cells` | market.css:309 market.css:310 market.css:311 market.css:435 market.css:436 market.css:437 …+1 |  | market.js:384 |
| `mk-chart` | market.css:179 market.css:180 market.css:223 market.css:465 | index.html:290 |  |
| `mk-chips` | market.css:37 market.css:38 market.css:49 market.css:50 market.css:287 market.css:421 | index.html:255 index.html:373 |  |
| `mk-code` | market.css:120 | index.html:276 |  |
| `mk-cols` | market.css:78 market.css:79 market.css:80 market.css:81 market.css:82 market.css:83 …+5 | index.html:262 |  |
| `mk-crowd` | market.css:204 market.css:205 market.css:206 | index.html:294 |  |
| `mk-crowd-bar` | market.css:207 market.css:208 market.css:209 market.css:473 | index.html:294 |  |
| `mk-danger` | market.css:31 |  | market.js:403 market.js:426 market.js:428 |
| `mk-down` | market.css:29 ui.css:322 |  | market-chart.js:132 |
| `mk-empty` | market.css:33 |  | market.js:191 market.js:318 market.js:418 market.js:425 market.js:438 market.js:457 …+1 |
| `mk-estimate` | market.css:266 market.css:267 market.css:268 market.css:269 market.css:270 market.css:271 …+1 | index.html:330 index.html:355 |  |
| `mk-feed` | market.css:298 market.css:316 market.css:330 market.css:331 market.css:332 |  | market.js:439 |
| `mk-feed-tag` | market.css:332 market.css:334 |  | market.js:439 |
| `mk-flash` | market.css:352 market.css:353 market.css:472 | index.html:377 |  |
| `mk-flat` | market.css:30 |  | market.js:428 |
| `mk-form` | market.css:234 market.css:240 market.css:398 | index.html:314 index.html:333 |  |
| `mk-frames` | market.css:154 market.css:156 market.css:168 market.css:170 market.css:171 market.css:458 …+1 | index.html:285 |  |
| `mk-hot` | market.css:32 market.css:152 |  | market.js:166 market.js:171 market.js:260 |
| `mk-indicators` | market.css:154 market.css:156 market.css:168 market.css:172 market.css:173 market.css:174 …+7 | index.html:286 |  |
| `mk-input` | market.css:237 market.css:238 market.css:239 market.css:251 market.css:252 | index.html:321 index.html:339 |  |
| `mk-kind-earnings` | market.css:335 |  |  |
| `mk-kind-liq` | market.css:335 |  |  |
| `mk-kind-macro` | market.css:338 |  |  |
| `mk-kind-review` | market.css:338 |  |  |
| `mk-kind-rumor` | market.css:335 |  |  |
| `mk-kind-split` | market.css:338 |  |  |
| `mk-label` | market.css:236 | index.html:320 index.html:338 index.html:346 | market.js:315 |
| `mk-last` | market.css:130 market.css:452 | index.html:280 |  |
| `mk-legend` | market.css:181 market.css:182 | index.html:289 |  |
| `mk-link` | market.css:301 market.css:302 |  | market.js:383 |
| `mk-list` | market.css:288 market.css:432 | index.html:374 |  |
| `mk-main` | market.css:117 market.css:211 market.css:219 market.css:222 market.css:223 market.css:407 …+2 | index.html:272 | market.js:66 |
| `mk-max` | market.css:176 market.css:177 market.css:464 |  | market.js:748 |
| `mk-mine` | market.css:210 market.css:219 market.css:466 market.css:467 | index.html:295 |  |
| `mk-modes` | market.css:231 market.css:232 market.css:233 | index.html:310 |  |
| `mk-more` | market.css:262 market.css:263 | index.html:348 |  |
| `mk-note` | market.css:34 |  | market.js:426 market.js:437 market.js:460 |
| `mk-only-phone` | market.css:226 market.css:406 | index.html:364 |  |
| `mk-pair` | market.css:264 market.css:265 | index.html:350 |  |
| `mk-panel` | market.css:279 market.css:287 market.css:407 | index.html:361 |  |
| `mk-panel-body` | market.css:407 | index.html:371 |  |
| `mk-price` | market.css:131 market.css:453 | index.html:280 | market.js:236 |
| `mk-quote` | market.css:129 market.css:451 | index.html:279 |  |
| `mk-rank` | market.css:342 market.css:343 market.css:344 market.css:345 market.css:346 market.css:347 …+1 |  | market.js:458 |
| `mk-ranks` | market.css:341 market.css:441 |  | market.js:460 |
| `mk-readout` | market.css:203 | index.html:292 |  |
| `mk-row` | market.css:289 market.css:298 |  | market.js:390 market.js:401 market.js:413 market.js:426 market.js:447 |
| `mk-row-actions` | market.css:312 market.css:439 market.css:440 |  | market.js:390 market.js:401 |
| `mk-row-detail` | market.css:315 |  | market.js:426 market.js:447 |
| `mk-row-main` | market.css:300 |  | market.js:390 market.js:401 market.js:413 market.js:426 market.js:447 |
| `mk-row-net` | market.css:306 market.css:307 market.css:308 market.css:314 |  | market.js:385 market.js:401 market.js:402 market.js:413 market.js:426 market.js:447 |
| `mk-row-slim` | market.css:313 market.css:314 |  | market.js:426 market.js:447 |
| `mk-rules` | market.css:351 |  | market.js:731 |
| `mk-seg` | market.css:253 market.css:254 market.css:255 market.css:256 market.css:257 market.css:397 | index.html:315 index.html:322 index.html:334 index.html:340 index.html:347 | market.js:315 |
| `mk-sheet-backdrop` | market.css:226 market.css:375 market.css:376 | index.html:302 |  |
| `mk-sheet-head` | market.css:226 market.css:395 market.css:396 | index.html:306 |  |
| `mk-side` | market.css:303 |  | market.js:381 market.js:382 |
| `mk-side-long` | market.css:304 |  |  |
| `mk-side-short` | market.css:305 |  |  |
| `mk-sides` | market.css:258 market.css:259 market.css:260 market.css:261 | index.html:315 index.html:334 |  |
| `mk-spark` | market.css:110 market.css:111 market.css:112 |  | market.js:185 |
| `mk-stage` | market.css:178 market.css:222 | index.html:288 |  |
| `mk-star` | market.css:121 market.css:124 market.css:125 market.css:126 market.css:127 market.css:128 | index.html:277 |  |
| `mk-stats` | market.css:132 market.css:133 market.css:134 market.css:454 market.css:455 market.css:456 | index.html:281 |  |
| `mk-submit` | market.css:272 market.css:273 market.css:274 | index.html:331 index.html:356 | market.js:312 market.js:362 |
| `mk-symbol` | market.css:88 market.css:103 market.css:104 market.css:105 market.css:106 market.css:107 …+6 |  | market.js:185 market.js:192 |
| `mk-symbol-change` | market.css:114 market.css:428 market.css:429 market.css:430 market.css:431 |  | market.js:185 |
| `mk-symbol-name` | market.css:108 market.css:109 |  | market.js:185 |
| `mk-symbol-price` | market.css:113 |  | market.js:185 |
| `mk-symbols` | market.css:87 | index.html:268 |  |
| `mk-tabs` | market.css:280 market.css:281 market.css:282 market.css:283 market.css:415 market.css:416 …+1 | index.html:362 |  |
| `mk-ticker` | market.css:135 market.css:149 market.css:150 market.css:151 market.css:152 market.css:219 | index.html:283 |  |
| `mk-ticket` | market.css:230 market.css:377 market.css:394 market.css:405 market.css:473 | index.html:305 |  |
| `mk-tip` | market.css:183 market.css:196 market.css:197 market.css:198 market.css:199 market.css:200 …+2 | index.html:291 |  |
| `mk-title` | market.css:118 market.css:119 market.css:449 market.css:450 | index.html:273 |  |
| `mk-tools` | market.css:153 market.css:457 | index.html:284 |  |
| `mk-trade-bar` | market.css:226 market.css:363 market.css:374 market.css:407 market.css:446 market.css:447 | index.html:298 |  |
| `mk-up` | market.css:28 ui.css:321 |  | market-chart.js:132 |
| `mk-wait` | market.css:308 |  | market.js:402 market.js:413 |
| `mk-zoom` | market.css:175 market.css:462 |  | market.js:749 |
| `modal` | style.css:501 style.css:794 ui.css:449 | index.html:449 |  |
| `modal-actions` | style.css:524 style.css:804 style.css:989 |  | app.js:1114 app.js:1163 app.js:1380 app.js:1505 app.js:1673 app.js:1754 …+4 |
| `modal-card` | style.css:489 style.css:511 style.css:795 ui.css:441 | index.html:450 |  |
| `modal-head` | style.css:522 style.css:523 style.css:801 style.css:802 ui.css:33 | index.html:451 |  |
| `modal-note` | style.css:525 style.css:803 ui.css:444 ui.css:473 |  | app.js:1114 app.js:1380 app.js:1505 app.js:1673 app.js:1754 app.js:1771 …+6 |
| `muted` | style.css:287 | index.html:179 index.html:242 index.html:388 index.html:403 | app.js:1125 home.js:103 home.js:113 market-chart.js:132 |
| `my-farm-id` | friends.css:40 friends.css:47 friends.css:255 light.css:271 |  | ui-friends.js:148 |
| `n` | light.css:321 process.css:68 |  | card-viewer.js:100 ui-process.js:28 pass-model.js:79 |
| `note-list` | farm.css:205 farm.css:213 farm.css:220 farm.css:221 light.css:158 light.css:159 …+1 |  | ui-farm.js:156 |
| `notice-date` | style.css:342 style.css:373 ui.css:352 |  | app.js:1168 app.js:1229 |
| `notice-list` | style.css:313 | index.html:197 |  |
| `notice-panel` | ui.css:258 | index.html:190 |  |
| `notice-row` | style.css:314 style.css:328 style.css:329 style.css:489 ui.css:350 |  | app.js:1229 |
| `notice-tag` | style.css:330 style.css:338 style.css:339 style.css:340 |  | app.js:1168 app.js:1229 |
| `notice-title` | style.css:341 ui.css:351 |  | app.js:1229 |
| `num` | base.css:481 |  |  |
| `odds-note` | style.css:548 ui.css:446 |  | app.js:1754 |
| `odds-table` | style.css:544 style.css:545 style.css:546 style.css:547 |  | app.js:1754 |
| `on` | market.css:353 market.css:472 reveal.css:60 reveal.css:71 |  | foley.js:8 foley.js:122 foley.js:225 market.js:526 market.js:528 reveal.js:178 …+2 |
| `one` | reveal.css:127 |  | reveal.js:299 |
| `open` | style.css:223 |  | app.js:662 app.js:1094 market.js:20 market.js:125 market.js:237 market.js:267 …+1 |
| `opened` | reveal.css:139 reveal.css:140 reveal.css:141 reveal.css:143 reveal.css:150 reveal.css:151 …+2 |  | reveal.js:343 reveal.js:344 |
| `out` | light.css:299 process.css:35 |  | app.js:1284 ui-process.js:48 |
| `p` | light.css:319 process.css:66 |  | app.js:851 app.js:941 app.js:953 app.js:998 app.js:1114 app.js:1168 …+88 |
| `page-sub` | base.css:303 responsive.css:74 |  | ui-shared.js:46 |
| `page-title` | base.css:287 light.css:45 responsive.css:73 |  | ui-shared.js:45 |
| `panel` | draw.css:97 draw.css:139 base.css:321 base.css:329 friends.css:29 friends.css:144 …+20 | index.html:162 index.html:174 index.html:182 index.html:190 index.html:200 index.html:238 …+9 | ui-farm.js:109 ui-farm.js:134 ui-farm.js:147 ui-farm.js:154 ui-friends.js:121 ui-friends.js:128 …+18 |
| `panel-actions` | base.css:346 responsive.css:108 responsive.css:109 |  | ui-farm.js:137 ui-inn.js:239 ui-process.js:127 ui-ranch.js:140 |
| `panel-head` | draw.css:98 draw.css:140 base.css:340 base.css:341 farm-compact.css:9 farm-compact.css:29 …+12 | index.html:175 index.html:183 index.html:191 index.html:201 index.html:239 index.html:385 …+1 | ui-farm.js:110 ui-farm.js:135 ui-farm.js:148 ui-farm.js:155 ui-friends.js:128 ui-friends.js:158 …+10 |
| `panel-kicker` | base.css:342 light.css:51 overview.css:15 overview.css:303 responsive.css:205 |  | ui-farm.js:110 ui-farm.js:136 ui-farm.js:148 ui-farm.js:155 ui-friends.js:128 ui-friends.js:146 …+18 |
| `panel-meta` | base.css:345 light.css:53 |  | ui-farm.js:110 ui-farm.js:136 ui-inn.js:66 ui-inn.js:163 ui-inn.js:188 ui-inn.js:238 …+4 |
| `panel-pad` | base.css:339 inn.css:162 |  | ui-inn.js:225 ui-process.js:129 ui-ranch.js:113 |
| `panel-title` | base.css:344 friends.css:98 light.css:52 overview.css:126 responsive.css:96 responsive.css:107 …+2 |  | ui-farm.js:110 ui-farm.js:136 ui-farm.js:148 ui-farm.js:155 ui-friends.js:128 ui-friends.js:147 …+14 |
| `panel-title-row` | base.css:343 |  | ui-farm.js:136 ui-inn.js:238 ui-process.js:126 ui-ranch.js:139 |
| `pass-tile` | style.css:411 style.css:412 style.css:413 style.css:414 style.css:415 style.css:416 …+11 |  | app.js:851 app.js:1975 app.js:1980 app.js:1986 app.js:1991 |
| `patience` | inn.css:147 inn.css:150 inn.css:151 responsive.css:208 responsive.css:209 |  | ui-inn.js:114 ui-inn.js:128 |
| `patience-meter` | inn.css:148 inn.css:149 inn.css:150 |  | ui-inn.js:114 ui-inn.js:128 |
| `pen-card` | light.css:162 light.css:163 ranch.css:1 ranch.css:15 ranch.css:57 responsive.css:129 |  | ui-ranch.js:50 |
| `pen-time` | light.css:164 ranch.css:16 |  |  |
| `pf-face` | ui.css:461 ui.css:462 ui.css:463 ui.css:464 |  | profile-edit.js:88 profile-edit.js:104 |
| `pf-file` | ui.css:470 |  | profile-edit.js:88 profile-edit.js:114 profile-edit.js:121 |
| `pf-form` | ui.css:460 ui.css:473 ui.css:474 |  | profile-edit.js:88 |
| `pf-name` | ui.css:471 ui.css:472 |  | profile-edit.js:88 |
| `pf-pick` | ui.css:467 ui.css:468 ui.css:469 |  | profile-edit.js:88 |
| `pf-zoom` | ui.css:465 ui.css:466 |  | profile-edit.js:88 profile-edit.js:105 profile-edit.js:130 profile-edit.js:140 |
| `picker-group` | inn.css:281 inn.css:282 inn.css:292 inn.css:293 light.css:225 light.css:328 …+9 |  | ui-inn.js:86 ui-inn.js:93 |
| `pin-copy` | overview.css:110 overview.css:111 overview.css:112 responsive.css:89 responsive.css:90 |  | ui-overview.js:141 |
| `pin-dot` | overview.css:98 overview.css:109 responsive.css:87 responsive.css:88 |  | ui-overview.js:140 |
| `pin-farm` | overview.css:113 responsive.css:91 |  |  |
| `pin-inn` | overview.css:115 responsive.css:93 |  |  |
| `pin-ranch` | overview.css:114 responsive.css:92 |  |  |
| `plain` | light.css:295 process.css:29 |  | data.js:256 ui-process.js:65 pass-model.js:79 |
| `player-line` | style.css:442 ui.css:378 | index.html:420 |  |
| `plot` | farm-compact.css:31 farm-compact.css:47 farm.css:16 farm.css:31 farm.css:43 light.css:127 …+3 |  | app.js:478 engine-farm.js:327 engine-farm.js:329 engine-farm.js:333 engine-farm.js:337 engine-farm.js:338 …+6 |
| `plot-actions` | farm-compact.css:38 farm-compact.css:39 farm.css:99 farm.css:100 farm.css:101 farm.css:146 |  | ui-farm.js:38 ui-farm.js:68 |
| `plot-art` | farm-compact.css:32 farm.css:58 farm.css:65 farm.css:76 farm.css:77 light.css:132 …+2 |  | ui-farm.js:36 ui-farm.js:65 |
| `plot-badge` | farm.css:46 farm.css:110 farm.css:121 light.css:131 light.css:137 light.css:140 |  | ui-farm.js:35 ui-farm.js:64 |
| `plot-bless` | farm-compact.css:40 friends.css:219 light.css:283 |  | ui-farm.js:48 |
| `plot-crop` | farm-compact.css:33 farm.css:78 farm.css:111 farm.css:122 responsive.css:123 |  | ui-farm.js:65 |
| `plot-empty` | farm.css:126 farm.css:133 farm.css:145 farm.css:146 farm.css:147 light.css:143 …+2 |  | ui-farm.js:34 |
| `plot-grid` | farm-compact.css:30 farm-compact.css:46 farm.css:10 responsive.css:119 |  | ui-farm.js:142 |
| `plot-info` | farm-compact.css:34 farm-compact.css:35 farm.css:86 farm.css:87 farm.css:88 farm.css:145 …+4 |  | ui-farm.js:37 ui-farm.js:66 |
| `plot-issue` | farm.css:114 farm.css:121 farm.css:122 farm.css:123 farm.css:124 light.css:139 …+3 |  |  |
| `plot-meter` | farm-compact.css:36 farm-compact.css:37 farm.css:89 farm.css:90 farm.css:91 farm.css:112 …+6 |  | ui-farm.js:67 |
| `plot-no` | farm.css:45 light.css:130 |  | ui-farm.js:35 ui-farm.js:64 |
| `plot-plus` | farm.css:134 farm.css:144 light.css:145 |  | ui-farm.js:36 |
| `plot-ready` | farm.css:103 farm.css:110 farm.css:111 farm.css:112 light.css:136 light.css:137 …+1 |  |  |
| `plot-top` | farm.css:44 |  | ui-farm.js:35 ui-farm.js:64 |
| `pond-card` | light.css:166 light.css:189 light.css:190 ranch.css:22 ranch.css:57 ranch.css:70 …+2 |  | ui-ranch.js:62 ui-ranch.js:75 |
| `pond-empty` | light.css:192 ranch.css:85 |  |  |
| `pond-ready` | light.css:191 ranch.css:84 |  |  |
| `primary` | style.css:140 style.css:146 style.css:854 | index.html:76 index.html:98 index.html:300 index.html:423 index.html:472 | app.js:941 app.js:953 app.js:1125 app.js:1213 app.js:1380 app.js:1673 …+7 |
| `prio-badge` | light.css:293 light.css:294 light.css:295 process.css:24 process.css:28 process.css:29 |  | ui-process.js:44 ui-process.js:65 ui-process.js:82 |
| `prism` | reveal.css:23 reveal.css:46 reveal.css:94 ui.css:348 ui.css:412 ui.css:417 …+3 |  | pass-glow.js:6 pass-glow.js:92 pass-traits.js:9 pass-traits.js:10 |
| `process-copy` | light.css:250 light.css:251 light.css:268 overlays.css:71 overlays.css:72 overlays.css:73 …+4 |  | ui-modals.js:51 |
| `process-empty` | light.css:252 overlays.css:75 |  | ui-modals.js:56 ui-process.js:58 ui-process.js:96 |
| `process-guarantee` | light.css:305 process.css:43 |  | ui-process.js:52 |
| `process-idle` | light.css:287 light.css:289 light.css:290 process.css:12 process.css:14 process.css:15 |  | ui-process.js:34 |
| `process-idle-ico` | light.css:288 process.css:13 |  | ui-process.js:35 |
| `process-layout` | process.css:2 process.css:73 |  | ui-process.js:140 |
| `process-line` | light.css:303 light.css:304 process.css:41 process.css:42 |  | ui-process.js:51 |
| `process-meter` | light.css:301 light.css:302 process.css:39 process.css:40 |  | ui-process.js:50 |
| `process-note` | light.css:247 overlays.css:68 |  | ui-modals.js:57 ui-modals.js:59 ui-modals.js:101 |
| `process-panel` | light.css:245 overlays.css:60 |  | ui-modals.js:61 ui-modals.js:101 |
| `process-rec-note` | light.css:313 process.css:55 |  | ui-process.js:136 |
| `process-row` | light.css:248 light.css:249 overlays.css:69 overlays.css:70 overlays.css:74 overlays.css:137 …+1 |  | ui-modals.js:49 |
| `process-rule-bar` | light.css:285 light.css:286 process.css:4 process.css:10 responsive.css:221 |  | ui-process.js:119 |
| `process-title` | light.css:246 overlays.css:67 |  | ui-modals.js:61 ui-modals.js:101 |
| `profile-copy` | base.css:202 base.css:203 base.css:204 light.css:33 light.css:34 responsive.css:48 | index.html:86 |  |
| `profile-seal` | base.css:191 | index.html:85 |  |
| `queue-head` | light.css:306 light.css:307 process.css:45 process.css:46 |  | ui-process.js:130 |
| `queue-item` | light.css:308 process.css:48 responsive.css:225 |  | ui-process.js:61 |
| `queue-list` | light.css:328 light.css:329 light.css:330 process.css:47 ui-refresh.css:10 ui-refresh.css:15 …+3 |  | ui-process.js:131 |
| `queue-main` | light.css:310 light.css:311 process.css:50 process.css:51 process.css:52 |  | ui-process.js:63 |
| `queue-pos` | light.css:309 process.css:49 |  | ui-process.js:62 |
| `queue-time` | light.css:312 process.css:53 |  | ui-process.js:66 |
| `r-common` | reveal.css:18 reveal.css:73 reveal.css:74 |  |  |
| `r-epic` | reveal.css:20 reveal.css:76 reveal.css:140 ui.css:345 ui.css:409 ui.css:414 …+2 |  |  |
| `r-legendary` | reveal.css:21 reveal.css:77 reveal.css:79 reveal.css:89 reveal.css:141 reveal.css:162 …+6 |  |  |
| `r-rare` | reveal.css:19 reveal.css:75 reveal.css:139 ui.css:344 ui.css:408 ui.css:413 |  |  |
| `r-ultimate` | reveal.css:22 reveal.css:78 reveal.css:79 reveal.css:89 reveal.css:92 reveal.css:141 …+7 |  |  |
| `rail` | base.css:207 light.css:35 light.css:324 responsive.css:16 | index.html:91 |  |
| `rail-foot` | base.css:258 base.css:265 base.css:266 light.css:40 light.css:41 light.css:42 …+1 | index.html:118 |  |
| `rail-ico` | base.css:238 base.css:239 responsive.css:33 | index.html:94 index.html:98 index.html:102 index.html:106 index.html:110 index.html:114 |  |
| `rail-item` | base.css:222 base.css:240 base.css:241 base.css:247 light.css:36 light.css:37 …+5 | index.html:93 index.html:97 index.html:101 index.html:105 index.html:109 index.html:113 | app.js:194 |
| `rail-kicker` | base.css:267 light.css:43 | index.html:119 |  |
| `rail-nav` | base.css:221 responsive.css:31 responsive.css:189 responsive.css:190 | index.html:92 |  |
| `rare` | style.css:396 style.css:624 |  | foley.js:8 foley.js:131 pass-model.js:79 pass-traits.js:3 |
| `rarity` | style.css:395 style.css:396 style.css:397 style.css:398 style.css:399 style.css:623 …+4 |  | app.js:558 app.js:851 app.js:852 app.js:953 app.js:974 app.js:1083 …+9 |
| `rating-badge` | inn.css:164 inn.css:177 light.css:196 |  | ui-inn.js:226 |
| `rating-bar` | inn.css:178 inn.css:179 light.css:197 light.css:198 |  | ui-inn.js:227 |
| `rating-facts` | inn.css:182 inn.css:183 light.css:201 light.css:202 responsive.css:203 |  | ui-inn.js:230 |
| `rating-line` | inn.css:180 inn.css:181 inn.css:268 inn.css:269 light.css:199 light.css:200 …+2 |  | ui-inn.js:228 ui-inn.js:229 |
| `rating-top` | inn.css:163 |  | ui-inn.js:226 |
| `rec-btns` | process.css:69 process.css:70 responsive.css:226 |  | ui-process.js:89 |
| `rec-copy` | light.css:316 light.css:317 light.css:318 process.css:60 process.css:61 process.css:62 …+2 |  | ui-process.js:85 |
| `rec-list` | light.css:328 light.css:329 light.css:330 process.css:56 ui-refresh.css:10 ui-refresh.css:15 …+3 |  | ui-process.js:137 |
| `rec-row` | light.css:314 light.css:315 process.css:57 process.css:58 |  | ui-process.js:83 |
| `rec-tags` | process.css:64 |  | ui-process.js:87 |
| `rec-top` | process.css:59 |  | ui-process.js:84 |
| `recover-form` | style.css:988 style.css:989 |  | app.js:1380 |
| `rest` | reveal.css:72 reveal.css:73 |  | reveal.js:129 |
| `result-grid` | style.css:377 ui.css:405 | index.html:246 |  |
| `rule-group` | style.css:527 style.css:805 |  | app.js:1125 app.js:1673 |
| `rule-group-title` | style.css:528 style.css:806 ui.css:446 |  | app.js:1673 |
| `rule-hint` | style.css:542 style.css:810 ui.css:446 |  | app.js:1673 |
| `rule-label` | style.css:530 style.css:808 |  | app.js:1668 app.js:1673 |
| `rule-row` | style.css:529 style.css:531 style.css:541 style.css:807 style.css:809 ui.css:444 |  | app.js:1125 app.js:1668 app.js:1673 |
| `run` | light.css:294 process.css:28 |  | ui-process.js:44 pass-model.js:79 reveal.js:222 |
| `running-card` | light.css:291 process.css:17 |  | ui-process.js:43 |
| `running-flow` | process.css:31 responsive.css:222 |  | ui-process.js:45 |
| `running-head` | process.css:21 |  | ui-process.js:44 |
| `running-total` | light.css:292 process.css:22 |  | ui-process.js:44 |
| `rv` | reveal.css:4 reveal.css:18 reveal.css:19 reveal.css:20 reveal.css:21 reveal.css:22 …+4 |  | app.js:2188 app.js:2284 reveal.js:29 |
| `rv-aura` | reveal.css:70 reveal.css:71 reveal.css:72 reveal.css:73 reveal.css:74 reveal.css:75 …+8 |  | reveal.js:100 reveal.js:106 reveal.js:129 reveal.js:178 reveal.js:212 |
| `rv-bar` | reveal.css:24 reveal.css:27 reveal.css:28 reveal.css:29 reveal.css:30 reveal.css:176 |  | reveal.js:34 reveal.js:57 |
| `rv-foot` | reveal.css:24 reveal.css:41 reveal.css:177 |  | reveal.js:34 |
| `rv-hint` | reveal.css:98 reveal.css:99 reveal.css:100 reveal.css:101 |  | reveal.js:100 reveal.js:107 |
| `rv-next` | reveal.css:50 reveal.css:52 reveal.css:178 |  | reveal.js:34 reveal.js:51 |
| `rv-skip` | reveal.css:32 |  | app.js:2191 reveal.js:34 reveal.js:50 |
| `rv-sound` | reveal.css:32 reveal.css:34 |  | reveal.js:34 reveal.js:65 |
| `rv-spot` | reveal.css:156 reveal.css:157 reveal.css:158 |  | reveal.js:299 reveal.js:312 |
| `rv-stage` | reveal.css:40 |  | reveal.js:34 reveal.js:48 |
| `rv-tally` | reveal.css:24 reveal.css:35 reveal.css:36 reveal.css:37 reveal.css:38 reveal.css:39 |  | reveal.js:34 reveal.js:54 |
| `rv-tip` | reveal.css:30 reveal.css:42 reveal.css:43 reveal.css:44 reveal.css:46 reveal.css:48 |  | reveal.js:34 reveal.js:62 |
| `rv-track` | reveal.css:56 reveal.css:57 reveal.css:58 reveal.css:59 reveal.css:60 reveal.css:61 …+3 |  | reveal.js:34 reveal.js:49 |
| `rv-view` | reveal.css:67 reveal.css:68 reveal.css:69 |  | reveal.js:100 reveal.js:105 |
| `rv-wall` | reveal.css:105 reveal.css:126 reveal.css:127 reveal.css:129 reveal.css:130 |  | reveal.js:299 reveal.js:311 |
| `scrim` | base.css:484 light.css:66 |  | ui-friends.js:182 ui-modals.js:91 ui-modals.js:138 |
| `scrim-sheet` | base.css:493 |  | ui-friends.js:182 ui-modals.js:91 |
| `scroll-mini` | light.css:342 ui-refresh.css:365 |  | ui-overview.js:128 |
| `secondary` | showcase.css:36 |  | showcase.js:63 |
| `seed-card` | farm-compact.css:18 farm.css:170 farm.css:183 farm.css:188 farm.css:189 farm.css:190 …+7 |  | ui-farm.js:86 |
| `seed-copy` | farm-compact.css:25 farm-compact.css:26 farm.css:185 farm.css:186 farm.css:187 farm.css:189 …+4 |  | ui-farm.js:88 |
| `seed-grid` | farm-compact.css:10 farm.css:164 responsive.css:125 |  | ui-farm.js:149 |
| `seed-selected` | farm.css:163 light.css:149 |  | ui-farm.js:148 |
| `seed-token` | farm-compact.css:24 farm.css:184 |  | ui-farm.js:87 |
| `seeds-foot` | farm-compact.css:27 farm.css:192 farm.css:203 light.css:157 responsive.css:128 |  | ui-farm.js:150 |
| `seeds-panel` | farm-compact.css:8 farm-compact.css:9 responsive.css:116 |  | ui-farm.js:147 |
| `select-label` | style.css:113 style.css:424 style.css:425 style.css:581 style.css:582 | index.html:405 |  |
| `sheet` | base.css:494 light.css:67 responsive.css:173 |  | ui-friends.js:183 ui-modals.js:92 |
| `sheet-body` | base.css:512 responsive.css:175 |  | ui-friends.js:188 ui-modals.js:97 |
| `sheet-close` | base.css:513 base.css:524 light.css:70 light.css:71 |  | ui-friends.js:186 ui-modals.js:95 |
| `sheet-head` | base.css:509 light.css:68 responsive.css:174 |  | ui-friends.js:184 ui-modals.js:93 |
| `sheet-open` | market.css:376 market.css:394 |  | market.js:367 market.js:890 |
| `sheet-sub` | base.css:511 |  | ui-friends.js:185 ui-modals.js:94 |
| `sheet-title` | base.css:510 light.css:69 |  | ui-friends.js:185 ui-modals.js:94 |
| `show` | reveal.css:157 reveal.css:158 |  | reveal.js:322 reveal.js:335 reveal.js:338 reveal.js:397 |
| `showcase-action` | style.css:841 style.css:853 style.css:854 |  | app.js:941 app.js:953 app.js:962 |
| `showcase-actions` | showcase.css:34 style.css:840 |  | app.js:941 app.js:953 showcase.js:63 |
| `showcase-art` | showcase.css:24 showcase.css:25 showcase.css:26 |  | showcase.js:63 |
| `showcase-auto-btn` | style.css:871 |  | app.js:998 |
| `showcase-brand` | showcase.css:13 showcase.css:14 | showcase.html:15 |  |
| `showcase-button` | showcase.css:35 showcase.css:36 |  | showcase.js:63 |
| `showcase-card` | showcase.css:21 showcase.css:22 showcase.css:30 style.css:855 style.css:866 style.css:867 |  | app.js:953 showcase.js:63 |
| `showcase-content` | showcase.css:17 | showcase.html:19 |  |
| `showcase-copy` | style.css:833 style.css:836 |  | app.js:941 app.js:953 |
| `showcase-details` | showcase.css:31 showcase.css:32 showcase.css:33 |  | showcase.js:63 |
| `showcase-empty` | style.css:868 style.css:971 |  | app.js:941 |
| `showcase-error` | showcase.css:18 showcase.css:20 |  | showcase.js:19 |
| `showcase-kicker` | showcase.css:27 style.css:834 |  | app.js:941 app.js:953 showcase.js:63 |
| `showcase-label` | showcase.css:16 | showcase.html:17 |  |
| `showcase-loading` | showcase.css:18 | showcase.html:20 |  |
| `showcase-mark` | showcase.css:15 | showcase.html:16 |  |
| `showcase-meta` | style.css:837 style.css:838 style.css:839 ui.css:419 |  | app.js:953 |
| `showcase-option` | style.css:883 style.css:897 style.css:904 |  | app.js:974 |
| `showcase-option-art` | style.css:898 style.css:899 style.css:977 |  | app.js:974 |
| `showcase-option-info` | style.css:900 style.css:901 style.css:902 |  | app.js:974 |
| `showcase-option-mark` | style.css:903 style.css:904 |  | app.js:974 |
| `showcase-owner` | style.css:834 |  | app.js:953 |
| `showcase-panel` | style.css:820 style.css:831 style.css:970 ui.css:419 |  | app.js:941 app.js:953 |
| `showcase-picker-head` | style.css:869 style.css:870 |  | app.js:998 |
| `showcase-picker-list` | style.css:882 style.css:974 |  | app.js:998 |
| `showcase-shell` | showcase.css:12 | showcase.html:14 |  |
| `small` | style.css:149 |  | app.js:974 app.js:1125 app.js:1505 card-viewer.js:71 card-viewer.js:100 card-viewer.js:118 …+34 |
| `spot-card` | reveal.css:44 reveal.css:46 reveal.css:48 reveal.css:92 reveal.css:94 reveal.css:159 …+3 |  | reveal.js:331 |
| `spot-face` | reveal.css:160 reveal.css:161 |  | reveal.js:331 |
| `stat-chip` | base.css:305 base.css:316 base.css:317 base.css:318 light.css:46 light.css:47 …+4 |  | ui-shared.js:39 |
| `success` | style.css:567 |  | app.js:698 app.js:1141 app.js:1428 app.js:1469 app.js:1534 app.js:1558 …+8 |
| `sys-arrow` | light.css:113 overview.css:269 overview.css:270 |  | ui-overview.js:148 |
| `sys-desc` | light.css:115 overview.css:274 responsive.css:100 |  | ui-overview.js:150 |
| `sys-icon` | light.css:344 overview.css:257 overview.css:267 ui-refresh.css:368 |  | ui-overview.js:148 |
| `sys-index` | light.css:112 overview.css:268 |  | ui-overview.js:148 |
| `sys-meta` | light.css:116 overview.css:275 responsive.css:101 |  | ui-overview.js:151 |
| `sys-status` | light.css:117 overview.css:276 overview.css:287 responsive.css:102 |  | ui-overview.js:152 |
| `sys-title` | light.css:114 overview.css:271 overview.css:272 overview.css:273 responsive.css:99 |  | ui-overview.js:149 |
| `sys-top` | overview.css:256 |  | ui-overview.js:148 |
| `sys-watermark` | overview.css:245 overview.css:255 responsive.css:103 responsive.css:183 |  | ui-overview.js:147 |
| `system-card` | light.css:106 light.css:107 light.css:343 light.css:344 overview.css:208 overview.css:226 …+7 |  | ui-overview.js:146 |
| `system-grid` | overview.css:202 responsive.css:47 responsive.css:97 responsive.css:181 |  | ui-overview.js:243 |
| `tab-bar` | ui.css:157 ui.css:180 ui.css:191 ui.css:195 | index.html:142 | app.js:2251 |
| `tab-glide` | ui.css:176 ui.css:177 ui.css:182 ui.css:206 ui.css:207 ui.css:217 |  | motion.js:33 |
| `tab-link` | ui.css:160 ui.css:169 ui.css:170 ui.css:171 ui.css:172 ui.css:173 …+10 | index.html:143 index.html:144 index.html:145 index.html:146 index.html:147 | app.js:195 |
| `tab-quotes` | market.css:407 |  | market.js:479 |
| `tag` | base.css:466 light.css:65 |  | market.js:261 |
| `tag-new` | style.css:400 ui.css:56 |  | app.js:851 app.js:852 |
| `tag-pill` | light.css:319 light.css:320 light.css:321 process.css:65 process.css:66 process.css:67 …+1 |  | ui-process.js:26 ui-process.js:27 ui-process.js:28 |
| `task-claim` | overview.css:197 |  | ui-overview.js:108 |
| `task-claimed` | light.css:104 overview.css:199 |  | ui-overview.js:98 |
| `task-copy` | light.css:91 light.css:92 light.css:93 overview.css:170 overview.css:171 overview.css:172 …+4 |  | ui-overview.js:106 |
| `task-count` | light.css:94 light.css:95 overview.css:174 overview.css:175 overview.css:176 |  | ui-overview.js:107 |
| `task-diff` | light.css:99 light.css:100 light.css:101 light.css:102 overview.css:193 overview.css:194 …+3 |  | ui-overview.js:106 |
| `task-diff-1` | light.css:100 overview.css:194 |  |  |
| `task-diff-2` | light.css:101 overview.css:195 |  |  |
| `task-diff-3` | light.css:102 overview.css:196 |  |  |
| `task-head` | overview.css:125 ui-refresh.css:57 |  | ui-overview.js:124 |
| `task-item` | light.css:88 light.css:90 light.css:91 light.css:334 overview.css:148 overview.css:169 …+2 |  | ui-overview.js:104 |
| `task-list` | light.css:328 light.css:329 light.css:330 light.css:331 overview.css:147 ui-refresh.css:10 …+5 |  | ui-overview.js:129 |
| `task-list-wrap` | light.css:332 light.css:333 ui-refresh.css:63 ui-refresh.css:84 ui-refresh.css:119 ui-refresh.css:379 …+3 |  | ui-overview.js:129 |
| `task-mark` | light.css:89 light.css:90 overview.css:158 overview.css:168 overview.css:169 |  | ui-overview.js:105 |
| `task-motto` | light.css:87 overview.css:140 ui-refresh.css:59 ui-refresh.css:363 ui-refresh.css:364 |  | ui-overview.js:128 |
| `task-note` | light.css:105 overview.css:200 ui-refresh.css:108 ui-refresh.css:408 |  | ui-overview.js:134 |
| `task-panel` | light.css:334 overview.css:119 overview.css:126 responsive.css:46 responsive.css:95 responsive.css:96 …+19 |  | ui-overview.js:123 |
| `task-reward` | light.css:96 light.css:97 light.css:98 overview.css:177 overview.css:186 overview.css:187 …+3 |  | ui-overview.js:130 |
| `task-reward-tag` | light.css:103 overview.css:198 |  | ui-overview.js:102 |
| `task-weather` | light.css:85 light.css:86 overview.css:127 overview.css:139 |  | ui-overview.js:126 |
| `theme-dark` | market.css:19 style.css:594 style.css:623 style.css:624 style.css:625 style.css:626 …+11 |  | app.js:613 |
| `theme-light` | ui.css:84 |  | app.js:614 |
| `theme-switch` | style.css:443 style.css:465 style.css:466 ui.css:57 | index.html:435 |  |
| `theme-switch-thumb` | style.css:454 style.css:466 ui.css:57 | index.html:436 |  |
| `theme-wash` | style.css:467 style.css:475 | index.html:479 |  |
| `tile-finish` | style.css:419 |  | app.js:851 app.js:852 |
| `tile-serial` | style.css:418 |  | app.js:851 |
| `tile-sold` | style.css:420 |  | app.js:851 app.js:852 |
| `title-row` | base.css:286 |  | ui-shared.js:45 |
| `title-seal` | base.css:288 responsive.css:80 |  | ui-shared.js:45 |
| `toast` | base.css:559 base.css:570 light.css:75 style.css:550 style.css:566 style.css:567 …+2 | index.html:477 | app.js:398 app.js:46 |
| `toast-root` | base.css:545 responsive.css:65 | index.html:128 |  |
| `token` | friends.css:168 |  |  |
| `tone-farm` | light.css:108 overview.css:241 |  |  |
| `tone-inn` | light.css:111 overview.css:244 |  |  |
| `tone-issue` | friends.css:165 light.css:279 |  |  |
| `tone-pond` | light.css:110 overview.css:243 |  |  |
| `tone-process` | light.css:343 light.css:344 ui-refresh.css:367 ui-refresh.css:368 |  |  |
| `tone-ranch` | light.css:109 overview.css:242 |  |  |
| `tone-ready` | friends.css:164 light.css:278 |  |  |
| `top-badge` | base.css:140 friends.css:4 light.css:23 responsive.css:70 | index.html:66 index.html:75 |  |
| `top-btn` | base.css:125 base.css:138 base.css:139 light.css:21 light.css:22 responsive.css:60 …+1 | index.html:63 index.html:68 index.html:72 index.html:80 |  |
| `top-btn-back` | friends.css:2 friends.css:3 | index.html:80 |  |
| `top-btn-help` |  | index.html:68 index.html:72 |  |
| `top-coin` | base.css:109 base.css:121 base.css:122 base.css:124 light.css:18 light.css:20 …+2 | index.html:58 |  |
| `top-coin-label` | base.css:123 light.css:19 responsive.css:68 | index.html:60 |  |
| `top-divider` | base.css:106 light.css:16 | index.html:53 |  |
| `top-icon` | base.css:121 | index.html:59 |  |
| `top-profile` | base.css:190 light.css:32 responsive.css:49 responsive.css:66 | index.html:84 |  |
| `top-status` | base.css:104 base.css:105 light.css:14 light.css:15 | index.html:52 |  |
| `top-weather` | base.css:107 light.css:17 | index.html:54 | app.js:165 |
| `topbar` | base.css:71 base.css:86 base.css:170 light.css:10 responsive.css:14 responsive.css:55 …+13 | index.html:42 index.html:111 |  |
| `topbar-actions` | base.css:108 responsive.css:69 responsive.css:197 | index.html:57 |  |
| `topbar-center` | base.css:103 light.css:13 responsive.css:3 responsive.css:7 | index.html:51 | app.js:165 |
| `topbar-left` | style.css:172 style.css:571 style.css:772 style.css:784 | index.html:112 |  |
| `topbar-right` | style.css:172 style.css:179 style.css:571 style.css:629 style.css:772 style.css:784 | index.html:122 |  |
| `ultimate` | style.css:399 style.css:627 |  | app.js:576 foley.js:8 foley.js:152 pass-traits.js:3 |
| `update-notes` | ui.css:442 |  | update.js:88 |
| `upgrade-body` | base.css:173 inn.css:209 |  | ui-farm.js:111 ui-inn.js:189 |
| `upgrade-desc` | base.css:174 light.css:27 |  | ui-farm.js:112 ui-inn.js:190 |
| `upgrade-now` | base.css:175 base.css:176 light.css:28 light.css:29 |  | ui-farm.js:113 ui-inn.js:191 |
| `upgrade-panel` | responsive.css:115 |  | ui-farm.js:109 ui-inn.js:187 |
| `upgrade-req` | base.css:189 light.css:31 responsive.css:203 |  | ui-inn.js:185 |
| `view` | base.css:280 style.css:270 ui.css:241 | index.html:151 index.html:211 index.html:250 index.html:380 index.html:395 index.html:414 | app.js:953 app.js:2004 ui-farm.js:166 ui-inn.js:234 ui-overview.js:241 ui-process.js:140 …+3 |
| `view-draw` | draw.css:4 draw.css:131 draw.css:153 |  | app.js:1298 app.js:1333 |
| `view-head` | base.css:283 overview.css:1 responsive.css:72 |  | ui-shared.js:42 |
| `view-inn` | ui-refresh.css:305 ui-refresh.css:313 ui-refresh.css:314 ui-refresh.css:315 ui-refresh.css:323 ui-refresh.css:338 …+7 |  | ui-inn.js:234 |
| `view-overview` | overview.css:1 |  | ui-overview.js:241 |
| `visit-action` | friends.css:189 |  | ui-friends.js:92 |
| `visit-card` | friends.css:157 friends.css:164 friends.css:165 friends.css:245 light.css:277 light.css:278 …+1 |  | ui-friends.js:86 |
| `visit-card-title` | friends.css:170 friends.css:171 friends.css:172 friends.css:247 |  | ui-friends.js:88 |
| `visit-card-top` | friends.css:166 |  | ui-friends.js:87 |
| `visit-grid` | farm-compact.css:43 friends.css:151 friends.css:232 friends.css:244 friends.css:253 |  | ui-friends.js:105 |
| `visit-meta` | friends.css:173 |  | ui-friends.js:90 |
| `visit-note` | friends.css:190 friends.css:191 |  | ui-friends.js:78 ui-friends.js:79 ui-friends.js:80 ui-friends.js:81 ui-friends.js:82 |
| `visit-token` | friends.css:167 friends.css:168 friends.css:246 |  | ui-friends.js:87 |
| `visit-visitors` | friends.css:181 friends.css:248 |  | ui-friends.js:91 |
| `wide` | market.css:438 style.css:150 ui.css:128 ui.css:129 | index.html:98 index.html:101 | market.js:384 pass-glow.js:72 |
| `workspace` | base.css:270 responsive.css:36 responsive.css:71 responsive.css:194 | index.html:125 | app.js:33 |

## `design/card3d-all`（108 个 class）

- 只在 CSS 中出现、HTML/JS 里没找到同名词的（73）：`active` `back` `back-barcode` `back-bottom` `back-brand` `back-chevron` `back-crest` `back-foil` `back-glare` `back-holo` `back-link` `back-pattern` `back-serial` `back-slot` `back-subline` `back-topline` `backdrop` `backdrop-desktop` `backdrop-mobile` `backdrop-tint` `card-edge` `close-button` `control-dock` `crest-inner` `crest-ring` `crest-star` `datum` `dock-actions` `dock-btn` `drag-hint` `facts` `floor-shadow` `front-mark` `grain` `head-center` `head-kicker` `head-right` `hint-dot` `info-badges` `info-foot` `info-note` `info-panel` `info-rule` `info-topline` `lanyard` `lanyard-clip` `lanyard-strap` `mouse-mark` `name-en` `pool-line` `rarity-badge` `rarity-common` `rarity-epic` `rarity-legendary` `rarity-rare` `result-count` `rig` `ring-one` `ring-two` `stage-badge` `stage-beam` `stage-halo` `stage-ring` `stage-serial` `state-chip` `unlock-chip` `viewer` `viewer-body` `viewer-head` `wear-block` `wear-head` `wear-range` `wear-track`
- 在 HTML/JS 中出现但没有任何 CSS 规则的（0）：无

| class | CSS 规则 | HTML | JS |
|---|---|---|---|
| `active` | viewer.css:891 viewer.css:892 |  |  |
| `art-portrait` | render.css:35 render.css:44 |  | render.js:15 |
| `art-print` | render.css:35 render.css:44 |  | download-print-art.mjs:9 download-print-art.mjs:30 render.js:15 |
| `back` | viewer.css:533 viewer.css:548 |  |  |
| `back-barcode` | viewer.css:670 viewer.css:950 |  |  |
| `back-bottom` | viewer.css:649 viewer.css:945 |  |  |
| `back-brand` | viewer.css:621 viewer.css:632 viewer.css:942 viewer.css:943 |  |  |
| `back-chevron` | viewer.css:97 viewer.css:900 |  |  |
| `back-crest` | viewer.css:593 viewer.css:939 |  |  |
| `back-foil` | viewer.css:446 viewer.css:469 viewer.css:679 |  |  |
| `back-glare` | viewer.css:458 viewer.css:470 viewer.css:680 |  |  |
| `back-holo` | viewer.css:661 viewer.css:669 viewer.css:948 viewer.css:949 |  |  |
| `back-link` | viewer.css:82 viewer.css:97 viewer.css:899 viewer.css:900 |  |  |
| `back-pattern` | viewer.css:539 |  |  |
| `back-serial` | viewer.css:659 viewer.css:660 viewer.css:946 viewer.css:947 |  |  |
| `back-slot` | viewer.css:558 viewer.css:571 viewer.css:937 |  |  |
| `back-subline` | viewer.css:639 viewer.css:944 |  |  |
| `back-topline` | viewer.css:582 viewer.css:592 viewer.css:938 |  |  |
| `backdrop` | viewer.css:25 |  |  |
| `backdrop-desktop` | viewer.css:895 |  |  |
| `backdrop-mobile` | viewer.css:35 viewer.css:896 |  |  |
| `backdrop-tint` | viewer.css:36 |  |  |
| `card-edge` | viewer.css:242 |  |  |
| `card-face` | render.css:29 viewer.css:258 viewer.css:930 |  | render.js:16 |
| `card-render` | render.css:10 | render-local.html:10 render-print-sheet.html:13 render-print.html:10 render.html:10 |  |
| `card-tile` | gallery.css:43 gallery.css:49 gallery.css:59 |  | gallery.js:49 |
| `close-button` | viewer.css:115 viewer.css:905 |  |  |
| `control-dock` | viewer.css:847 viewer.css:985 |  |  |
| `crest-inner` | viewer.css:609 viewer.css:940 |  |  |
| `crest-ring` | viewer.css:604 |  |  |
| `crest-star` | viewer.css:620 viewer.css:941 |  |  |
| `datum` | viewer.css:199 viewer.css:206 viewer.css:207 viewer.css:208 viewer.css:209 viewer.css:210 …+4 |  |  |
| `dock-actions` | viewer.css:856 viewer.css:990 |  |  |
| `dock-btn` | viewer.css:867 viewer.css:882 viewer.css:883 viewer.css:891 viewer.css:892 viewer.css:991 …+2 |  |  |
| `drag-hint` | viewer.css:694 viewer.css:952 |  |  |
| `empty` | gallery.css:63 |  | download-print-art.mjs:20 gallery.js:57 |
| `eyebrow` | gallery.css:22 | gallery.html:12 |  |
| `facts` | viewer.css:804 viewer.css:805 viewer.css:806 viewer.css:807 viewer.css:970 viewer.css:971 …+2 |  |  |
| `filters` | gallery.css:25 gallery.css:67 | gallery.html:16 |  |
| `floor-shadow` | viewer.css:214 viewer.css:923 |  |  |
| `foil` | viewer.css:446 viewer.css:469 |  | render.js:16 |
| `front` | viewer.css:268 viewer.css:471 |  | render.js:16 |
| `front-barcode` | viewer.css:427 viewer.css:1014 |  | render.js:16 |
| `front-bg` | viewer.css:269 |  | render.js:16 |
| `front-emblem` | viewer.css:287 viewer.css:1003 |  | render.js:16 |
| `front-footer` | viewer.css:413 viewer.css:1011 |  | render.js:16 |
| `front-grid` | viewer.css:276 |  | render.js:16 |
| `front-hero` | render.css:35 render.css:44 viewer.css:298 viewer.css:308 |  | render.js:16 |
| `front-limit` | viewer.css:434 viewer.css:435 viewer.css:1015 |  | render.js:16 |
| `front-mark` | viewer.css:445 viewer.css:932 |  |  |
| `front-name-en` | viewer.css:412 viewer.css:1010 |  | render.js:16 |
| `front-rarity` | render.css:49 render.css:54 render.css:59 render.css:64 viewer.css:356 viewer.css:374 …+2 |  | render.js:16 |
| `front-rim` | viewer.css:436 viewer.css:931 |  | render.js:16 |
| `front-serial` | viewer.css:425 viewer.css:426 viewer.css:1012 viewer.css:1013 |  | render.js:16 |
| `front-side-title` | viewer.css:344 viewer.css:1002 |  | render.js:16 |
| `front-stage` | viewer.css:387 viewer.css:395 viewer.css:1007 viewer.css:1008 |  | render.js:16 |
| `front-titleplate` | render.css:32 viewer.css:375 viewer.css:386 viewer.css:402 viewer.css:1006 viewer.css:1009 |  | render.js:16 |
| `front-topline` | viewer.css:329 viewer.css:343 viewer.css:1001 |  | render.js:16 |
| `front-veil` | viewer.css:315 |  | render.js:16 |
| `gallery-grid` | gallery.css:38 gallery.css:69 | gallery.html:33 |  |
| `gallery-head` | gallery.css:13 gallery.css:66 | gallery.html:10 |  |
| `glare` | viewer.css:458 viewer.css:470 viewer.css:471 |  | render.js:16 |
| `grain` | viewer.css:46 |  |  |
| `head-center` | viewer.css:98 viewer.css:111 viewer.css:901 viewer.css:903 |  |  |
| `head-kicker` | viewer.css:110 viewer.css:902 |  |  |
| `head-right` | viewer.css:112 |  |  |
| `hint-dot` | viewer.css:718 |  |  |
| `info-badges` | viewer.css:764 viewer.css:962 |  |  |
| `info-foot` | viewer.css:841 viewer.css:982 viewer.css:1019 |  |  |
| `info-note` | viewer.css:844 viewer.css:984 viewer.css:1020 |  |  |
| `info-panel` | viewer.css:721 viewer.css:734 viewer.css:743 viewer.css:782 viewer.css:953 viewer.css:959 …+2 |  |  |
| `info-rule` | viewer.css:803 viewer.css:969 viewer.css:1017 |  |  |
| `info-topline` | viewer.css:753 viewer.css:763 viewer.css:961 |  |  |
| `lanyard` | viewer.css:478 viewer.css:933 viewer.css:997 |  |  |
| `lanyard-clip` | viewer.css:508 viewer.css:520 viewer.css:935 viewer.css:936 viewer.css:999 viewer.css:1000 |  |  |
| `lanyard-strap` | viewer.css:488 viewer.css:501 viewer.css:934 viewer.css:998 |  |  |
| `meta` | gallery.css:60 gallery.css:61 gallery.css:62 |  | gallery.js:49 |
| `mouse-mark` | viewer.css:708 |  |  |
| `name-en` | viewer.css:792 viewer.css:966 |  |  |
| `pass-card` | render.css:23 viewer.css:240 viewer.css:251 |  | render.js:16 |
| `pool-line` | viewer.css:793 viewer.css:802 viewer.css:967 viewer.css:968 viewer.css:1016 |  |  |
| `rarity-badge` | viewer.css:765 viewer.css:779 viewer.css:780 viewer.css:963 viewer.css:964 |  |  |
| `rarity-common` | render.css:49 |  |  |
| `rarity-epic` | render.css:59 |  |  |
| `rarity-legendary` | render.css:64 |  |  |
| `rarity-rare` | render.css:54 |  |  |
| `render-card` | render.css:17 render.css:23 render.css:29 render.css:32 render.css:35 render.css:44 …+4 |  | render-cards-fast.mjs:55 render-cards-print.mjs:34 render-cards-skip.mjs:37 render-cards.mjs:56 render-print-sheets.mjs:17 render.js:16 …+2 |
| `render-grid` | render-print-sheet.html:10 render.css:11 | render-local.html:11 render-print-sheet.html:14 render-print.html:11 render.html:11 |  |
| `result-count` | viewer.css:113 viewer.css:114 viewer.css:904 |  |  |
| `rig` | viewer.css:229 viewer.css:239 viewer.css:241 viewer.css:924 viewer.css:928 viewer.css:929 |  |  |
| `ring-one` | viewer.css:186 viewer.css:919 |  |  |
| `ring-two` | viewer.css:187 viewer.css:920 |  |  |
| `stage` | viewer.css:139 viewer.css:912 |  | gallery.js:15 gallery.js:49 render-cards-fast.mjs:24 render-cards-print.mjs:16 render-cards-skip.mjs:16 render-cards.mjs:23 …+4 |
| `stage-badge` | viewer.css:765 viewer.css:780 viewer.css:781 viewer.css:963 viewer.css:964 |  |  |
| `stage-beam` | viewer.css:188 viewer.css:921 |  |  |
| `stage-halo` | viewer.css:160 viewer.css:475 viewer.css:918 |  |  |
| `stage-ring` | viewer.css:174 viewer.css:186 viewer.css:187 viewer.css:919 viewer.css:920 |  |  |
| `stage-serial` | viewer.css:148 viewer.css:917 |  |  |
| `state-chip` | viewer.css:683 viewer.css:951 |  |  |
| `sub` | gallery.css:24 | gallery.html:14 |  |
| `unlock-chip` | viewer.css:842 viewer.css:843 viewer.css:983 |  |  |
| `viewer` | viewer.css:22 |  |  |
| `viewer-body` | viewer.css:130 viewer.css:906 |  |  |
| `viewer-head` | viewer.css:61 viewer.css:74 viewer.css:897 viewer.css:898 |  |  |
| `wear-block` | viewer.css:808 viewer.css:973 |  |  |
| `wear-head` | viewer.css:809 viewer.css:810 viewer.css:811 viewer.css:812 viewer.css:974 viewer.css:975 …+2 |  |  |
| `wear-range` | viewer.css:839 viewer.css:840 viewer.css:980 viewer.css:981 |  |  |
| `wear-track` | viewer.css:813 viewer.css:821 viewer.css:830 viewer.css:978 viewer.css:979 |  |  |

## `design/card3d`（91 个 class）

- 只在 CSS 中出现、HTML/JS 里没找到同名词的（0）：无
- 在 HTML/JS 中出现但没有任何 CSS 规则的（0）：无

| class | CSS 规则 | HTML | JS |
|---|---|---|---|
| `active` | viewer.css:891 viewer.css:892 |  | index.html:165 |
| `back` | viewer.css:533 viewer.css:548 | index.html:75 | index.html:164 |
| `back-barcode` | viewer.css:670 viewer.css:950 | index.html:89 |  |
| `back-bottom` | viewer.css:649 viewer.css:945 | index.html:86 |  |
| `back-brand` | viewer.css:621 viewer.css:632 viewer.css:942 viewer.css:943 | index.html:84 |  |
| `back-chevron` | viewer.css:97 viewer.css:900 | index.html:18 |  |
| `back-crest` | viewer.css:593 viewer.css:939 | index.html:79 |  |
| `back-foil` | viewer.css:446 viewer.css:469 viewer.css:679 | index.html:91 |  |
| `back-glare` | viewer.css:458 viewer.css:470 viewer.css:680 | index.html:92 |  |
| `back-holo` | viewer.css:661 viewer.css:669 viewer.css:948 viewer.css:949 | index.html:88 |  |
| `back-link` | viewer.css:82 viewer.css:97 viewer.css:899 viewer.css:900 | index.html:17 |  |
| `back-pattern` | viewer.css:539 | index.html:76 |  |
| `back-serial` | viewer.css:659 viewer.css:660 viewer.css:946 viewer.css:947 | index.html:87 |  |
| `back-slot` | viewer.css:558 viewer.css:571 viewer.css:937 | index.html:77 |  |
| `back-subline` | viewer.css:639 viewer.css:944 | index.html:85 |  |
| `back-topline` | viewer.css:582 viewer.css:592 viewer.css:938 | index.html:78 |  |
| `backdrop` | viewer.css:25 | index.html:11 index.html:12 |  |
| `backdrop-desktop` | viewer.css:895 | index.html:11 |  |
| `backdrop-mobile` | viewer.css:35 viewer.css:896 | index.html:12 |  |
| `backdrop-tint` | viewer.css:36 | index.html:13 |  |
| `card-edge` | viewer.css:242 | index.html:46 |  |
| `card-face` | viewer.css:258 viewer.css:930 | index.html:48 index.html:75 |  |
| `close-button` | viewer.css:115 viewer.css:905 | index.html:26 |  |
| `control-dock` | viewer.css:847 viewer.css:985 | index.html:133 |  |
| `crest-inner` | viewer.css:609 viewer.css:940 | index.html:81 |  |
| `crest-ring` | viewer.css:604 | index.html:80 |  |
| `crest-star` | viewer.css:620 viewer.css:941 | index.html:82 |  |
| `datum` | viewer.css:199 viewer.css:206 viewer.css:207 viewer.css:208 viewer.css:209 viewer.css:210 …+4 | index.html:37 |  |
| `dock-actions` | viewer.css:856 viewer.css:990 | index.html:134 |  |
| `dock-btn` | viewer.css:867 viewer.css:882 viewer.css:883 viewer.css:891 viewer.css:892 viewer.css:991 …+2 | index.html:135 index.html:139 index.html:143 | index.html:163 |
| `drag-hint` | viewer.css:694 viewer.css:952 | index.html:98 |  |
| `facts` | viewer.css:804 viewer.css:805 viewer.css:806 viewer.css:807 viewer.css:970 viewer.css:971 …+2 | index.html:113 |  |
| `floor-shadow` | viewer.css:214 viewer.css:923 | index.html:38 |  |
| `foil` | viewer.css:446 viewer.css:469 | index.html:70 |  |
| `front` | viewer.css:268 viewer.css:471 | index.html:48 | index.html:153 |
| `front-barcode` | viewer.css:427 viewer.css:1014 | index.html:66 |  |
| `front-bg` | viewer.css:269 | index.html:49 |  |
| `front-emblem` | viewer.css:287 viewer.css:1003 | index.html:51 |  |
| `front-footer` | viewer.css:413 viewer.css:1011 | index.html:64 |  |
| `front-grid` | viewer.css:276 | index.html:50 |  |
| `front-hero` | viewer.css:298 viewer.css:308 | index.html:52 |  |
| `front-limit` | viewer.css:434 viewer.css:435 viewer.css:1015 | index.html:67 |  |
| `front-mark` | viewer.css:445 viewer.css:932 | index.html:72 |  |
| `front-name-en` | viewer.css:412 viewer.css:1010 | index.html:62 |  |
| `front-rarity` | viewer.css:356 viewer.css:374 viewer.css:1004 viewer.css:1005 | index.html:58 |  |
| `front-rim` | viewer.css:436 viewer.css:931 | index.html:69 |  |
| `front-serial` | viewer.css:425 viewer.css:426 viewer.css:1012 viewer.css:1013 | index.html:65 |  |
| `front-side-title` | viewer.css:344 viewer.css:1002 | index.html:57 |  |
| `front-stage` | viewer.css:387 viewer.css:395 viewer.css:1007 viewer.css:1008 | index.html:60 |  |
| `front-titleplate` | viewer.css:375 viewer.css:386 viewer.css:402 viewer.css:1006 viewer.css:1009 | index.html:59 |  |
| `front-topline` | viewer.css:329 viewer.css:343 viewer.css:1001 | index.html:56 |  |
| `front-veil` | viewer.css:315 | index.html:55 |  |
| `glare` | viewer.css:458 viewer.css:470 viewer.css:471 | index.html:71 |  |
| `grain` | viewer.css:46 | index.html:14 |  |
| `head-center` | viewer.css:98 viewer.css:111 viewer.css:901 viewer.css:903 | index.html:20 |  |
| `head-kicker` | viewer.css:110 viewer.css:902 | index.html:21 |  |
| `head-right` | viewer.css:112 | index.html:24 |  |
| `hint-dot` | viewer.css:718 | index.html:98 |  |
| `info-badges` | viewer.css:764 viewer.css:962 | index.html:103 |  |
| `info-foot` | viewer.css:841 viewer.css:982 viewer.css:1019 | index.html:126 |  |
| `info-note` | viewer.css:844 viewer.css:984 viewer.css:1020 | index.html:128 |  |
| `info-panel` | viewer.css:721 viewer.css:734 viewer.css:743 viewer.css:782 viewer.css:953 viewer.css:959 …+2 | index.html:101 |  |
| `info-rule` | viewer.css:803 viewer.css:969 viewer.css:1017 | index.html:111 |  |
| `info-topline` | viewer.css:753 viewer.css:763 viewer.css:961 | index.html:102 |  |
| `lanyard` | viewer.css:478 viewer.css:933 viewer.css:997 | index.html:41 |  |
| `lanyard-clip` | viewer.css:508 viewer.css:520 viewer.css:935 viewer.css:936 viewer.css:999 viewer.css:1000 | index.html:43 |  |
| `lanyard-strap` | viewer.css:488 viewer.css:501 viewer.css:934 viewer.css:998 | index.html:42 |  |
| `mouse-mark` | viewer.css:708 | index.html:98 |  |
| `name-en` | viewer.css:792 viewer.css:966 | index.html:108 |  |
| `pass-card` | viewer.css:240 viewer.css:251 | index.html:47 |  |
| `pool-line` | viewer.css:793 viewer.css:802 viewer.css:967 viewer.css:968 viewer.css:1016 | index.html:109 |  |
| `rarity-badge` | viewer.css:765 viewer.css:779 viewer.css:780 viewer.css:963 viewer.css:964 | index.html:104 |  |
| `result-count` | viewer.css:113 viewer.css:114 viewer.css:904 | index.html:25 |  |
| `rig` | viewer.css:229 viewer.css:239 viewer.css:241 viewer.css:924 viewer.css:928 viewer.css:929 | index.html:40 |  |
| `ring-one` | viewer.css:186 viewer.css:919 | index.html:34 |  |
| `ring-two` | viewer.css:187 viewer.css:920 | index.html:35 |  |
| `stage` | viewer.css:139 viewer.css:912 | index.html:31 |  |
| `stage-badge` | viewer.css:765 viewer.css:780 viewer.css:781 viewer.css:963 viewer.css:964 | index.html:105 |  |
| `stage-beam` | viewer.css:188 viewer.css:921 | index.html:36 |  |
| `stage-halo` | viewer.css:160 viewer.css:475 viewer.css:918 | index.html:33 |  |
| `stage-ring` | viewer.css:174 viewer.css:186 viewer.css:187 viewer.css:919 viewer.css:920 | index.html:34 index.html:35 |  |
| `stage-serial` | viewer.css:148 viewer.css:917 | index.html:32 |  |
| `state-chip` | viewer.css:683 viewer.css:951 | index.html:97 |  |
| `unlock-chip` | viewer.css:842 viewer.css:843 viewer.css:983 | index.html:127 |  |
| `viewer` | viewer.css:22 | index.html:10 |  |
| `viewer-body` | viewer.css:130 viewer.css:906 | index.html:30 |  |
| `viewer-head` | viewer.css:61 viewer.css:74 viewer.css:897 viewer.css:898 | index.html:16 |  |
| `wear-block` | viewer.css:808 viewer.css:973 | index.html:120 |  |
| `wear-head` | viewer.css:809 viewer.css:810 viewer.css:811 viewer.css:812 viewer.css:974 viewer.css:975 …+2 | index.html:121 |  |
| `wear-range` | viewer.css:839 viewer.css:840 viewer.css:980 viewer.css:981 | index.html:123 |  |
| `wear-track` | viewer.css:813 viewer.css:821 viewer.css:830 viewer.css:978 viewer.css:979 | index.html:122 |  |

## CSS 自定义属性（变量）

| 变量 | 定义（文件:行 @选择器） | 被 var() 使用次数 |
|---|---|---|
| `--accent` | style.css:11 @`:root`<br>style.css:46 @`body`<br>style.css:604 @`body.theme-dark` | 46 |
| `--accent-ink` | style.css:12 @`:root`<br>style.css:47 @`body`<br>style.css:605 @`body.theme-dark` | 6 |
| `--amber` | base.css:18 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 1 |
| `--art` | **未定义** | 1 |
| `--back` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--backdrop` | style.css:20 @`:root`<br>style.css:55 @`body`<br>style.css:613 @`body.theme-dark` | 3 |
| `--badge` | **未定义** | 1 |
| `--bg` | gallery.css:2 @`:root`<br>base.css:2 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…`<br>style.css:3 @`:root`<br>…共 7 处 | 10 |
| `--bg-2` | base.css:3 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 0 |
| `--bg-3` | base.css:4 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 0 |
| `--blue` | viewer.css:15 @`:root`<br>viewer.css:15 @`:root` | 0 |
| `--btn-bg` | style.css:15 @`:root`<br>style.css:50 @`body`<br>style.css:608 @`body.theme-dark` | 5 |
| `--btn-border` | style.css:17 @`:root`<br>style.css:52 @`body`<br>style.css:610 @`body.theme-dark` | 9 |
| `--btn-hover` | style.css:16 @`:root`<br>style.css:51 @`body`<br>style.css:609 @`body.theme-dark` | 8 |
| `--btn-text` | style.css:18 @`:root`<br>style.css:53 @`body`<br>style.css:611 @`body.theme-dark` | 1 |
| `--button` | showcase.css:6 @`:root`<br>showcase.css:8 @`:root` | 2 |
| `--coat` | draw.css:22 @`.draw-pool`<br>ui.css:270 @`.guide-slide`<br>ui.css:283 @`.guide-slide:nth-child(2)`<br>ui.css:284 @`.guide-slide:nth-child(3)`<br>ui.css:285 @`.guide-slide:nth-child(4)`<br>…共 6 处 | 3 |
| `--cols` | reveal.css:106 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:127 @`.rv-wall.one`<br>reveal.css:129 @`.rv-wall`<br>reveal.css:130 @`.rv-wall.few` | 4 |
| `--creature-bg` | **未定义** | 2 |
| `--creature-ink` | **未定义** | 1 |
| `--danger` | style.css:13 @`:root`<br>style.css:48 @`body`<br>style.css:606 @`body.theme-dark` | 16 |
| `--display` | style.css:30 @`:root` | 10 |
| `--done` | **未定义** | 1 |
| `--down` | **未定义** | 1 |
| `--faint` | viewer.css:7 @`:root`<br>viewer.css:7 @`:root`<br>style.css:10 @`:root`<br>style.css:45 @`body`<br>style.css:603 @`body.theme-dark` | 19 |
| `--fall` | ui.css:323 @`body.game-open`<br>ui.css:324 @`body.game-open.theme-dark` | 1 |
| `--field-bg` | style.css:14 @`:root`<br>style.css:49 @`body`<br>style.css:607 @`body.theme-dark` | 25 |
| `--flat` | **未定义** | 1 |
| `--foil` | style.css:29 @`:root` | 4 |
| `--g` | reveal.css:18 @`.rv .r-common`<br>reveal.css:19 @`.rv .r-rare`<br>reveal.css:20 @`.rv .r-epic`<br>reveal.css:21 @`.rv .r-legendary`<br>reveal.css:22 @`.rv .r-ultimate`<br>…共 6 处 | 14 |
| `--glow` | style.css:821 @`.showcase-panel` | 3 |
| `--go` | ui.css:226 @`html[data-go]`<br>ui.css:227 @`html[data-go="next"]`<br>ui.css:228 @`html[data-go="prev"]` | 2 |
| `--gold` | gallery.css:5 @`:root`<br>viewer.css:8 @`:root`<br>viewer.css:8 @`:root`<br>base.css:13 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>…共 6 处 | 44 |
| `--gold-2` | base.css:14 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 2 |
| `--gold-ink` | viewer.css:10 @`:root`<br>viewer.css:10 @`:root` | 2 |
| `--gold-soft` | viewer.css:9 @`:root`<br>viewer.css:9 @`:root` | 4 |
| `--green` | base.css:15 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 3 |
| `--green-2` | base.css:16 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 0 |
| `--gx` | reveal.css:109 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall` | 3 |
| `--gy` | reveal.css:110 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall`<br>reveal.css:130 @`.rv-wall.few` | 2 |
| `--h` | ui.css:88 @`.entry-fan`<br>ui.css:136 @`.entry-fan` | 6 |
| `--hi` | reveal.css:82 @`.rv-aura::before` | 1 |
| `--holo` | viewer.css:13 @`:root`<br>viewer.css:13 @`:root` | 0 |
| `--holo-pink` | viewer.css:14 @`:root`<br>viewer.css:14 @`:root` | 0 |
| `--ink` | offline.html:8 @`:root`<br>offline.html:9 @`:root`<br>viewer.css:2 @`:root`<br>viewer.css:2 @`:root`<br>base.css:9 @`:root`<br>…共 7 处 | 8 |
| `--ink-2` | base.css:10 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 3 |
| `--k` | reveal.css:74 @`.rv-aura.r-common`<br>reveal.css:75 @`.rv-aura.r-rare`<br>reveal.css:76 @`.rv-aura.r-epic`<br>reveal.css:77 @`.rv-aura.r-legendary`<br>reveal.css:78 @`.rv-aura.r-ultimate` | 2 |
| `--key` | **未定义** | 1 |
| `--line` | gallery.css:4 @`:root`<br>viewer.css:11 @`:root`<br>viewer.css:11 @`:root`<br>base.css:7 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>…共 11 处 | 45 |
| `--line-soft` | viewer.css:12 @`:root`<br>viewer.css:12 @`:root`<br>style.css:7 @`:root`<br>style.css:42 @`body`<br>style.css:600 @`body.theme-dark` | 24 |
| `--line-strong` | base.css:8 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 1 |
| `--lo` | reveal.css:83 @`.rv-aura::before` | 1 |
| `--long` | **未定义** | 2 |
| `--main` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--mk-down` | market.css:6 @`.market-view`<br>market.css:21 @`body.game-open.theme-dark .ma…` | 6 |
| `--mk-line-1` | market.css:7 @`.market-view`<br>market.css:22 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-line-2` | market.css:8 @`.market-view`<br>market.css:23 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-line-3` | market.css:9 @`.market-view`<br>market.css:24 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-up` | market.css:5 @`.market-view`<br>market.css:20 @`body.game-open.theme-dark .ma…` | 6 |
| `--muted` | gallery.css:7 @`:root`<br>viewer.css:6 @`:root`<br>viewer.css:6 @`:root`<br>base.css:11 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>…共 11 处 | 86 |
| `--muted-2` | base.css:12 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 5 |
| `--n` | **未定义** | 5 |
| `--name` | reveal.css:111 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:127 @`.rv-wall.one` | 2 |
| `--navy` | viewer.css:3 @`:root`<br>viewer.css:3 @`:root` | 0 |
| `--on` | offline.html:8 @`:root`<br>offline.html:9 @`:root`<br>showcase.css:6 @`:root`<br>showcase.css:8 @`:root` | 2 |
| `--pack` | **未定义** | 1 |
| `--page` | showcase.css:6 @`:root`<br>showcase.css:8 @`:root` | 1 |
| `--panel` | gallery.css:3 @`:root`<br>viewer.css:4 @`:root`<br>viewer.css:4 @`:root`<br>base.css:5 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>…共 9 处 | 25 |
| `--panel-2` | base.css:6 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…`<br>style.css:5 @`:root`<br>style.css:40 @`body`<br>…共 6 处 | 3 |
| `--paper` | gallery.css:6 @`:root`<br>viewer.css:5 @`:root`<br>viewer.css:5 @`:root` | 4 |
| `--prism` | ui.css:412 @`.prism`<br>ui.css:417 @`.theme-dark .prism` | 1 |
| `--px` | reveal.css:108 @`.rv-wall`<br>reveal.css:129 @`.rv-wall` | 1 |
| `--radius` | base.css:25 @`:root` | 1 |
| `--radius-sm` | base.css:26 @`:root` | 2 |
| `--rail-w` | base.css:24 @`:root`<br>responsive.css:13 @`:root` | 2 |
| `--rarity-ink` | ui.css:408 @`.r-rare`<br>ui.css:409 @`.r-epic`<br>ui.css:410 @`.r-legendary`<br>ui.css:411 @`.r-ultimate`<br>ui.css:412 @`.prism`<br>…共 10 处 | 2 |
| `--rarity-line` | ui.css:344 @`.r-rare`<br>ui.css:345 @`.r-epic`<br>ui.css:346 @`.r-legendary`<br>ui.css:347 @`.r-ultimate`<br>ui.css:348 @`.prism` | 8 |
| `--rays` | **未定义** | 2 |
| `--red` | base.css:20 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 0 |
| `--rise` | ui.css:323 @`body.game-open`<br>ui.css:324 @`body.game-open.theme-dark` | 1 |
| `--rows` | reveal.css:107 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:127 @`.rv-wall.one`<br>reveal.css:129 @`.rv-wall`<br>reveal.css:130 @`.rv-wall.few` | 2 |
| `--run` | **未定义** | 2 |
| `--rust` | base.css:19 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 0 |
| `--sans` | base.css:21 @`:root` | 10 |
| `--seal` | style.css:32 @`:root` | 4 |
| `--seal-ink` | style.css:33 @`:root` | 4 |
| `--serif` | base.css:22 @`:root`<br>style.css:31 @`:root` | 27 |
| `--shadow` | base.css:27 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>style.css:19 @`:root`<br>style.css:54 @`body`<br>style.css:612 @`body.theme-dark` | 8 |
| `--soft` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--t` | reveal.css:74 @`.rv-aura.r-common`<br>reveal.css:75 @`.rv-aura.r-rare`<br>reveal.css:76 @`.rv-aura.r-epic`<br>reveal.css:77 @`.rv-aura.r-legendary`<br>reveal.css:78 @`.rv-aura.r-ultimate` | 1 |
| `--tab-h` | ui.css:30 @`:root`<br>ui.css:194 @`:root`<br>ui.css:215 @`:root` | 3 |
| `--teal` | base.css:17 @`:root`<br>light.css:3 @`html[data-theme="light"]`<br>light.css:346 @`html[data-theme="light"] .map…` | 0 |
| `--text` | showcase.css:6 @`:root`<br>showcase.css:8 @`:root`<br>style.css:8 @`:root`<br>style.css:43 @`body`<br>style.css:601 @`body.theme-dark` | 60 |
| `--tier` | **未定义** | 6 |
| `--toast-bg` | style.css:21 @`:root`<br>style.css:56 @`body`<br>style.css:614 @`body.theme-dark` | 1 |
| `--toast-border` | style.css:22 @`:root`<br>style.css:57 @`body`<br>style.css:615 @`body.theme-dark` | 1 |
| `--toast-error-border` | style.css:26 @`:root`<br>style.css:61 @`body`<br>style.css:619 @`body.theme-dark` | 1 |
| `--toast-error-text` | style.css:27 @`:root`<br>style.css:62 @`body`<br>style.css:620 @`body.theme-dark` | 1 |
| `--toast-success-border` | style.css:24 @`:root`<br>style.css:59 @`body`<br>style.css:617 @`body.theme-dark` | 1 |
| `--toast-success-text` | style.css:25 @`:root`<br>style.css:60 @`body`<br>style.css:618 @`body.theme-dark` | 1 |
| `--toast-text` | style.css:23 @`:root`<br>style.css:58 @`body`<br>style.css:616 @`body.theme-dark` | 1 |
| `--token-bg` | **未定义** | 2 |
| `--tone` | light.css:108 @`html[data-theme="light"] .ton…`<br>light.css:109 @`html[data-theme="light"] .ton…`<br>light.css:110 @`html[data-theme="light"] .ton…`<br>light.css:111 @`html[data-theme="light"] .ton…`<br>overview.css:241 @`.tone-farm`<br>…共 11 处 | 10 |
| `--tone-line` | light.css:108 @`html[data-theme="light"] .ton…`<br>light.css:109 @`html[data-theme="light"] .ton…`<br>light.css:110 @`html[data-theme="light"] .ton…`<br>light.css:111 @`html[data-theme="light"] .ton…`<br>overview.css:241 @`.tone-farm`<br>…共 8 处 | 2 |
| `--tone-soft` | light.css:108 @`html[data-theme="light"] .ton…`<br>light.css:109 @`html[data-theme="light"] .ton…`<br>light.css:110 @`html[data-theme="light"] .ton…`<br>light.css:111 @`html[data-theme="light"] .ton…`<br>overview.css:241 @`.tone-farm`<br>…共 8 处 | 3 |
| `--topbar-h` | base.css:23 @`:root`<br>responsive.css:13 @`:root` | 6 |
| `--up` | **未定义** | 1 |
| `--w` | reveal.css:113 @`.rv-wall` | 16 |
| `--x` | **未定义** | 1 |
| `--y` | **未定义** | 1 |
| `--zoom` | ui.css:226 @`html[data-go]`<br>ui.css:229 @`html[data-go="in"]`<br>ui.css:230 @`html[data-go="out"]` | 1 |

## 动画

| @keyframes | 定义 | 被使用（选择器@位置） |
|---|---|---|
| `cv-in` | card-viewer.css:114 | `.cv`@card-viewer.css:14<br>`.cv-share`@card-viewer.css:70 |
| `cv-pop` | card-viewer.css:115 | `.cv-share-view canvas`@card-viewer.css:73 |
| `cv-hint` | card-viewer.css:116 | `.cv-hint`@card-viewer.css:31 |
| `fadeIn` | base.css:572 | `.scrim`@base.css:491 |
| `sheetIn` | base.css:573 | `.sheet`@base.css:507 |
| `dialogIn` | base.css:574 | `.dialog`@base.css:537 |
| `toastIn` | base.css:575 | `.toast`@base.css:568 |
| `toastOut` | base.css:576 | `.toast.is-out`@base.css:570 |
| `dotPulse` | inn.css:254 | `.guest-dots i`@inn.css:158 |
| `mk-flash` | market.css:354 | `.mk-flash.on`@market.css:353 |
| `rv-in` | reveal.css:53 | `.rv`@reveal.css:16 |
| `rv-swipe` | reveal.css:102 | `.rv-hint i`@reveal.css:100 |
| `hb-pulse` | reveal.css:167 | `.rv-aura::before`@reveal.css:87 |
| `hb-spin` | reveal.css:168 | `:is(.rv-aura.r-legendary, .rv-aura.r-ul…`@reveal.css:89<br>`.spot-card:is(.r-legendary, .r-ultimate…`@reveal.css:162 |
| `hb-rise` | reveal.css:169 | `.opened .hb-face`@reveal.css:150 |
| `hb-pop` | reveal.css:170 | `.rv-track .on`@reveal.css:60<br>`.spot-card`@reveal.css:159 |
| `hb-strip` | reveal.css:171 | `.opened .hb-pack i:first-child`@reveal.css:153 |
| `hb-drop` | reveal.css:172 | `.opened .hb-pack`@reveal.css:152 |
| `theme-wash` | style.css:478 | `.theme-wash.active`@style.css:476 |
| `theme-pan` | style.css:483 | `.theme-wash.active`@style.css:476 |
| `confirmIn` | style.css:744 | `.draw-confirm-card`@draw.css:103 |
| `fan-out` | ui.css:105 | `.entry-fan i`@ui.css:101 |
| `fan-breathe` | ui.css:106 | `.entry-fan i`@ui.css:101 |
| `tab-pop` | ui.css:174 | `.tab-link.active .icon`@ui.css:173 |
| `toast-in` | ui.css:223 | `.toast`@ui.css:222 |
| `page-out` | ui.css:238 | `html[data-go]::view-transition-old(page)`@ui.css:236 |
| `page-in` | ui.css:239 | `html[data-go]::view-transition-new(page)`@ui.css:237<br>`html[data-go] .content > .view`@ui.css:241 |
| `tile-sweep` | ui.css:430 | `.pass-tile:is(.r-epic, .r-legendary, .r…`@ui.css:422 |

## 媒体查询断点

| 文件 | 条件 | 次数 | 行 |
|---|---|---|---|
| `offline.html` | `@media (prefers-color-scheme: dark)` | 1 | 9 |
| `gallery.css` | `@media (max-width: 700px)` | 1 | 64 |
| `viewer.css` | `@media (max-width: 700px)` | 2 | 894 996 |
| `viewer.css` | `@media (max-width: 700px)` | 2 | 894 996 |
| `card-viewer.css` | `@media (min-width: 900px)` | 1 | 84 |
| `card-viewer.css` | `@media (max-width: 899px) and (max-height: 520px)` | 1 | 94 |
| `card-viewer.css` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 | 101 |
| `card-viewer.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 108 |
| `draw.css` | `@media (max-width: 1000px)` | 1 | 116 |
| `draw.css` | `@media (max-width: 760px)` | 1 | 130 |
| `draw.css` | `@media (max-width: 370px)` | 1 | 142 |
| `draw.css` | `@media (max-width: 1000px) and (max-height: 700px)` | 1 | 147 |
| `draw.css` | `@media (max-height: 560px)` | 1 | 152 |
| `draw.css` | `@media (max-height: 420px)` | 1 | 170 |
| `base.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 592 |
| `farm-compact.css` | `@media (max-width: 820px)` | 1 | 5 |
| `farm-compact.css` | `@media (max-width: 480px)` | 1 | 45 |
| `friends.css` | `@media (max-width: 1100px)` | 1 | 229 |
| `friends.css` | `@media (max-width: 820px)` | 1 | 234 |
| `friends.css` | `@media (max-width: 480px)` | 1 | 252 |
| `light.css` | `@media (max-width: 960px)` | 1 | 323 |
| `process.css` | `@media (max-width: 960px)` | 1 | 72 |
| `ranch.css` | `@media (max-width: 1280px)` | 1 | 52 |
| `ranch.css` | `@media (max-width: 960px)` | 1 | 53 |
| `responsive.css` | `@media (max-width: 1260px)` | 1 | 1 |
| `responsive.css` | `@media (max-width: 1100px)` | 1 | 6 |
| `responsive.css` | `@media (max-width: 960px)` | 2 | 12 188 |
| `responsive.css` | `@media (max-width: 720px)` | 3 | 54 193 216 |
| `responsive.css` | `@media (max-width: 420px)` | 1 | 178 |
| `responsive.css` | `@media (max-width: 430px)` | 1 | 229 |
| `ui-refresh.css` | `@media (max-width: 960px)` | 3 | 117 381 403 |
| `ui-refresh.css` | `@media (max-width: 1024px)` | 2 | 304 390 |
| `ui-refresh.css` | `@media (min-width: 961px)` | 1 | 376 |
| `market.css` | `@media (max-width: 1100px)` | 1 | 357 |
| `market.css` | `@media (max-width: 760px)` | 1 | 403 |
| `market.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 471 |
| `reveal.css` | `@container (max-aspect-ratio: 1/1)` | 1 | 128 |
| `reveal.css` | `@media (hover: hover)` | 1 | 142 |
| `reveal.css` | `@media (orientation: landscape) and (max-height: 520px)` | 1 | 175 |
| `showcase.css` | `@media (prefers-color-scheme: dark)` | 1 | 7 |
| `style.css` | `@media (max-width: 760px)` | 3 | 569 693 749 |
| `style.css` | `@media (max-width: 520px)` | 4 | 585 697 753 793 |
| `style.css` | `@media (max-height: 560px)` | 1 | 765 |
| `style.css` | `@media (max-width: 340px)` | 1 | 783 |
| `style.css` | `@media (max-width: 720px)` | 1 | 969 |
| `style.css` | `@media (max-width: 430px)` | 1 | 976 |
| `ui.css` | `@media (min-width: 900px)` | 1 | 133 |
| `ui.css` | `@media (min-width: 560px) and (max-width: 899px)` | 1 | 139 |
| `ui.css` | `@media (max-height: 520px) and (max-width: 899px)` | 1 | 143 |
| `ui.css` | `@media (min-width: 761px)` | 1 | 179 |
| `ui.css` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 | 185 |
| `ui.css` | `@media (min-width: 761px) and (max-height: 560px)` | 1 | 190 |
| `ui.css` | `@media (max-width: 760px)` | 2 | 193 359 |
| `ui.css` | `@media (max-width: 760px) and (max-height: 560px)` | 1 | 214 |
| `ui.css` | `@supports not (view-transition-name: none)` | 1 | 240 |
| `ui.css` | `@media (max-width: 1000px)` | 1 | 356 |
| `ui.css` | `@media (max-width: 520px)` | 3 | 380 404 443 |

