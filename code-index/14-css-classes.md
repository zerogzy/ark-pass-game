# CSS 类索引、变量与断点

按 class 名反查：在哪条 CSS 规则里定义、哪些 HTML 元素用到、哪些 JS 字符串里出现。JS 一列是按「字符串中出现同名词」匹配的，拼接出来的 class 名匹配不到。

[← 返回索引首页](README.md)

## `public/_v024/minigames/pass`（561 个 class）

- 只在 CSS 中出现、HTML/JS 里没找到同名词的（28）：`dex-source-list` `is-blue` `is-gold` `is-issue` `is-pink` `is-ready` `kind-activity` `kind-announce` `kind-update` `mk-bg-down` `mk-kind-earnings` `mk-kind-liq` `mk-kind-macro` `mk-kind-review` `mk-kind-rumor` `mk-kind-split` `mk-side-long` `mk-side-short` `r-common` `r-epic` `r-legendary` `r-rare` `s-1` `s-2` `s-3` `s-4` `s-5` `s-6`
- 在 HTML/JS 中出现但没有任何 CSS 规则的（1）：`me-id`

| class | CSS 规则 | HTML | JS |
|---|---|---|---|
| `account-status` | style.css:352 ui.css:261 ui.css:347 ui.css:348 ui.css:349 | index.html:404 |  |
| `active` | intro.css:149 intro.css:150 market.css:107 market.css:427 style.css:386 style.css:774 …+6 |  | app.js:509 app.js:511 app.js:513 app.js:629 app.js:854 app.js:1086 …+7 |
| `almanac` | ui.css:184 | index.html:145 |  |
| `almanac-date` | ui.css:9 ui.css:185 ui.css:186 ui.css:187 | index.html:146 |  |
| `almanac-lines` | ui.css:188 ui.css:189 ui.css:190 ui.css:191 ui.css:192 | index.html:147 |  |
| `arriving` | intro.css:224 intro.css:225 intro.css:226 intro.css:227 |  | intro.js:220 intro.js:226 |
| `art` | style.css:304 style.css:310 style.css:323 style.css:324 style.css:693 ui.css:312 …+8 |  | app.js:732 card-viewer.js:104 art-assets.js:20 ui-ranch.js:51 ui-shared.js:80 intro-shader.js:11 …+3 |
| `at-right` | market.css:196 |  | market-chart.js:181 |
| `auth-field` | intro.css:152 intro.css:153 intro.css:154 intro.css:155 |  | intro.js:36 |
| `auth-form` | style.css:36 style.css:37 style.css:38 style.css:47 style.css:48 |  | app.js:1265 app.js:1657 intro.js:36 market.js:707 |
| `auth-tab` | intro.css:148 intro.css:149 intro.css:150 |  | intro.js:36 |
| `auth-tabs` | intro.css:147 intro.css:210 |  | intro.js:36 |
| `avatar` | parts.css:171 parts.css:172 market.css:346 market.css:347 showcase.css:28 showcase.css:29 …+4 |  | avatar.js:11 avatar.js:16 ui-friends.js:14 ui-friends.js:15 ui-friends.js:27 ui-friends.js:82 …+1 |
| `avatar-emblem` | ui.css:343 |  | avatar.js:11 |
| `back` | card-viewer.css:100 |  | card-viewer.js:109 card-viewer.js:165 |
| `balance-pill` | frame.css:61 frame.css:73 frame.css:216 frame.css:217 frame.css:218 style.css:135 …+8 | index.html:42 index.html:106 |  |
| `balance-popover` | style.css:161 | index.html:110 |  |
| `balance-popover-label` | style.css:175 | index.html:111 |  |
| `balance-popover-value` | style.css:182 ui.css:9 | index.html:112 |  |
| `balance-wrap` | style.css:134 | index.html:105 |  |
| `bar` | frame.css:145 pages.css:29 pages.css:35 pages.css:60 pages.css:79 parts.css:87 …+8 |  | app.js:766 ui-inn.js:49 ui-inn.js:54 ui-inn.js:67 ui-overview.js:91 ui-process.js:25 …+4 |
| `board` | pages.css:7 pages.css:8 pages.css:10 pages.css:11 pages.css:12 pages.css:13 …+13 |  | ui-overview.js:76 |
| `board-open` | pages.css:9 pages.css:10 pages.css:11 |  | ui-overview.js:76 |
| `boards` | pages.css:5 pages.css:109 |  | ui-overview.js:117 |
| `brand` | frame.css:53 frame.css:55 frame.css:210 | index.html:36 |  |
| `brand-back` | frame.css:54 frame.css:55 frame.css:211 | index.html:37 |  |
| `brand-lockup` | style.css:106 style.css:662 | index.html:95 |  |
| `brand-logo` | frame.css:56 frame.css:212 style.css:112 style.css:483 style.css:498 style.css:639 …+4 | index.html:38 index.html:96 |  |
| `brand-mark` | style.css:28 style.css:484 style.css:497 style.css:652 style.css:664 ui.css:5 | index.html:98 |  |
| `brand-sub` | style.css:126 style.css:485 style.css:651 ui.css:67 | index.html:99 |  |
| `brand-text` | frame.css:57 frame.css:58 frame.css:59 frame.css:203 frame.css:213 frame.css:214 …+2 | index.html:39 index.html:97 |  |
| `btn` | draw.css:113 frame.css:154 frame.css:171 frame.css:172 frame.css:173 frame.css:174 …+36 | index.html:281 index.html:282 index.html:372 index.html:408 index.html:456 index.html:457 | app.js:996 app.js:1007 app.js:1045 app.js:1095 app.js:1265 app.js:1390 …+22 |
| `card-viewer-open` | style.css:691 |  | card-viewer.js:192 card-viewer.js:224 |
| `cells` | pages.css:21 pages.css:22 pages.css:23 pages.css:24 pages.css:25 pages.css:117 …+1 |  | ui-overview.js:76 ui-shared.js:132 market.js:390 market.js:401 market.js:413 |
| `chip` | sheets.css:20 sheets.css:21 |  | ui-modals.js:53 intro-shader.js:11 |
| `chips` | sheets.css:19 |  | ui-modals.js:56 warehouse.js:57 |
| `codex-showcase` | style.css:696 | index.html:394 |  |
| `coin-mark` | draw.css:88 frame.css:74 frame.css:218 parts.css:84 style.css:149 style.css:500 …+1 | index.html:42 index.html:107 index.html:215 index.html:216 index.html:217 | ui-shared.js:40 |
| `collection-back` | style.css:601 style.css:617 style.css:618 style.css:619 style.css:633 ui.css:92 …+1 | index.html:364 index.html:382 |  |
| `collection-grid` | style.css:337 style.css:491 style.css:695 style.css:859 style.css:862 | index.html:395 |  |
| `cols` | frame.css:147 frame.css:148 frame.css:149 frame.css:206 frame.css:224 pages.css:6 |  | ui-farm.js:72 ui-friends.js:68 ui-inn.js:95 ui-overview.js:117 ui-process.js:57 ui-ranch.js:79 |
| `content` | draw.css:4 draw.css:131 draw.css:153 intro.css:226 style.css:191 style.css:488 …+6 | index.html:132 | app.js:48 market.js:610 motion.js:68 |
| `cv` | card-viewer.css:2 card-viewer.css:18 card-viewer.css:24 card-viewer.css:32 card-viewer.css:33 card-viewer.css:34 …+8 |  | card-viewer.js:158 |
| `cv-crimson` | card-viewer.css:18 card-viewer.css:107 |  | card-viewer.js:158 |
| `cv-facts` | card-viewer.css:81 card-viewer.css:82 card-viewer.css:83 card-viewer.css:84 card-viewer.css:85 card-viewer.css:129 |  | card-viewer.js:165 |
| `cv-flat` | card-viewer.css:99 card-viewer.css:100 card-viewer.css:101 card-viewer.css:102 card-viewer.css:103 card-viewer.css:132 |  | card-viewer.js:100 |
| `cv-head` | card-viewer.css:38 card-viewer.css:39 card-viewer.css:40 card-viewer.css:41 card-viewer.css:109 |  | card-viewer.js:165 |
| `cv-hint` | card-viewer.css:52 card-viewer.css:110 card-viewer.css:119 card-viewer.css:125 |  | card-viewer.js:165 |
| `cv-info` | card-viewer.css:60 card-viewer.css:61 card-viewer.css:69 card-viewer.css:112 card-viewer.css:113 card-viewer.css:122 …+2 |  | card-viewer.js:165 |
| `cv-note` | card-viewer.css:86 |  | card-viewer.js:136 card-viewer.js:165 card-viewer.js:187 |
| `cv-poster` | card-viewer.css:48 card-viewer.css:49 card-viewer.css:50 card-viewer.css:132 |  | card-viewer.js:165 card-viewer.js:195 |
| `cv-prism` | card-viewer.css:24 card-viewer.css:108 |  | card-viewer.js:158 |
| `cv-scale` | card-viewer.css:78 card-viewer.css:79 card-viewer.css:80 |  | card-viewer.js:140 |
| `cv-serial` | card-viewer.css:70 card-viewer.css:71 card-viewer.css:72 |  | card-viewer.js:165 card-viewer.js:183 |
| `cv-share` | card-viewer.css:91 card-viewer.css:92 card-viewer.css:132 |  | card-viewer.js:254 card-viewer.js:265 share-card.js:60 |
| `cv-share-acts` | card-viewer.css:95 card-viewer.css:96 card-viewer.css:97 |  | share-card.js:61 |
| `cv-share-view` | card-viewer.css:93 card-viewer.css:94 card-viewer.css:132 |  | share-card.js:61 share-card.js:82 |
| `cv-stage` | card-viewer.css:42 card-viewer.css:43 card-viewer.css:44 card-viewer.css:45 |  | card-viewer.js:165 card-viewer.js:194 |
| `cv-tier` | card-viewer.css:67 card-viewer.css:68 |  | card-viewer.js:165 |
| `cv-title` | card-viewer.css:65 card-viewer.css:66 |  | card-viewer.js:165 |
| `cv-toast` | card-viewer.css:87 card-viewer.css:88 |  | card-viewer.js:165 card-viewer.js:209 card-viewer.js:211 |
| `cv-tools` | card-viewer.css:53 card-viewer.css:54 card-viewer.css:55 card-viewer.css:56 card-viewer.css:57 card-viewer.css:111 …+1 |  | card-viewer.js:165 |
| `cv-wear` | card-viewer.css:73 card-viewer.css:74 card-viewer.css:75 card-viewer.css:76 card-viewer.css:77 card-viewer.css:128 |  | card-viewer.js:140 |
| `cv-word` | card-viewer.css:46 card-viewer.css:114 card-viewer.css:119 |  | card-viewer.js:165 |
| `danger` | style.css:869 style.css:870 |  | market-chart.js:133 |
| `danger-solid` | style.css:871 style.css:872 |  | app.js:1390 |
| `delete-guest-target` | style.css:873 style.css:881 style.css:882 style.css:883 |  | app.js:1390 |
| `dex-face` | style.css:839 style.css:840 style.css:841 |  | app.js:965 |
| `dex-form` | style.css:826 style.css:838 style.css:841 style.css:842 style.css:845 |  | app.js:965 app.js:1878 |
| `dex-form-meta` | style.css:843 ui.css:327 |  | app.js:965 |
| `dex-forms` | style.css:825 |  | app.js:971 |
| `dex-pair` | style.css:815 style.css:855 |  | app.js:971 |
| `dex-pair-head` | style.css:822 style.css:823 style.css:824 style.css:856 ui.css:324 ui.css:327 |  | app.js:971 |
| `dex-pairs` | style.css:809 style.css:849 |  | app.js:976 |
| `dex-source` | style.css:784 style.css:804 style.css:860 |  | app.js:976 |
| `dex-source-count` | style.css:808 ui.css:324 |  | app.js:976 |
| `dex-source-head` | style.css:792 style.css:802 style.css:803 style.css:804 style.css:850 |  | app.js:976 |
| `dex-source-list` | style.css:783 |  |  |
| `dex-source-title` | style.css:805 style.css:806 style.css:807 ui.css:323 ui.css:324 |  | app.js:976 |
| `dex-state` | style.css:844 style.css:845 ui.css:327 |  | app.js:965 |
| `dish` | pages.css:92 pages.css:94 pages.css:95 pages.css:96 pages.css:97 |  | ui-inn.js:26 ui-inn.js:81 ui-inn.js:96 |
| `dish-art` | pages.css:93 pages.css:97 |  | ui-inn.js:81 |
| `dishes` | pages.css:91 pages.css:131 |  | art-assets.js:47 ui-inn.js:96 |
| `dragging` | style.css:221 style.css:228 |  | app.js:1927 app.js:1961 |
| `draw-box` | draw.css:53 draw.css:54 draw.css:55 draw.css:63 draw.css:64 draw.css:65 …+1 | index.html:202 |  |
| `draw-confirm` | draw.css:102 | index.html:444 |  |
| `draw-confirm-actions` | draw.css:112 draw.css:113 | index.html:455 |  |
| `draw-confirm-card` | draw.css:103 draw.css:104 | index.html:445 |  |
| `draw-confirm-head` | draw.css:105 draw.css:106 draw.css:107 | index.html:446 |  |
| `draw-confirm-list` | draw.css:108 draw.css:109 draw.css:110 draw.css:111 | index.html:450 |  |
| `draw-cta` | draw.css:83 draw.css:84 draw.css:85 draw.css:86 draw.css:87 draw.css:88 …+9 | index.html:215 index.html:216 index.html:217 |  |
| `draw-cta-row` | draw.css:82 draw.css:135 draw.css:162 draw.css:166 | index.html:214 |  |
| `draw-faces` | draw.css:68 draw.css:69 draw.css:70 draw.css:124 draw.css:125 draw.css:143 …+2 | index.html:204 |  |
| `draw-info` | draw.css:49 draw.css:50 draw.css:51 draw.css:118 draw.css:119 draw.css:120 …+3 | index.html:197 |  |
| `draw-links` | draw.css:77 draw.css:78 draw.css:79 draw.css:80 draw.css:81 draw.css:133 …+3 | index.html:209 |  |
| `draw-main` | draw.css:42 draw.css:117 draw.css:156 draw.css:157 | index.html:196 |  |
| `draw-pool` | draw.css:21 draw.css:37 draw.css:38 draw.css:39 draw.css:138 draw.css:168 |  | app.js:629 |
| `draw-pools` | draw.css:19 draw.css:20 draw.css:155 draw.css:162 | index.html:194 |  |
| `draw-results-panel` | draw.css:97 draw.css:98 draw.css:99 draw.css:139 draw.css:140 | index.html:220 |  |
| `draw-roster` | draw.css:67 draw.css:123 draw.css:149 draw.css:161 draw.css:171 | index.html:203 |  |
| `draw-roster-text` | draw.css:71 draw.css:72 draw.css:73 draw.css:74 draw.css:126 draw.css:127 …+1 | index.html:205 |  |
| `draw-timer` | draw.css:51 draw.css:52 draw.css:121 draw.css:122 | index.html:200 |  |
| `draw-view` | draw.css:5 draw.css:16 draw.css:132 draw.css:154 | index.html:193 |  |
| `empty` | parts.css:94 parts.css:95 parts.css:96 parts.css:97 style.css:332 |  | app.js:985 engine-farm.js:302 engine-farm.js:313 engine-state.js:167 engine-state.js:171 engine-state.js:250 …+14 |
| `entry` | intro.css:3 intro.css:18 intro.css:109 intro.css:110 intro.css:222 intro.css:231 | index.html:79 | market.js:403 market.js:430 market.js:707 |
| `entry-card` | intro.css:124 intro.css:125 intro.css:142 intro.css:195 intro.css:196 intro.css:201 …+3 |  | intro.js:36 intro.js:88 intro.js:148 |
| `entry-links` | intro.css:177 intro.css:178 |  | intro.js:36 |
| `entry-note` | intro.css:179 intro.css:211 |  | intro.js:36 |
| `entry-theme` | intro.css:58 intro.css:74 intro.css:188 intro.css:217 |  | intro.js:59 intro.js:148 |
| `error` | style.css:477 |  | app.js:874 app.js:908 app.js:1030 app.js:1387 app.js:1464 app.js:1727 …+16 |
| `event-badge` | style.css:282 ui.css:238 |  | app.js:1064 app.js:1119 |
| `event-card` | style.css:269 style.css:281 style.css:292 style.css:293 style.css:400 ui.css:236 |  | app.js:1119 |
| `event-list` | style.css:268 | index.html:189 |  |
| `event-panel` | ui.css:140 | index.html:182 |  |
| `expanded-view` | style.css:572 |  | app.js:1769 app.js:655 |
| `facts` | parts.css:179 parts.css:180 parts.css:181 parts.css:182 parts.css:183 |  | ui-shared.js:132 |
| `farm-id` | pages.css:101 pages.css:102 pages.css:103 |  | ui-friends.js:70 |
| `farm-loading` | frame.css:144 frame.css:145 |  | app.js:766 app.js:790 |
| `few` | reveal.css:128 reveal.css:132 |  | reveal.js:302 |
| `flow` | pages.css:43 |  | ui-process.js:25 pass-glow.js:72 |
| `flow-art` | pages.css:47 pages.css:48 pages.css:119 pages.css:120 |  | ui-process.js:24 |
| `flow-belt` | pages.css:50 |  | ui-process.js:25 |
| `flow-end` | pages.css:44 pages.css:45 pages.css:46 |  | ui-process.js:24 |
| `foil` | frame.css:179 frame.css:180 |  | ui-inn.js:76 ui-overview.js:98 pass-shader.js:19 unbox.js:39 |
| `form-error` | intro.css:156 intro.css:157 style.css:49 ui.css:364 |  | app.js:1265 app.js:1390 app.js:1561 app.js:1657 intro.js:36 profile-edit.js:88 …+1 |
| `friend-add` | pages.css:104 pages.css:105 pages.css:106 |  | ui-friends.js:70 |
| `fs-enter` | style.css:596 | index.html:117 |  |
| `fs-exit` | style.css:596 | index.html:118 |  |
| `fullscreen-btn` | frame.css:107 frame.css:221 style.css:579 style.css:593 style.css:594 style.css:595 …+11 | index.html:50 index.html:115 |  |
| `game` | style.css:79 style.css:400 style.css:532 | index.html:92 |  |
| `game-locked` | style.css:509 style.css:514 |  | app.js:1191 app.js:1217 |
| `game-open` | draw.css:4 draw.css:131 draw.css:153 market.css:19 style.css:399 style.css:400 …+16 |  | app.js:1190 app.js:1216 |
| `ghost` | style.css:72 style.css:73 |  | intro-shader.js:11 |
| `guest` | pages.css:65 pages.css:66 pages.css:67 pages.css:78 pages.css:79 pages.css:126 …+1 |  | app.js:1350 app.js:1373 engine-state.js:781 engine-state.js:786 ui-inn.js:38 ui-inn.js:45 …+2 |
| `guest-copy` | pages.css:69 pages.css:70 pages.css:71 pages.css:72 pages.css:73 pages.css:74 |  | ui-inn.js:49 ui-inn.js:54 |
| `guest-pay` | pages.css:74 pages.css:75 |  | ui-inn.js:49 |
| `guest-photo` | pages.css:68 pages.css:130 |  | ui-inn.js:47 |
| `guest-short` | pages.css:89 |  | ui-inn.js:38 ui-inn.js:39 |
| `guest-time` | pages.css:76 pages.css:77 |  | ui-inn.js:49 ui-inn.js:54 |
| `guests` | pages.css:64 pages.css:125 |  | ui-inn.js:94 |
| `guide` | sheets.css:30 sheets.css:31 sheets.css:32 sheets.css:33 sheets.css:34 sheets.css:35 …+1 |  | app.js:145 app.js:1133 app.js:1179 app.js:1253 app.js:1937 app.js:2004 …+4 |
| `guide-carousel` | style.css:221 style.css:228 ui.css:135 ui.css:147 | index.html:134 | app.js:82 |
| `guide-carousel-footer` | ui.css:177 ui.css:254 | index.html:138 |  |
| `guide-carousel-track` | style.css:222 style.css:228 ui.css:148 | index.html:136 |  |
| `guide-carousel-viewport` | style.css:214 style.css:221 ui.css:148 | index.html:135 | app.js:83 |
| `guide-counter` | ui.css:181 | index.html:140 |  |
| `guide-dot` | ui.css:179 ui.css:180 |  | app.js:1084 app.js:1108 |
| `guide-dots` | ui.css:178 | index.html:139 |  |
| `guide-more-head` | style.css:296 style.css:297 style.css:298 |  | app.js:1050 app.js:1064 |
| `guide-more-item` | style.css:295 style.css:299 |  | app.js:1050 app.js:1064 |
| `guide-more-list` | style.css:294 |  | app.js:1045 |
| `guide-slide` | ui.css:150 ui.css:164 ui.css:165 ui.css:166 ui.css:167 ui.css:170 …+6 |  | app.js:1095 |
| `guide-slide-badge` | ui.css:169 |  | app.js:1095 |
| `guide-slide-btn` | ui.css:172 ui.css:250 |  | app.js:1095 |
| `guide-slide-copy` | ui.css:168 ui.css:247 |  | app.js:1095 |
| `guide-slide-print` | ui.css:174 ui.css:175 ui.css:176 ui.css:251 ui.css:252 ui.css:253 |  | app.js:1095 |
| `hb` | reveal.css:134 reveal.css:145 |  | reveal.js:302 reveal.js:379 |
| `hb-face` | reveal.css:135 reveal.css:147 reveal.css:148 reveal.css:152 |  | reveal.js:302 reveal.js:309 |
| `hb-halo` | reveal.css:140 reveal.css:141 reveal.css:142 reveal.css:143 |  | reveal.js:302 |
| `hb-name` | reveal.css:150 reveal.css:153 |  | reveal.js:302 reveal.js:307 |
| `hb-new` | reveal.css:149 |  | reveal.js:302 reveal.js:305 |
| `hb-pack` | reveal.css:135 reveal.css:137 reveal.css:138 reveal.css:139 reveal.css:145 reveal.css:154 …+1 |  | reveal.js:302 |
| `hb-style` | reveal.css:151 |  | reveal.js:302 reveal.js:305 |
| `hidden` | style.css:17 | index.html:92 index.html:110 index.html:193 index.html:220 index.html:232 index.html:311 …+10 | app.js:284 app.js:540 app.js:541 app.js:559 app.js:560 app.js:732 …+42 |
| `hold` | reveal.css:160 |  | reveal.js:334 reveal.js:396 |
| `home-card` | ui.css:220 ui.css:221 ui.css:222 |  | home.js:73 |
| `home-codex` | ui.css:9 ui.css:196 ui.css:197 ui.css:198 | index.html:149 |  |
| `home-empty` | ui.css:223 ui.css:224 |  | home.js:74 |
| `home-index` | ui.css:9 ui.css:206 ui.css:207 ui.css:208 ui.css:209 |  | home.js:83 |
| `home-market` | ui.css:137 ui.css:202 ui.css:203 | index.html:156 |  |
| `home-market-body` | ui.css:200 ui.css:201 | index.html:161 |  |
| `home-mine` | ui.css:216 |  | home.js:83 |
| `home-movers` | ui.css:213 ui.css:214 ui.css:215 |  | home.js:83 |
| `home-recent` | ui.css:138 | index.html:164 |  |
| `home-recent-list` | ui.css:218 ui.css:219 | index.html:169 |  |
| `home-spark` | ui.css:210 ui.css:211 ui.css:212 |  | home.js:27 |
| `home-today` | ui.css:136 ui.css:183 | index.html:144 |  |
| `home-view` | ui.css:126 ui.css:134 ui.css:141 ui.css:142 ui.css:143 ui.css:144 …+3 | index.html:133 |  |
| `home-welfare` | ui.css:193 ui.css:194 ui.css:195 | index.html:153 |  |
| `hot` | draw.css:89 draw.css:90 draw.css:94 | index.html:216 |  |
| `icon` | draw.css:80 frame.css:36 frame.css:125 frame.css:126 frame.css:174 frame.css:203 …+27 | index.html:125 index.html:126 index.html:127 index.html:128 index.html:129 index.html:210 …+13 | art-icons.js:35 ui-modals.js:13 ui-modals.js:77 ui-overview.js:76 ui-shared.js:47 ui-shared.js:69 …+8 |
| `icon-btn` | draw.css:99 draw.css:107 market.css:396 style.css:342 style.css:351 | index.html:226 index.html:290 index.html:438 index.html:448 |  |
| `icon-sprite` | ui.css:18 | index.html:58 |  |
| `immersive` | style.css:635 style.css:639 |  | app.js:1765 app.js:1766 app.js:1777 app.js:1778 app.js:1784 app.js:1789 …+8 |
| `in-app` | frame.css:107 ui.css:40 |  | app.js:2107 index.html:26 |
| `in-away` | intro.css:215 intro.css:216 intro.css:217 intro.css:218 intro.css:219 intro.css:220 …+2 |  | intro.js:190 intro.js:219 intro.js:225 |
| `in-bar` | intro.css:100 intro.css:101 | index.html:83 | intro.js:87 |
| `in-body` | intro.css:146 intro.css:198 intro.css:209 |  | intro.js:36 |
| `in-count` | intro.css:106 intro.css:107 intro.css:108 intro.css:110 intro.css:193 | index.html:82 | intro.js:87 |
| `in-cross` | intro.css:55 |  | intro.js:59 |
| `in-cross-a` | intro.css:56 |  | intro.js:59 |
| `in-cross-b` | intro.css:57 |  | intro.js:59 |
| `in-foot` | intro.css:102 intro.css:194 | index.html:84 |  |
| `in-go` | intro.css:158 intro.css:160 intro.css:161 intro.css:162 intro.css:173 intro.css:176 …+4 |  | intro.js:36 update.js:71 |
| `in-guest` | intro.css:158 intro.css:174 intro.css:175 intro.css:176 update.css:24 |  | intro.js:36 update.js:71 update.js:78 |
| `in-half` | intro.css:87 intro.css:191 intro.css:218 |  | intro.js:19 |
| `in-head` | intro.css:143 intro.css:144 intro.css:145 intro.css:208 |  | intro.js:36 |
| `in-hud` | intro.css:30 intro.css:217 |  | intro.js:59 |
| `in-latin` | intro.css:92 |  | intro.js:19 |
| `in-latin-thin` | intro.css:93 |  | intro.js:19 |
| `in-load` | intro.css:99 intro.css:109 | index.html:81 |  |
| `in-logo` | intro.css:78 intro.css:182 intro.css:190 intro.css:197 |  | intro.js:19 |
| `in-lower` | intro.css:95 intro.css:220 |  | intro.js:19 |
| `in-note` | intro.css:103 | index.html:85 | index.html:52 intro.js:88 |
| `in-plain` | intro.css:21 intro.css:22 intro.css:186 |  | intro.js:106 |
| `in-plate` | intro.css:88 intro.css:96 intro.css:221 |  | intro.js:19 |
| `in-plate-back` | intro.css:89 |  | intro.js:19 |
| `in-plate-dark` | intro.css:91 |  | intro.js:19 |
| `in-plate-word` | intro.css:90 |  | intro.js:19 |
| `in-retry` | intro.css:105 | index.html:87 |  |
| `in-side` | intro.css:45 intro.css:189 intro.css:207 |  | intro.js:59 |
| `in-skip` | intro.css:104 | index.html:86 | index.html:53 |
| `in-tag` | intro.css:31 intro.css:43 intro.css:44 intro.css:187 |  | intro.js:59 |
| `in-tap` | intro.css:114 intro.css:115 intro.css:116 intro.css:118 intro.css:119 intro.css:120 …+2 |  | intro.js:66 |
| `in-upper` | intro.css:94 intro.css:219 |  | intro.js:19 |
| `in-view` | intro.css:19 intro.css:21 intro.css:216 | index.html:80 | intro.js:59 intro.js:87 |
| `inventory-list` | style.css:302 ui.css:289 warehouse.css:52 | index.html:375 |  |
| `is-active` | frame.css:124 frame.css:126 frame.css:245 frame.css:253 |  | app.js:177 |
| `is-blue` | parts.css:78 |  |  |
| `is-build` | parts.css:146 parts.css:147 parts.css:148 parts.css:149 |  | ui-shared.js:95 ui-shared.js:98 |
| `is-busy` | pages.css:23 parts.css:91 |  | app.js:766 |
| `is-detail` | market.css:407 market.css:444 market.css:445 market.css:446 |  | market.js:478 market.js:616 market.js:623 market.js:909 |
| `is-done` | pages.css:35 |  | ui-overview.js:91 |
| `is-eating` | pages.css:78 pages.css:79 |  | ui-inn.js:49 |
| `is-empty` | pages.css:67 pages.css:129 parts.css:144 parts.css:145 |  | ui-inn.js:45 |
| `is-even` | frame.css:149 frame.css:206 |  | ui-friends.js:68 ui-process.js:57 |
| `is-faint` | parts.css:129 |  | ui-farm.js:28 ui-friends.js:34 ui-ranch.js:15 ui-ranch.js:36 |
| `is-foil` | parts.css:89 parts.css:90 |  | app.js:766 ui-inn.js:68 ui-process.js:28 |
| `is-fresh` | frame.css:140 frame.css:141 frame.css:142 |  | app.js:207 |
| `is-gold` | parts.css:77 |  |  |
| `is-here` | sheets.css:28 |  | ui-modals.js:45 |
| `is-hot` | frame.css:106 | index.html:47 |  |
| `is-issue` | pages.css:25 parts.css:76 parts.css:141 parts.css:142 parts.css:143 |  |  |
| `is-max` | market.css:211 market.css:219 market.css:222 market.css:223 market.css:468 |  | market.js:628 market.js:792 market.js:891 |
| `is-on` | parts.css:108 parts.css:109 parts.css:178 |  | ui-farm.js:59 ui-shared.js:129 |
| `is-open` | sheets.css:6 |  | app.js:219 ui-inn.js:67 |
| `is-out` | frame.css:196 |  | app.js:50 |
| `is-pack` | parts.css:162 parts.css:163 |  | art-assets.js:32 |
| `is-pink` | parts.css:79 |  |  |
| `is-raw` | pages.css:121 pages.css:122 pages.css:123 |  | ui-process.js:43 |
| `is-ready` | pages.css:24 parts.css:74 parts.css:75 parts.css:135 parts.css:136 parts.css:137 …+1 |  |  |
| `is-short` | pages.css:97 parts.css:186 |  | ui-inn.js:81 ui-shared.js:126 ui-shared.js:127 |
| `is-wide` | frame.css:148 frame.css:206 pages.css:6 sheets.css:5 sheets.css:40 |  | ui-modals.js:13 ui-modals.js:14 ui-overview.js:117 |
| `kind-activity` | style.css:265 |  |  |
| `kind-announce` | style.css:263 |  |  |
| `kind-update` | style.css:264 |  |  |
| `lack` | draw.css:93 draw.css:94 |  | app.js:717 |
| `level-cells` | parts.css:176 parts.css:177 parts.css:178 |  | ui-shared.js:132 |
| `link-btn` | intro.css:178 market.css:417 style.css:229 style.css:237 ui.css:31 ui.css:32 …+1 | index.html:159 index.html:167 index.html:177 index.html:187 index.html:351 | intro.js:36 |
| `live` | card-viewer.css:45 draw.css:64 |  | card-viewer.js:293 draw-stage.js:16 draw-stage.js:40 |
| `locked` | style.css:841 style.css:842 style.css:845 |  | app.js:965 ui-farm.js:59 ui-shared.js:98 |
| `main` | card-viewer.css:97 |  | intro-shader.js:2 intro-shader.js:11 market.js:21 market.js:125 market.js:437 market.js:767 …+16 |
| `market-view` | market.css:4 market.css:19 market.css:26 market.css:27 market.css:358 market.css:376 …+10 | index.html:232 |  |
| `me` | market.css:348 |  | app.js:143 app.js:1026 app.js:1136 app.js:1149 app.js:1211 app.js:1252 …+3 |
| `me-card` | ui.css:259 ui.css:260 ui.css:263 ui.css:265 ui.css:266 | index.html:400 |  |
| `me-delete` | ui.css:284 ui.css:285 | index.html:428 |  |
| `me-exit` | ui.css:280 | index.html:426 |  |
| `me-face` | ui.css:345 ui.css:346 ui.css:347 ui.css:348 ui.css:349 | index.html:401 |  |
| `me-id` |  | index.html:403 |  |
| `me-list` | ui.css:271 | index.html:411 index.html:418 |  |
| `me-logout` | ui.css:281 ui.css:282 ui.css:283 | index.html:427 |  |
| `me-row` | ui.css:272 ui.css:273 ui.css:274 ui.css:275 ui.css:276 ui.css:277 …+2 | index.html:412 index.html:413 index.html:414 index.html:415 index.html:416 index.html:419 …+1 |  |
| `me-stats` | ui.css:9 ui.css:268 ui.css:269 ui.css:270 | index.html:409 |  |
| `me-value` | ui.css:277 | index.html:412 index.html:413 index.html:415 index.html:424 | update.js:49 |
| `me-view` | ui.css:258 | index.html:399 |  |
| `merchant` | sheets.css:23 sheets.css:24 sheets.css:25 sheets.css:26 sheets.css:27 sheets.css:28 |  | engine-state.js:769 engine-state.js:770 ui-modals.js:37 ui-modals.js:45 |
| `mix` | draw.css:37 |  | app.js:629 intro-shader.js:11 pass-effects.js:3 pass-effects.js:21 pass-glow.js:6 pass-glow.js:72 …+8 |
| `mk-account` | market.css:284 market.css:285 market.css:286 market.css:433 market.css:434 | index.html:354 |  |
| `mk-back` | market.css:121 market.css:123 market.css:219 market.css:448 | index.html:256 |  |
| `mk-bg-down` | market.css:276 |  |  |
| `mk-bg-up` | market.css:275 | index.html:313 index.html:338 |  |
| `mk-board` | market.css:53 market.css:407 | index.html:234 |  |
| `mk-board-bar` | market.css:77 market.css:420 | index.html:236 |  |
| `mk-box` | market.css:234 | index.html:301 index.html:311 |  |
| `mk-breadth` | market.css:72 market.css:73 market.css:74 market.css:75 |  | market.js:166 |
| `mk-brief` | market.css:54 market.css:70 market.css:418 market.css:419 | index.html:235 |  |
| `mk-brief-change` | market.css:71 |  | market.js:166 |
| `mk-brief-foot` | market.css:76 |  | market.js:166 |
| `mk-cells` | market.css:309 market.css:310 market.css:311 market.css:435 market.css:436 market.css:437 …+1 |  | market.js:384 |
| `mk-chart` | market.css:179 market.css:180 market.css:223 market.css:465 | index.html:272 |  |
| `mk-chips` | market.css:37 market.css:38 market.css:49 market.css:50 market.css:287 market.css:421 | index.html:237 index.html:355 |  |
| `mk-code` | market.css:120 | index.html:258 |  |
| `mk-cols` | market.css:78 market.css:79 market.css:80 market.css:81 market.css:82 market.css:83 …+5 | index.html:244 |  |
| `mk-crowd` | market.css:204 market.css:205 market.css:206 | index.html:276 |  |
| `mk-crowd-bar` | market.css:207 market.css:208 market.css:209 market.css:473 | index.html:276 |  |
| `mk-danger` | market.css:31 |  | market.js:403 market.js:426 market.js:428 |
| `mk-down` | market.css:29 ui.css:203 |  | market-chart.js:132 |
| `mk-empty` | market.css:33 |  | market.js:191 market.js:318 market.js:418 market.js:425 market.js:438 market.js:457 …+1 |
| `mk-estimate` | market.css:266 market.css:267 market.css:268 market.css:269 market.css:270 market.css:271 …+1 | index.html:312 index.html:337 |  |
| `mk-feed` | market.css:298 market.css:316 market.css:330 market.css:331 market.css:332 |  | market.js:439 |
| `mk-feed-tag` | market.css:332 market.css:334 |  | market.js:439 |
| `mk-flash` | market.css:352 market.css:353 market.css:472 | index.html:359 |  |
| `mk-flat` | market.css:30 |  | market.js:428 |
| `mk-form` | market.css:234 market.css:240 market.css:398 | index.html:296 index.html:315 |  |
| `mk-frames` | market.css:154 market.css:156 market.css:168 market.css:170 market.css:171 market.css:458 …+1 | index.html:267 |  |
| `mk-hot` | market.css:32 market.css:152 |  | market.js:166 market.js:171 market.js:260 |
| `mk-indicators` | market.css:154 market.css:156 market.css:168 market.css:172 market.css:173 market.css:174 …+7 | index.html:268 |  |
| `mk-input` | market.css:237 market.css:238 market.css:239 market.css:251 market.css:252 | index.html:303 index.html:321 |  |
| `mk-kind-earnings` | market.css:335 |  |  |
| `mk-kind-liq` | market.css:335 |  |  |
| `mk-kind-macro` | market.css:338 |  |  |
| `mk-kind-review` | market.css:338 |  |  |
| `mk-kind-rumor` | market.css:335 |  |  |
| `mk-kind-split` | market.css:338 |  |  |
| `mk-label` | market.css:236 | index.html:302 index.html:320 index.html:328 | market.js:315 |
| `mk-last` | market.css:130 market.css:452 | index.html:262 |  |
| `mk-legend` | market.css:181 market.css:182 | index.html:271 |  |
| `mk-link` | market.css:301 market.css:302 |  | market.js:383 |
| `mk-list` | market.css:288 market.css:432 | index.html:356 |  |
| `mk-main` | market.css:117 market.css:211 market.css:219 market.css:222 market.css:223 market.css:407 …+2 | index.html:254 | market.js:66 |
| `mk-max` | market.css:176 market.css:177 market.css:464 |  | market.js:748 |
| `mk-mine` | market.css:210 market.css:219 market.css:466 market.css:467 | index.html:277 |  |
| `mk-modes` | market.css:231 market.css:232 market.css:233 | index.html:292 |  |
| `mk-more` | market.css:262 market.css:263 | index.html:330 |  |
| `mk-note` | market.css:34 |  | market.js:426 market.js:437 market.js:460 |
| `mk-only-phone` | market.css:226 market.css:406 | index.html:346 |  |
| `mk-pair` | market.css:264 market.css:265 | index.html:332 |  |
| `mk-panel` | market.css:279 market.css:287 market.css:407 | index.html:343 |  |
| `mk-panel-body` | market.css:407 | index.html:353 |  |
| `mk-price` | market.css:131 market.css:453 | index.html:262 | market.js:236 |
| `mk-quote` | market.css:129 market.css:451 | index.html:261 |  |
| `mk-rank` | market.css:342 market.css:343 market.css:344 market.css:345 market.css:346 market.css:347 …+1 |  | market.js:458 |
| `mk-ranks` | market.css:341 market.css:441 |  | market.js:460 |
| `mk-readout` | market.css:203 | index.html:274 |  |
| `mk-row` | market.css:289 market.css:298 |  | market.js:390 market.js:401 market.js:413 market.js:426 market.js:447 |
| `mk-row-actions` | market.css:312 market.css:439 market.css:440 |  | market.js:390 market.js:401 |
| `mk-row-detail` | market.css:315 |  | market.js:426 market.js:447 |
| `mk-row-main` | market.css:300 |  | market.js:390 market.js:401 market.js:413 market.js:426 market.js:447 |
| `mk-row-net` | market.css:306 market.css:307 market.css:308 market.css:314 |  | market.js:385 market.js:401 market.js:402 market.js:413 market.js:426 market.js:447 |
| `mk-row-slim` | market.css:313 market.css:314 |  | market.js:426 market.js:447 |
| `mk-rules` | market.css:351 |  | market.js:731 |
| `mk-seg` | market.css:253 market.css:254 market.css:255 market.css:256 market.css:257 market.css:397 | index.html:297 index.html:304 index.html:316 index.html:322 index.html:329 | market.js:315 |
| `mk-sheet-backdrop` | market.css:226 market.css:375 market.css:376 | index.html:284 |  |
| `mk-sheet-head` | market.css:226 market.css:395 market.css:396 | index.html:288 |  |
| `mk-side` | market.css:303 |  | market.js:381 market.js:382 |
| `mk-side-long` | market.css:304 |  |  |
| `mk-side-short` | market.css:305 |  |  |
| `mk-sides` | market.css:258 market.css:259 market.css:260 market.css:261 | index.html:297 index.html:316 |  |
| `mk-spark` | market.css:110 market.css:111 market.css:112 |  | market.js:185 |
| `mk-stage` | market.css:178 market.css:222 | index.html:270 |  |
| `mk-star` | market.css:121 market.css:124 market.css:125 market.css:126 market.css:127 market.css:128 | index.html:259 |  |
| `mk-stats` | market.css:132 market.css:133 market.css:134 market.css:454 market.css:455 market.css:456 | index.html:263 |  |
| `mk-submit` | market.css:272 market.css:273 market.css:274 | index.html:313 index.html:338 | market.js:312 market.js:362 |
| `mk-symbol` | market.css:88 market.css:103 market.css:104 market.css:105 market.css:106 market.css:107 …+6 |  | market.js:185 market.js:192 |
| `mk-symbol-change` | market.css:114 market.css:428 market.css:429 market.css:430 market.css:431 |  | market.js:185 |
| `mk-symbol-name` | market.css:108 market.css:109 |  | market.js:185 |
| `mk-symbol-price` | market.css:113 |  | market.js:185 |
| `mk-symbols` | market.css:87 | index.html:250 |  |
| `mk-tabs` | market.css:280 market.css:281 market.css:282 market.css:283 market.css:415 market.css:416 …+1 | index.html:344 |  |
| `mk-ticker` | market.css:135 market.css:149 market.css:150 market.css:151 market.css:152 market.css:219 | index.html:265 |  |
| `mk-ticket` | market.css:230 market.css:377 market.css:394 market.css:405 market.css:473 | index.html:287 |  |
| `mk-tip` | market.css:183 market.css:196 market.css:197 market.css:198 market.css:199 market.css:200 …+2 | index.html:273 |  |
| `mk-title` | market.css:118 market.css:119 market.css:449 market.css:450 | index.html:255 |  |
| `mk-tools` | market.css:153 market.css:457 | index.html:266 |  |
| `mk-trade-bar` | market.css:226 market.css:363 market.css:374 market.css:407 market.css:446 market.css:447 | index.html:280 |  |
| `mk-up` | market.css:28 ui.css:202 |  | market-chart.js:132 |
| `mk-wait` | market.css:308 |  | market.js:402 market.js:413 |
| `mk-zoom` | market.css:175 market.css:462 |  | market.js:749 |
| `modal` | style.css:412 style.css:671 ui.css:338 update.css:4 update.css:5 update.css:6 | index.html:434 |  |
| `modal-actions` | style.css:435 style.css:681 style.css:866 warehouse.css:111 warehouse.css:112 |  | app.js:996 app.js:1045 app.js:1265 app.js:1390 app.js:1561 app.js:1639 …+5 |
| `modal-card` | style.css:400 style.css:422 style.css:672 ui.css:331 update.css:3 | index.html:435 |  |
| `modal-head` | style.css:433 style.css:434 style.css:678 style.css:679 ui.css:6 update.css:4 …+1 | index.html:436 |  |
| `modal-note` | style.css:436 style.css:680 ui.css:333 ui.css:363 |  | app.js:996 app.js:1265 app.js:1390 app.js:1561 app.js:1639 app.js:1657 …+4 |
| `muted` | style.css:212 | index.html:161 index.html:224 index.html:370 index.html:388 | app.js:1007 home.js:103 home.js:113 market-chart.js:132 |
| `notice-date` | style.css:267 style.css:298 ui.css:236 |  | app.js:1050 app.js:1111 |
| `notice-list` | style.css:238 | index.html:179 |  |
| `notice-panel` | ui.css:139 | index.html:172 |  |
| `notice-row` | style.css:239 style.css:253 style.css:254 style.css:400 ui.css:234 |  | app.js:1111 |
| `notice-tag` | style.css:255 style.css:263 style.css:264 style.css:265 |  | app.js:1050 app.js:1111 |
| `notice-title` | style.css:266 ui.css:235 |  | app.js:1111 |
| `odds-note` | style.css:459 ui.css:335 |  | app.js:1639 |
| `odds-table` | style.css:455 style.css:456 style.css:457 style.css:458 |  | app.js:1639 |
| `on` | market.css:353 market.css:472 reveal.css:62 reveal.css:73 |  | foley.js:8 foley.js:122 foley.js:225 market.js:526 market.js:528 reveal.js:181 …+3 |
| `one` | reveal.css:129 |  | reveal.js:302 |
| `open` | style.css:148 |  | app.js:542 app.js:976 market.js:20 market.js:125 market.js:237 market.js:267 …+2 |
| `opened` | reveal.css:141 reveal.css:142 reveal.css:143 reveal.css:145 reveal.css:152 reveal.css:153 …+2 |  | reveal.js:342 reveal.js:343 |
| `panel` | draw.css:97 draw.css:139 parts.css:56 parts.css:199 market.css:26 market.css:53 …+14 | index.html:144 index.html:156 index.html:164 index.html:172 index.html:182 index.html:220 …+9 | ui-farm.js:72 ui-friends.js:68 ui-inn.js:67 ui-inn.js:75 ui-inn.js:95 ui-process.js:57 …+4 |
| `panel-actions` | parts.css:60 |  | ui-shared.js:64 ui-shared.js:65 |
| `panel-head` | draw.css:98 draw.css:140 parts.css:57 parts.css:58 parts.css:200 parts.css:201 …+5 | index.html:157 index.html:165 index.html:173 index.html:183 index.html:221 index.html:367 …+1 | ui-shared.js:64 |
| `panel-meta` | parts.css:59 |  | ui-shared.js:64 ui-shared.js:65 |
| `panel-text` | parts.css:61 |  | ui-friends.js:75 |
| `pass-tile` | style.css:322 style.css:323 style.css:324 style.css:325 style.css:326 style.css:327 …+18 |  | app.js:732 app.js:1867 app.js:1872 warehouse.js:200 warehouse.js:204 |
| `pf-face` | ui.css:351 ui.css:352 ui.css:353 ui.css:354 |  | profile-edit.js:88 profile-edit.js:104 |
| `pf-file` | ui.css:360 |  | profile-edit.js:88 profile-edit.js:114 profile-edit.js:121 |
| `pf-form` | ui.css:350 ui.css:363 ui.css:364 |  | profile-edit.js:88 |
| `pf-name` | ui.css:361 ui.css:362 |  | profile-edit.js:88 |
| `pf-pick` | ui.css:357 ui.css:358 ui.css:359 |  | profile-edit.js:88 |
| `pf-zoom` | ui.css:355 ui.css:356 |  | profile-edit.js:88 profile-edit.js:105 profile-edit.js:130 profile-edit.js:140 |
| `pick` | parts.css:103 parts.css:104 parts.css:105 parts.css:106 parts.css:107 parts.css:108 …+3 |  | app.js:833 app.js:1886 ui-farm.js:59 ui-ranch.js:51 |
| `pick-art` | parts.css:111 parts.css:204 |  | ui-farm.js:59 ui-farm.js:60 ui-ranch.js:63 ui-ranch.js:66 |
| `pick-row` | parts.css:101 parts.css:102 parts.css:202 |  | ui-farm.js:71 ui-ranch.js:78 |
| `player-line` | style.css:353 ui.css:262 | index.html:405 |  |
| `poster` | parts.css:12 parts.css:45 parts.css:46 parts.css:189 parts.css:191 parts.css:192 |  | ui-friends.js:68 ui-overview.js:117 ui-shared.js:53 |
| `poster-cast` | parts.css:26 parts.css:29 parts.css:30 parts.css:193 |  | ui-shared.js:53 |
| `poster-copy` | parts.css:43 parts.css:190 |  | ui-shared.js:53 |
| `poster-duty` | parts.css:31 parts.css:195 |  | ui-shared.js:53 |
| `poster-foot` | parts.css:47 parts.css:48 parts.css:49 parts.css:50 parts.css:51 parts.css:196 …+2 |  | ui-shared.js:53 |
| `poster-print` | parts.css:26 parts.css:28 parts.css:193 parts.css:194 |  | ui-shared.js:53 |
| `poster-tag` | parts.css:44 |  | ui-shared.js:53 |
| `poster-xp` | parts.css:52 |  | ui-shared.js:59 |
| `price` | pages.css:75 parts.css:83 parts.css:84 parts.css:85 parts.css:107 parts.css:168 |  | ui-farm.js:30 ui-farm.js:39 ui-farm.js:59 ui-inn.js:26 ui-inn.js:49 ui-inn.js:81 …+15 |
| `primary` | frame.css:177 frame.css:180 style.css:65 style.css:71 style.css:731 warehouse.css:112 | index.html:282 index.html:408 index.html:457 | app.js:819 app.js:833 app.js:1007 app.js:1095 app.js:1265 app.js:1561 …+28 |
| `prism` | reveal.css:25 reveal.css:48 reveal.css:96 ui.css:232 ui.css:299 ui.css:307 …+3 |  | card-viewer.js:158 pass-glow.js:6 pass-traits.js:15 pass-traits.js:19 |
| `r-common` | reveal.css:75 reveal.css:76 |  |  |
| `r-epic` | reveal.css:78 reveal.css:142 ui.css:312 ui.css:319 |  |  |
| `r-legendary` | reveal.css:79 reveal.css:81 reveal.css:91 reveal.css:143 reveal.css:164 ui.css:312 …+2 |  |  |
| `r-rare` | reveal.css:77 reveal.css:141 |  |  |
| `r-ultimate` | reveal.css:24 reveal.css:80 reveal.css:81 reveal.css:91 reveal.css:94 reveal.css:143 …+7 |  | warehouse.js:14 |
| `recover-form` | style.css:865 style.css:866 |  | app.js:1265 |
| `rest` | reveal.css:74 reveal.css:75 |  | reveal.js:132 |
| `result-grid` | style.css:302 ui.css:289 | index.html:228 |  |
| `row` | pages.css:121 pages.css:122 pages.css:123 parts.css:155 parts.css:156 parts.css:157 …+1 |  | ui-friends.js:27 ui-friends.js:67 ui-friends.js:82 ui-modals.js:28 ui-modals.js:40 ui-process.js:32 …+5 |
| `row-actions` | pages.css:122 parts.css:167 parts.css:169 |  | ui-friends.js:27 ui-modals.js:28 ui-modals.js:40 ui-process.js:43 |
| `row-art` | parts.css:160 parts.css:161 |  | ui-modals.js:28 ui-modals.js:40 ui-process.js:32 ui-process.js:43 |
| `row-copy` | parts.css:164 parts.css:165 parts.css:166 parts.css:167 parts.css:168 |  | ui-friends.js:27 ui-friends.js:82 ui-modals.js:28 ui-modals.js:40 ui-process.js:32 ui-process.js:43 |
| `row-no` | parts.css:159 |  | ui-process.js:32 |
| `row-time` | parts.css:170 |  | ui-friends.js:82 ui-process.js:32 |
| `rows` | parts.css:155 parts.css:157 parts.css:158 sheets.css:26 |  | app.js:1561 app.js:1639 ui-friends.js:67 ui-friends.js:88 ui-modals.js:45 ui-modals.js:56 …+9 |
| `rule-group` | style.css:438 style.css:682 |  | app.js:1007 app.js:1561 |
| `rule-group-title` | style.css:439 style.css:683 ui.css:335 |  | app.js:1561 |
| `rule-hint` | style.css:453 style.css:687 ui.css:335 |  | app.js:1561 |
| `rule-label` | style.css:441 style.css:685 |  | app.js:1556 app.js:1561 |
| `rule-row` | style.css:440 style.css:442 style.css:452 style.css:684 style.css:686 ui.css:333 |  | app.js:1007 app.js:1556 app.js:1561 warehouse.js:133 warehouse.js:136 |
| `running-line` | pages.css:52 pages.css:53 |  | ui-process.js:25 |
| `rv` | reveal.css:4 reveal.css:18 reveal.css:19 reveal.css:20 reveal.css:21 reveal.css:22 …+6 |  | app.js:2069 app.js:2145 reveal.js:30 |
| `rv-aura` | reveal.css:72 reveal.css:73 reveal.css:74 reveal.css:75 reveal.css:76 reveal.css:77 …+8 |  | reveal.js:103 reveal.js:109 reveal.js:132 reveal.js:181 reveal.js:215 |
| `rv-bar` | reveal.css:26 reveal.css:29 reveal.css:30 reveal.css:31 reveal.css:32 reveal.css:178 |  | reveal.js:35 reveal.js:57 |
| `rv-foot` | reveal.css:26 reveal.css:43 reveal.css:179 |  | reveal.js:35 |
| `rv-hint` | reveal.css:100 reveal.css:101 reveal.css:102 reveal.css:103 |  | reveal.js:103 reveal.js:110 |
| `rv-next` | reveal.css:52 reveal.css:54 reveal.css:180 |  | reveal.js:35 reveal.js:52 |
| `rv-skip` | reveal.css:34 |  | app.js:2072 reveal.js:35 reveal.js:51 |
| `rv-sound` | reveal.css:34 reveal.css:36 |  | reveal.js:35 reveal.js:64 |
| `rv-spot` | reveal.css:158 reveal.css:159 reveal.css:160 |  | reveal.js:302 reveal.js:311 |
| `rv-stage` | reveal.css:42 |  | reveal.js:35 reveal.js:49 |
| `rv-tally` | reveal.css:26 reveal.css:37 reveal.css:38 reveal.css:39 reveal.css:40 reveal.css:41 |  | reveal.js:35 reveal.js:55 |
| `rv-tip` | reveal.css:32 reveal.css:44 reveal.css:45 reveal.css:46 reveal.css:48 reveal.css:50 |  | reveal.js:35 reveal.js:61 |
| `rv-track` | reveal.css:58 reveal.css:59 reveal.css:60 reveal.css:61 reveal.css:62 reveal.css:63 …+3 |  | reveal.js:35 reveal.js:50 |
| `rv-view` | reveal.css:69 reveal.css:70 reveal.css:71 |  | reveal.js:103 reveal.js:108 |
| `rv-wall` | reveal.css:107 reveal.css:128 reveal.css:129 reveal.css:131 reveal.css:132 |  | reveal.js:302 reveal.js:310 |
| `s-1` | reveal.css:18 ui.css:225 ui.css:292 ui.css:300 |  |  |
| `s-2` | reveal.css:19 ui.css:226 ui.css:293 ui.css:301 |  |  |
| `s-3` | reveal.css:20 ui.css:227 ui.css:294 ui.css:302 |  |  |
| `s-4` | reveal.css:21 ui.css:228 ui.css:295 ui.css:303 |  |  |
| `s-5` | reveal.css:22 ui.css:229 ui.css:296 ui.css:304 |  |  |
| `s-6` | reveal.css:23 ui.css:230 ui.css:297 ui.css:305 |  |  |
| `scrim` | sheets.css:3 sheets.css:6 sheets.css:39 |  | ui-modals.js:13 |
| `secondary` | showcase.css:36 |  | showcase.js:68 |
| `select-label` | style.css:38 style.css:335 style.css:336 style.css:492 style.css:493 | index.html:390 |  |
| `serve` | pages.css:82 pages.css:83 pages.css:84 pages.css:85 pages.css:86 pages.css:87 …+1 |  | ui-inn.js:26 |
| `serve-art` | pages.css:88 |  | ui-inn.js:26 ui-inn.js:27 |
| `serves` | pages.css:80 pages.css:81 pages.css:127 |  | ui-inn.js:38 |
| `sheet` | sheets.css:4 sheets.css:5 sheets.css:6 sheets.css:40 |  | ui-modals.js:13 pass-effects.js:21 pass-letters.js:29 |
| `sheet-body` | sheets.css:16 sheets.css:43 |  | ui-modals.js:13 |
| `sheet-close` | sheets.css:14 sheets.css:15 sheets.css:42 |  | ui-modals.js:13 |
| `sheet-head` | sheets.css:10 sheets.css:11 sheets.css:12 sheets.css:13 sheets.css:41 |  | ui-modals.js:13 |
| `sheet-note` | sheets.css:17 |  | ui-modals.js:56 ui-modals.js:77 |
| `sheet-open` | market.css:376 market.css:394 |  | market.js:367 market.js:890 |
| `shift` | pages.css:57 pages.css:58 pages.css:59 pages.css:60 pages.css:124 parts.css:58 …+1 |  | ui-inn.js:67 ui-inn.js:75 |
| `shift-count` | pages.css:61 pages.css:62 |  | ui-inn.js:67 |
| `show` | reveal.css:159 reveal.css:160 |  | ui-modals.js:56 pass-effects.js:21 reveal.js:321 reveal.js:333 reveal.js:336 reveal.js:396 |
| `showcase-action` | style.css:718 style.css:730 style.css:731 |  | app.js:819 app.js:833 app.js:842 |
| `showcase-actions` | showcase.css:34 style.css:717 |  | app.js:819 app.js:833 showcase.js:68 |
| `showcase-art` | showcase.css:24 showcase.css:25 showcase.css:26 |  | showcase.js:68 showcase.js:81 |
| `showcase-auto-btn` | style.css:748 |  | app.js:878 |
| `showcase-brand` | showcase.css:13 showcase.css:14 | showcase.html:15 |  |
| `showcase-button` | showcase.css:35 showcase.css:36 |  | showcase.js:68 |
| `showcase-card` | showcase.css:21 showcase.css:22 showcase.css:30 style.css:732 style.css:743 style.css:744 |  | app.js:833 showcase.js:68 |
| `showcase-content` | showcase.css:17 | showcase.html:19 |  |
| `showcase-copy` | style.css:710 style.css:713 |  | app.js:819 app.js:833 |
| `showcase-details` | showcase.css:31 showcase.css:32 showcase.css:33 |  | showcase.js:68 |
| `showcase-empty` | style.css:745 style.css:848 |  | app.js:819 |
| `showcase-error` | showcase.css:18 showcase.css:20 |  | showcase.js:19 |
| `showcase-kicker` | showcase.css:27 style.css:711 |  | app.js:819 app.js:833 showcase.js:68 |
| `showcase-label` | showcase.css:16 | showcase.html:17 |  |
| `showcase-loading` | showcase.css:18 | showcase.html:20 |  |
| `showcase-mark` | showcase.css:15 | showcase.html:16 |  |
| `showcase-meta` | style.css:714 style.css:715 style.css:716 ui.css:309 |  | app.js:833 |
| `showcase-option` | style.css:760 style.css:774 style.css:781 |  | app.js:854 |
| `showcase-option-art` | style.css:775 style.css:776 style.css:854 |  | app.js:854 |
| `showcase-option-info` | style.css:777 style.css:778 style.css:779 |  | app.js:854 |
| `showcase-option-mark` | style.css:780 style.css:781 |  | app.js:854 |
| `showcase-owner` | style.css:711 |  | app.js:833 |
| `showcase-panel` | style.css:697 style.css:708 style.css:847 ui.css:309 |  | app.js:819 app.js:833 |
| `showcase-picker-head` | style.css:746 style.css:747 |  | app.js:878 |
| `showcase-picker-list` | style.css:759 style.css:851 |  | app.js:878 |
| `showcase-shell` | showcase.css:12 | showcase.html:14 |  |
| `side` | frame.css:150 frame.css:224 |  | ui-farm.js:72 ui-inn.js:95 ui-ranch.js:79 market.js:268 market.js:269 market.js:270 …+8 |
| `small` | frame.css:175 style.css:74 |  | app.js:854 app.js:1007 app.js:1390 card-viewer.js:140 card-viewer.js:165 card-viewer.js:183 …+58 |
| `spot-card` | reveal.css:46 reveal.css:48 reveal.css:50 reveal.css:94 reveal.css:96 reveal.css:161 …+3 |  | reveal.js:330 |
| `spot-face` | reveal.css:162 reveal.css:163 |  | reveal.js:330 |
| `stack` | frame.css:150 frame.css:224 |  | ui-friends.js:68 ui-process.js:57 warehouse.js:57 warehouse.js:165 |
| `stacked` | warehouse.css:71 warehouse.css:72 |  | app.js:732 |
| `success` | style.css:478 |  | app.js:578 app.js:1023 app.js:1313 app.js:1354 app.js:1419 app.js:1443 …+9 |
| `tab-bar` | frame.css:111 frame.css:202 frame.css:232 intro.css:225 ui.css:38 ui.css:61 …+2 | index.html:58 index.html:124 | app.js:2111 app.js:174 |
| `tab-glide` | frame.css:127 frame.css:134 frame.css:246 frame.css:254 ui.css:57 ui.css:58 …+4 | index.html:59 | motion.js:33 |
| `tab-link` | frame.css:121 frame.css:122 frame.css:123 frame.css:124 frame.css:125 frame.css:126 …+21 | index.html:60 index.html:61 index.html:62 index.html:63 index.html:64 index.html:65 …+5 | app.js:79 app.js:175 |
| `tab-quotes` | market.css:407 |  | market.js:479 |
| `tag` | parts.css:63 parts.css:74 parts.css:75 parts.css:76 parts.css:77 parts.css:78 …+2 |  | ui-inn.js:49 ui-inn.js:54 ui-inn.js:81 ui-shared.js:53 ui-shared.js:72 ui-shared.js:80 …+1 |
| `tag-new` | style.css:311 ui.css:28 warehouse.css:54 warehouse.css:56 |  | app.js:732 app.js:733 |
| `tags` | parts.css:80 parts.css:81 |  | ui-modals.js:28 ui-process.js:25 ui-process.js:32 ui-process.js:43 |
| `task` | pages.css:28 pages.css:29 pages.css:35 |  | ui-overview.js:90 ui-overview.js:91 |
| `task-bonus` | pages.css:37 pages.css:38 pages.css:39 |  | ui-overview.js:101 |
| `task-copy` | pages.css:30 pages.css:31 pages.css:32 |  | ui-overview.js:91 |
| `task-got` | pages.css:36 |  | ui-overview.js:89 |
| `task-list` | pages.css:27 |  | ui-overview.js:101 |
| `task-side` | pages.css:33 pages.css:34 |  | ui-overview.js:91 |
| `theme-dark` | intro.css:18 intro.css:74 intro.css:124 intro.css:161 market.css:19 style.css:504 …+10 |  | app.js:492 |
| `theme-light` | intro.css:74 |  | app.js:493 |
| `theme-switch` | style.css:354 style.css:376 style.css:377 ui.css:29 | index.html:420 |  |
| `theme-switch-thumb` | style.css:365 style.css:377 ui.css:29 | index.html:421 |  |
| `theme-wash` | style.css:378 style.css:386 | index.html:464 |  |
| `tile-count` | warehouse.css:57 |  | app.js:732 app.js:733 |
| `tile-finish` | style.css:330 warehouse.css:54 warehouse.css:56 |  | app.js:733 |
| `tile-serial` | style.css:329 |  | app.js:732 |
| `tile-sold` | style.css:331 |  | app.js:732 app.js:733 |
| `toast` | frame.css:185 frame.css:196 style.css:461 style.css:477 style.css:478 ui.css:90 …+1 | index.html:462 | app.js:282 app.js:45 |
| `toast-root` | frame.css:184 frame.css:247 | index.html:69 |  |
| `top-badge` | frame.css:93 frame.css:105 frame.css:106 | index.html:44 index.html:47 |  |
| `top-btn` | frame.css:81 frame.css:91 frame.css:92 frame.css:219 frame.css:220 | index.html:43 index.html:46 index.html:49 index.html:50 |  |
| `topbar` | frame.css:40 frame.css:209 intro.css:224 style.css:85 style.css:400 style.css:481 …+7 | index.html:35 index.html:93 |  |
| `topbar-left` | style.css:97 style.css:482 style.css:649 style.css:661 | index.html:94 |  |
| `topbar-right` | frame.css:60 frame.css:215 style.css:97 style.css:104 style.css:482 style.css:506 …+2 | index.html:41 index.html:104 |  |
| `unit` | parts.css:117 parts.css:118 parts.css:119 parts.css:135 parts.css:136 parts.css:137 …+12 |  | ui-overview.js:73 ui-shared.js:80 ui-shared.js:95 ui-shared.js:98 |
| `unit-art` | parts.css:126 parts.css:127 parts.css:128 parts.css:129 parts.css:137 parts.css:210 |  | ui-farm.js:28 ui-farm.js:43 ui-friends.js:34 ui-friends.js:42 ui-ranch.js:15 ui-ranch.js:25 …+2 |
| `unit-building` | parts.css:150 parts.css:151 |  | ui-shared.js:94 |
| `unit-clear` | parts.css:123 parts.css:124 parts.css:125 |  | ui-shared.js:80 ui-shared.js:82 |
| `unit-copy` | parts.css:130 parts.css:131 parts.css:132 parts.css:133 |  | ui-shared.js:80 |
| `unit-no` | pages.css:66 parts.css:122 |  | ui-inn.js:44 ui-shared.js:80 |
| `unit-scene` | parts.css:118 parts.css:120 parts.css:121 parts.css:136 parts.css:142 parts.css:145 …+2 |  | ui-shared.js:80 |
| `unit-wait` | parts.css:134 |  | ui-friends.js:36 ui-friends.js:37 ui-friends.js:38 ui-friends.js:39 |
| `units` | parts.css:115 parts.css:116 parts.css:205 parts.css:206 |  | ui-farm.js:73 ui-friends.js:55 ui-ranch.js:80 |
| `up` | update.css:2 update.css:3 update.css:4 update.css:5 update.css:6 |  | ui-shared.js:121 ui-shared.js:129 ui-shared.js:131 home.js:12 market-chart.js:15 market.js:166 …+3 |
| `up-actions` | update.css:23 update.css:24 update.css:25 |  | update.js:71 |
| `up-actor` | update.css:11 update.css:40 |  | update.js:71 |
| `up-body` | update.css:17 update.css:18 |  | update.js:71 |
| `up-fine` | update.css:22 |  | update.js:94 update.js:100 update.js:119 |
| `up-hero` | update.css:8 update.css:9 update.css:10 update.css:34 update.css:40 |  | update.js:71 |
| `up-kicker` | update.css:13 |  | update.js:71 |
| `up-notes` | update.css:19 update.css:20 update.css:21 update.css:37 |  | update.js:100 |
| `up-text` | update.css:12 update.css:35 |  | update.js:71 |
| `up-version` | update.css:14 update.css:15 update.css:36 |  | update.js:71 |
| `upgrade-need` | parts.css:184 parts.css:185 parts.css:186 |  | ui-shared.js:120 ui-shared.js:121 ui-shared.js:126 |
| `view` | intro.css:226 style.css:195 ui.css:122 | index.html:133 index.html:193 index.html:232 index.html:362 index.html:380 index.html:399 | app.js:833 app.js:1885 ui-shared.js:50 intro-shader.js:11 market-chart.js:174 pass-shader.js:19 |
| `view-draw` | draw.css:4 draw.css:131 draw.css:153 |  | app.js:1180 app.js:1216 |
| `warn` | frame.css:178 frame.css:180 |  | ui-farm.js:38 ui-overview.js:21 ui-overview.js:38 ui-overview.js:63 ui-ranch.js:21 |
| `wh-bar` | warehouse.css:2 | index.html:374 |  |
| `wh-chip` | warehouse.css:5 warehouse.css:21 warehouse.css:22 warehouse.css:23 warehouse.css:24 warehouse.css:25 |  | warehouse.js:54 |
| `wh-chips` | warehouse.css:3 warehouse.css:4 |  | warehouse.js:57 |
| `wh-copies` | warehouse.css:102 |  | warehouse.js:165 |
| `wh-copy` | warehouse.css:83 warehouse.css:98 warehouse.css:100 warehouse.css:103 warehouse.css:104 warehouse.css:105 …+2 |  | warehouse.js:158 |
| `wh-open` | warehouse.css:45 warehouse.css:46 warehouse.css:47 | index.html:372 |  |
| `wh-pick` | warehouse.css:28 warehouse.css:41 |  | warehouse.js:56 warehouse.js:57 |
| `wh-row` | warehouse.css:83 warehouse.css:97 warehouse.css:98 warehouse.css:100 |  | warehouse.js:135 |
| `wh-rows` | warehouse.css:82 |  | warehouse.js:133 warehouse.js:165 |
| `wh-stack` | warehouse.css:42 warehouse.css:43 |  | warehouse.js:57 |
| `wh-tidy` | warehouse.css:111 warehouse.css:112 |  | warehouse.js:127 warehouse.js:165 |
| `wh-tools` | warehouse.css:27 warehouse.css:110 |  | warehouse.js:57 |
| `wide` | frame.css:176 market.css:438 style.css:75 |  | ui-farm.js:30 ui-farm.js:37 ui-farm.js:38 ui-farm.js:39 ui-friends.js:40 ui-modals.js:13 …+12 |
| `word` | update.css:15 |  | pass-letters.js:29 update.js:71 update.js:74 |
| `working` | update.css:27 update.css:28 update.css:40 |  | update.js:105 update.js:146 |
| `workspace` | frame.css:138 frame.css:139 frame.css:140 frame.css:141 frame.css:142 frame.css:222 …+1 | index.html:56 | app.js:32 |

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
| `--accent` | theme.css:51 @`:root, body.theme-dark, [data…`<br>theme.css:81 @`body` | 70 |
| `--accent-ink` | theme.css:52 @`:root, body.theme-dark, [data…`<br>theme.css:82 @`body` | 13 |
| `--actor` | **未定义** | 2 |
| `--art` | **未定义** | 1 |
| `--at` | **未定义** | 1 |
| `--back` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--backdrop` | theme.css:60 @`:root, body.theme-dark, [data…`<br>theme.css:90 @`body` | 4 |
| `--badge` | **未定义** | 1 |
| `--bg` | gallery.css:2 @`:root`<br>theme.css:43 @`:root, body.theme-dark, [data…`<br>theme.css:73 @`body` | 6 |
| `--blue` | viewer.css:15 @`:root`<br>viewer.css:15 @`:root` | 0 |
| `--btn-bg` | theme.css:55 @`:root, body.theme-dark, [data…`<br>theme.css:85 @`body` | 7 |
| `--btn-border` | theme.css:57 @`:root, body.theme-dark, [data…`<br>theme.css:87 @`body` | 16 |
| `--btn-hover` | theme.css:56 @`:root, body.theme-dark, [data…`<br>theme.css:86 @`body` | 12 |
| `--btn-text` | theme.css:58 @`:root, body.theme-dark, [data…`<br>theme.css:88 @`body` | 2 |
| `--button` | showcase.css:6 @`:root`<br>showcase.css:8 @`:root` | 2 |
| `--coat` | draw.css:22 @`.draw-pool`<br>parts.css:5 @`[data-page="overview"]`<br>parts.css:6 @`[data-page="farm"]`<br>parts.css:7 @`[data-page="ranch"]`<br>parts.css:8 @`[data-page="process"]`<br>…共 12 处 | 5 |
| `--cols` | reveal.css:108 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall.one`<br>reveal.css:131 @`.rv-wall`<br>reveal.css:132 @`.rv-wall.few` | 4 |
| `--danger` | theme.css:53 @`:root, body.theme-dark, [data…`<br>theme.css:83 @`body` | 17 |
| `--display` | theme.css:32 @`:root` | 45 |
| `--done` | **未定义** | 1 |
| `--down` | **未定义** | 1 |
| `--face` | parts.css:5 @`[data-page="overview"]`<br>parts.css:6 @`[data-page="farm"]`<br>parts.css:7 @`[data-page="ranch"]`<br>parts.css:8 @`[data-page="process"]`<br>parts.css:9 @`[data-page="inn"]`<br>…共 6 处 | 1 |
| `--faint` | viewer.css:7 @`:root`<br>viewer.css:7 @`:root`<br>theme.css:50 @`:root, body.theme-dark, [data…`<br>theme.css:80 @`body` | 28 |
| `--fall` | ui.css:204 @`body.game-open`<br>ui.css:205 @`body.game-open.theme-dark` | 1 |
| `--field-bg` | theme.css:54 @`:root, body.theme-dark, [data…`<br>theme.css:84 @`body` | 40 |
| `--flat` | **未定义** | 1 |
| `--foil` | theme.css:31 @`:root` | 10 |
| `--g` | reveal.css:18 @`.rv .s-1`<br>reveal.css:19 @`.rv .s-2`<br>reveal.css:20 @`.rv .s-3`<br>reveal.css:21 @`.rv .s-4`<br>reveal.css:22 @`.rv .s-5`<br>…共 8 处 | 14 |
| `--glow` | style.css:698 @`.showcase-panel` | 3 |
| `--go` | frame.css:9 @`body`<br>frame.css:24 @`[data-theme="dark"] body`<br>ui.css:107 @`html[data-go]`<br>ui.css:108 @`html[data-go="next"]`<br>ui.css:109 @`html[data-go="prev"]` | 10 |
| `--go-ink` | frame.css:10 @`body`<br>frame.css:25 @`[data-theme="dark"] body` | 1 |
| `--gold` | gallery.css:5 @`:root`<br>viewer.css:8 @`:root`<br>viewer.css:8 @`:root` | 25 |
| `--gold-ink` | viewer.css:10 @`:root`<br>viewer.css:10 @`:root` | 0 |
| `--gold-soft` | viewer.css:9 @`:root`<br>viewer.css:9 @`:root` | 4 |
| `--gx` | reveal.css:111 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:131 @`.rv-wall` | 3 |
| `--gy` | reveal.css:112 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:131 @`.rv-wall`<br>reveal.css:132 @`.rv-wall.few` | 2 |
| `--hi` | reveal.css:84 @`.rv-aura::before` | 1 |
| `--holo` | viewer.css:13 @`:root`<br>viewer.css:13 @`:root` | 0 |
| `--holo-pink` | viewer.css:14 @`:root`<br>viewer.css:14 @`:root` | 0 |
| `--in-amber` | intro.css:6 @`.entry`<br>update.css:2 @`.up` | 12 |
| `--in-ease` | intro.css:7 @`.entry` | 8 |
| `--in-ink` | intro.css:5 @`.entry`<br>intro.css:18 @`.theme-dark .entry` | 3 |
| `--in-paper` | intro.css:4 @`.entry`<br>intro.css:18 @`.theme-dark .entry` | 2 |
| `--in-rise` | intro.css:227 @`.arriving` | 3 |
| `--ink` | offline.html:8 @`:root`<br>offline.html:9 @`:root`<br>viewer.css:2 @`:root`<br>viewer.css:2 @`:root` | 3 |
| `--k` | reveal.css:76 @`.rv-aura.r-common`<br>reveal.css:77 @`.rv-aura.r-rare`<br>reveal.css:78 @`.rv-aura.r-epic`<br>reveal.css:79 @`.rv-aura.r-legendary`<br>reveal.css:80 @`.rv-aura.r-ultimate` | 2 |
| `--key` | **未定义** | 1 |
| `--lean` | parts.css:27 @`.poster-print, .poster-cast`<br>parts.css:193 @`.poster-print, .poster-cast` | 3 |
| `--line` | gallery.css:4 @`:root`<br>viewer.css:11 @`:root`<br>viewer.css:11 @`:root`<br>showcase.css:6 @`:root`<br>showcase.css:8 @`:root`<br>…共 7 处 | 64 |
| `--line-soft` | viewer.css:12 @`:root`<br>viewer.css:12 @`:root`<br>theme.css:47 @`:root, body.theme-dark, [data…`<br>theme.css:77 @`body` | 27 |
| `--lo` | reveal.css:85 @`.rv-aura::before` | 1 |
| `--long` | **未定义** | 2 |
| `--main` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--mk-down` | market.css:6 @`.market-view`<br>market.css:21 @`body.game-open.theme-dark .ma…` | 6 |
| `--mk-line-1` | market.css:7 @`.market-view`<br>market.css:22 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-line-2` | market.css:8 @`.market-view`<br>market.css:23 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-line-3` | market.css:9 @`.market-view`<br>market.css:24 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-up` | market.css:5 @`.market-view`<br>market.css:20 @`body.game-open.theme-dark .ma…` | 6 |
| `--muted` | gallery.css:7 @`:root`<br>viewer.css:6 @`:root`<br>viewer.css:6 @`:root`<br>showcase.css:6 @`:root`<br>showcase.css:8 @`:root`<br>…共 7 处 | 112 |
| `--n` | **未定义** | 2 |
| `--name` | reveal.css:113 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall.one` | 2 |
| `--navy` | viewer.css:3 @`:root`<br>viewer.css:3 @`:root` | 0 |
| `--on` | offline.html:8 @`:root`<br>offline.html:9 @`:root`<br>showcase.css:6 @`:root`<br>showcase.css:8 @`:root` | 2 |
| `--pack` | **未定义** | 1 |
| `--page` | showcase.css:6 @`:root`<br>showcase.css:8 @`:root` | 1 |
| `--panel` | gallery.css:3 @`:root`<br>viewer.css:4 @`:root`<br>viewer.css:4 @`:root`<br>theme.css:44 @`:root, body.theme-dark, [data…`<br>theme.css:74 @`body` | 29 |
| `--panel-2` | theme.css:45 @`:root, body.theme-dark, [data…`<br>theme.css:75 @`body` | 9 |
| `--paper` | gallery.css:6 @`:root`<br>viewer.css:5 @`:root`<br>viewer.css:5 @`:root` | 4 |
| `--print-narrow` | **未定义** | 1 |
| `--prism` | ui.css:299 @`.prism`<br>ui.css:307 @`.theme-dark .prism` | 1 |
| `--px` | reveal.css:110 @`.rv-wall`<br>reveal.css:131 @`.rv-wall` | 1 |
| `--rarity-ink` | ui.css:292 @`.s-1`<br>ui.css:293 @`.s-2`<br>ui.css:294 @`.s-3`<br>ui.css:295 @`.s-4`<br>ui.css:296 @`.s-5`<br>…共 16 处 | 5 |
| `--rarity-line` | ui.css:225 @`.s-1`<br>ui.css:226 @`.s-2`<br>ui.css:227 @`.s-3`<br>ui.css:228 @`.s-4`<br>ui.css:229 @`.s-5`<br>…共 8 处 | 10 |
| `--rays` | **未定义** | 2 |
| `--rise` | ui.css:204 @`body.game-open`<br>ui.css:205 @`body.game-open.theme-dark` | 1 |
| `--rows` | reveal.css:109 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall.one`<br>reveal.css:131 @`.rv-wall`<br>reveal.css:132 @`.rv-wall.few` | 2 |
| `--run` | **未定义** | 2 |
| `--seal` | theme.css:34 @`:root` | 4 |
| `--seal-ink` | theme.css:35 @`:root` | 4 |
| `--serif` | theme.css:33 @`:root` | 1 |
| `--shadow` | theme.css:59 @`:root, body.theme-dark, [data…`<br>theme.css:89 @`body` | 5 |
| `--soft` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--spot` | card-viewer.css:3 @`.cv`<br>card-viewer.css:106 @`.cv` | 6 |
| `--t` | reveal.css:76 @`.rv-aura.r-common`<br>reveal.css:77 @`.rv-aura.r-rare`<br>reveal.css:78 @`.rv-aura.r-epic`<br>reveal.css:79 @`.rv-aura.r-legendary`<br>reveal.css:80 @`.rv-aura.r-ultimate` | 1 |
| `--tab-h` | frame.css:5 @`:root`<br>frame.css:231 @`:root`<br>frame.css:251 @`:root`<br>ui.css:4 @`:root`<br>ui.css:75 @`:root`<br>…共 6 处 | 4 |
| `--text` | showcase.css:6 @`:root`<br>showcase.css:8 @`:root`<br>theme.css:48 @`:root, body.theme-dark, [data…`<br>theme.css:78 @`body` | 75 |
| `--tier` | **未定义** | 6 |
| `--toast-bg` | theme.css:61 @`:root, body.theme-dark, [data…`<br>theme.css:91 @`body` | 2 |
| `--toast-border` | theme.css:62 @`:root, body.theme-dark, [data…`<br>theme.css:92 @`body` | 2 |
| `--toast-error-border` | theme.css:66 @`:root, body.theme-dark, [data…`<br>theme.css:96 @`body` | 1 |
| `--toast-error-text` | theme.css:67 @`:root, body.theme-dark, [data…`<br>theme.css:97 @`body` | 1 |
| `--toast-success-border` | theme.css:64 @`:root, body.theme-dark, [data…`<br>theme.css:94 @`body` | 1 |
| `--toast-success-text` | theme.css:65 @`:root, body.theme-dark, [data…`<br>theme.css:95 @`body` | 1 |
| `--toast-text` | theme.css:63 @`:root, body.theme-dark, [data…`<br>theme.css:93 @`body` | 2 |
| `--tone` | market.css:103 @`.mk-symbol[data-tone="up"]`<br>market.css:104 @`.mk-symbol[data-tone="down"]`<br>market.css:105 @`.mk-symbol[data-tone="flat"]` | 3 |
| `--up` | **未定义** | 1 |
| `--w` | reveal.css:115 @`.rv-wall` | 16 |
| `--warn` | frame.css:11 @`body` | 10 |
| `--warn-ink` | frame.css:12 @`body`<br>frame.css:26 @`[data-theme="dark"] body` | 2 |
| `--x` | **未定义** | 1 |
| `--y` | **未定义** | 1 |
| `--zoom` | ui.css:107 @`html[data-go]`<br>ui.css:110 @`html[data-go="in"]`<br>ui.css:111 @`html[data-go="out"]` | 1 |

## 动画

| @keyframes | 定义 | 被使用（选择器@位置） |
|---|---|---|
| `cv-sheen` | card-viewer.css:51 | `.cv-poster::after`@card-viewer.css:50 |
| `cv-in` | card-viewer.css:139 | `.cv`@card-viewer.css:15<br>`.cv-share`@card-viewer.css:91 |
| `cv-rise` | card-viewer.css:140 | `.cv-poster`@card-viewer.css:48 |
| `cv-pop` | card-viewer.css:141 | `.cv-share-view canvas`@card-viewer.css:94 |
| `cv-hint` | card-viewer.css:142 | `.cv-hint`@card-viewer.css:52 |
| `rise` | frame.css:143 | `.workspace.is-fresh > *`@frame.css:140 |
| `toast-in` | frame.css:197 | `.toast`@frame.css:194 |
| `belt` | pages.css:51 | `.flow-belt`@pages.css:50 |
| `flow` | parts.css:92 | `.bar.is-busy`@parts.css:91 |
| `ripe` | parts.css:139 | `.unit.is-ready .unit-art`@parts.css:137 |
| `scrim-in` | sheets.css:7 | `.scrim`@sheets.css:3 |
| `sheet-side` | sheets.css:8 | `.sheet`@sheets.css:4 |
| `sheet-up` | sheets.css:9 | `.sheet, .sheet.is-wide`@sheets.css:40 |
| `in-blink` | intro.css:111 | `.in-note::before`@intro.css:103 |
| `in-breathe` | intro.css:121 | `[data-phase="title"] .in-tap span`@intro.css:120 |
| `in-melt` | intro.css:223 | `.in-away`@intro.css:215 |
| `in-from-top` | intro.css:228 | `.arriving .topbar`@intro.css:224 |
| `in-from-foot` | intro.css:229 | `.arriving .tab-bar`@intro.css:225<br>`.arriving .content > .view`@intro.css:226 |
| `mk-flash` | market.css:354 | `.mk-flash.on`@market.css:353 |
| `rv-in` | reveal.css:55 | `.rv`@reveal.css:16 |
| `rv-swipe` | reveal.css:104 | `.rv-hint i`@reveal.css:102 |
| `hb-pulse` | reveal.css:169 | `.rv-aura::before`@reveal.css:89 |
| `hb-spin` | reveal.css:170 | `:is(.rv-aura.r-legendary, .rv-aura.r-ul…`@reveal.css:91<br>`.spot-card:is(.r-legendary, .r-ultimate…`@reveal.css:164 |
| `hb-rise` | reveal.css:171 | `.opened .hb-face`@reveal.css:152 |
| `hb-pop` | reveal.css:172 | `.rv-track .on`@reveal.css:62<br>`.spot-card`@reveal.css:161 |
| `hb-strip` | reveal.css:173 | `.opened .hb-pack i:first-child`@reveal.css:155 |
| `hb-drop` | reveal.css:174 | `.opened .hb-pack`@reveal.css:154 |
| `theme-wash` | style.css:389 | `.theme-wash.active`@style.css:387 |
| `theme-pan` | style.css:394 | `.theme-wash.active`@style.css:387 |
| `confirmIn` | style.css:621 | `.draw-confirm-card`@draw.css:103 |
| `tab-pop` | ui.css:55 | `.tab-link.active .icon`@ui.css:54 |
| `toast-in` | ui.css:104 | `.toast`@frame.css:194<br>`.toast`@ui.css:103 |
| `page-out` | ui.css:119 | `html[data-go]::view-transition-old(page)`@ui.css:117 |
| `page-in` | ui.css:120 | `html[data-go]::view-transition-new(page)`@ui.css:118<br>`html[data-go] .content > .view`@ui.css:122 |
| `tile-sweep` | ui.css:320 | `.pass-tile:is(.r-epic, .r-legendary, .r…`@ui.css:312 |
| `up-slab` | update.css:30 | `.up-hero::before`@update.css:9 |
| `up-actor` | update.css:31 | `.up-actor`@update.css:11 |
| `up-march` | update.css:32 | `.in-go.working::after`@update.css:28 |

## 媒体查询断点

| 文件 | 条件 | 次数 | 行 |
|---|---|---|---|
| `offline.html` | `@media (prefers-color-scheme: dark)` | 1 | 9 |
| `gallery.css` | `@media (max-width: 700px)` | 1 | 64 |
| `viewer.css` | `@media (max-width: 700px)` | 2 | 894 996 |
| `viewer.css` | `@media (max-width: 700px)` | 2 | 894 996 |
| `card-viewer.css` | `@media (min-width: 900px)` | 1 | 105 |
| `card-viewer.css` | `@media (max-width: 899px) and (max-height: 520px)` | 1 | 117 |
| `card-viewer.css` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 | 124 |
| `card-viewer.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 131 |
| `draw.css` | `@media (max-width: 1000px)` | 1 | 116 |
| `draw.css` | `@media (max-width: 760px)` | 1 | 130 |
| `draw.css` | `@media (max-width: 370px)` | 1 | 142 |
| `draw.css` | `@media (max-width: 1000px) and (max-height: 700px)` | 1 | 147 |
| `draw.css` | `@media (max-height: 560px)` | 1 | 152 |
| `draw.css` | `@media (max-height: 420px)` | 1 | 170 |
| `frame.css` | `@media (min-width: 901px) and (max-width: 1160px)` | 1 | 201 |
| `frame.css` | `@media (max-width: 1000px)` | 1 | 205 |
| `frame.css` | `@media (max-width: 760px)` | 1 | 208 |
| `frame.css` | `@media (max-width: 379px)` | 1 | 227 |
| `frame.css` | `@media (max-width: 900px)` | 1 | 230 |
| `frame.css` | `@media (max-width: 900px) and (max-height: 560px)` | 1 | 250 |
| `frame.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 256 |
| `pages.css` | `@media (max-width: 760px)` | 1 | 108 |
| `parts.css` | `@media (max-width: 760px)` | 1 | 188 |
| `sheets.css` | `@media (max-width: 760px)` | 1 | 38 |
| `intro.css` | `@media (min-aspect-ratio: 95/100)` | 1 | 181 |
| `intro.css` | `@media (max-aspect-ratio: 95/100)` | 1 | 185 |
| `intro.css` | `@media (min-width: 620px) and (max-aspect-ratio: 95/100)` | 1 | 200 |
| `intro.css` | `@media (max-height: 520px)` | 1 | 204 |
| `intro.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 230 |
| `market.css` | `@media (max-width: 1100px)` | 1 | 357 |
| `market.css` | `@media (max-width: 760px)` | 1 | 403 |
| `market.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 471 |
| `reveal.css` | `@container (max-aspect-ratio: 1/1)` | 1 | 130 |
| `reveal.css` | `@media (hover: hover)` | 1 | 144 |
| `reveal.css` | `@media (orientation: landscape) and (max-height: 520px)` | 1 | 177 |
| `showcase.css` | `@media (prefers-color-scheme: dark)` | 1 | 7 |
| `style.css` | `@media (max-width: 760px)` | 3 | 480 570 626 |
| `style.css` | `@media (max-width: 520px)` | 4 | 496 574 630 670 |
| `style.css` | `@media (max-height: 560px)` | 1 | 642 |
| `style.css` | `@media (max-width: 340px)` | 1 | 660 |
| `style.css` | `@media (max-width: 720px)` | 1 | 846 |
| `style.css` | `@media (max-width: 430px)` | 1 | 853 |
| `ui.css` | `@media (min-width: 761px)` | 1 | 60 |
| `ui.css` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 | 66 |
| `ui.css` | `@media (min-width: 761px) and (max-height: 560px)` | 1 | 71 |
| `ui.css` | `@media (max-width: 760px)` | 2 | 74 243 |
| `ui.css` | `@media (max-width: 760px) and (max-height: 560px)` | 1 | 95 |
| `ui.css` | `@supports not (view-transition-name: none)` | 1 | 121 |
| `ui.css` | `@media (max-width: 1000px)` | 1 | 240 |
| `ui.css` | `@media (max-width: 520px)` | 3 | 264 288 332 |
| `update.css` | `@media (max-height: 560px)` | 1 | 33 |
| `update.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 39 |
| `warehouse.css` | `@media (max-width: 520px)` | 1 | 109 |

