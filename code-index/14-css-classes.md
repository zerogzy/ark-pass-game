# CSS 类索引、变量与断点

按 class 名反查：在哪条 CSS 规则里定义、哪些 HTML 元素用到、哪些 JS 字符串里出现。JS 一列是按「字符串中出现同名词」匹配的，拼接出来的 class 名匹配不到。

[← 返回索引首页](README.md)

## `public/_v024/minigames/pass`（911 个 class）

- 只在 CSS 中出现、HTML/JS 里没找到同名词的（61）：`dex-source-list` `ex-shop` `farm-frame` `farm-open` `is-bad` `is-battle` `is-bind` `is-blue` `is-buff` `is-burn` `is-curse` `is-debuff` `is-duel` `is-elite` `is-event` `is-expedition` `is-full` `is-gold` `is-good` `is-heal` `is-hit` `is-issue` `is-noise` `is-pink` `is-power` `is-regen` `is-rest` `is-shade` `is-shop` `is-skill` `is-strength` `is-thorns` `is-twin` `is-vulnerable` `is-weak` `is-word` `kind-activity` `kind-announce` `kind-update` `mk-bg-down` `mk-kind-earnings` `mk-kind-liq` `mk-kind-macro` `mk-kind-review` `mk-kind-rumor` `mk-kind-split` `mk-side-long` `mk-side-short` `pl-dot` `pl-stack` `play-frame` `play-open` `r-common` `r-epic` `r-legendary` `r-rare` `s-1` `s-2` `s-4` `s-5` `s-6`
- 在 HTML/JS 中出现但没有任何 CSS 规则的（1）：`me-id`

| class | CSS 规则 | HTML | JS |
|---|---|---|---|
| `account-status` | style.css:341 ui.css:252 ui.css:374 ui.css:375 ui.css:376 | index.html:402 |  |
| `active` | home-play.css:91 intro.css:149 intro.css:150 market.css:107 market.css:427 style.css:375 …+7 |  | app.js:503 app.js:505 app.js:507 app.js:624 app.js:849 app.js:1049 …+8 |
| `almanac` | ui.css:175 | index.html:148 |  |
| `almanac-date` | ui.css:9 ui.css:176 ui.css:177 ui.css:178 | index.html:149 |  |
| `almanac-lines` | ui.css:179 ui.css:180 ui.css:181 ui.css:182 ui.css:183 | index.html:150 |  |
| `arriving` | intro.css:224 intro.css:225 intro.css:226 intro.css:227 |  | intro.js:220 intro.js:226 |
| `art` | style.css:293 style.css:299 style.css:312 style.css:313 style.css:682 ui.css:303 …+8 |  | app.js:727 card-viewer.js:105 card.js:21 fx.js:114 art-assets.js:20 art-assets.js:47 …+8 |
| `at-right` | market.css:196 |  | market-chart.js:181 |
| `auth-field` | intro.css:152 intro.css:153 intro.css:154 intro.css:155 |  | intro.js:36 |
| `auth-form` | style.css:36 style.css:37 style.css:38 style.css:47 style.css:48 |  | app.js:1161 app.js:1553 intro.js:36 market.js:707 |
| `auth-tab` | intro.css:148 intro.css:149 intro.css:150 |  | intro.js:36 |
| `auth-tabs` | intro.css:147 intro.css:210 |  | intro.js:36 |
| `avatar` | library.css:26 library.css:28 parts.css:177 parts.css:178 market.css:346 market.css:347 …+6 |  | avatar.js:11 avatar.js:16 arena.js:43 rank.js:9 table-view.js:32 ui-friends.js:15 …+4 |
| `avatar-emblem` | library.css:27 ui.css:370 |  | avatar.js:11 |
| `back` | card-viewer.css:100 |  | card-viewer.js:110 card-viewer.js:166 table-view.js:45 table-view.js:46 hud.js:86 |
| `balance-pill` | frame.css:76 frame.css:88 frame.css:224 frame.css:225 frame.css:226 style.css:135 …+8 | index.html:99 index.html:107 |  |
| `balance-popover` | style.css:150 | index.html:111 |  |
| `balance-popover-label` | style.css:164 | index.html:112 |  |
| `balance-popover-value` | style.css:171 ui.css:9 | index.html:113 |  |
| `balance-wrap` | style.css:134 | index.html:106 |  |
| `bar` | frame.css:153 pages.css:29 pages.css:35 pages.css:60 pages.css:79 parts.css:87 …+8 | index.html:113 | ui-inn.js:49 ui-inn.js:54 ui-inn.js:67 ui-live.js:66 ui-overview.js:91 ui-process.js:25 …+4 |
| `board` | pages.css:7 pages.css:8 pages.css:10 pages.css:11 pages.css:12 pages.css:13 …+13 |  | table-view.js:45 ui-overview.js:76 |
| `board-open` | pages.css:9 pages.css:10 pages.css:11 |  | ui-overview.js:76 |
| `boards` | pages.css:5 pages.css:109 |  | ui-overview.js:117 |
| `brand` | frame.css:68 frame.css:70 frame.css:218 | index.html:93 |  |
| `brand-back` | frame.css:69 frame.css:70 frame.css:219 | index.html:94 |  |
| `brand-lockup` | style.css:106 style.css:651 | index.html:96 |  |
| `brand-logo` | frame.css:71 frame.css:220 style.css:112 style.css:472 style.css:487 style.css:628 …+4 | index.html:95 index.html:97 |  |
| `brand-mark` | style.css:28 style.css:473 style.css:486 style.css:641 style.css:653 ui.css:5 | index.html:99 |  |
| `brand-sub` | style.css:126 style.css:474 style.css:640 ui.css:62 | index.html:100 |  |
| `brand-text` | frame.css:72 frame.css:73 frame.css:74 frame.css:211 frame.css:221 frame.css:222 …+2 | index.html:96 index.html:98 |  |
| `btn` | draw.css:113 match.css:216 match.css:217 pages.css:23 pages.css:110 frame.css:85 …+60 | index.html:280 index.html:281 index.html:371 index.html:406 index.html:455 index.html:456 | app.js:990 app.js:1161 app.js:1286 app.js:1457 app.js:1535 app.js:1553 …+59 |
| `card-viewer-open` | style.css:680 |  | card-viewer.js:193 card-viewer.js:225 |
| `cells` | pages.css:21 pages.css:22 pages.css:23 pages.css:24 pages.css:25 pages.css:117 …+1 |  | ui-overview.js:76 ui-shared.js:132 market.js:390 market.js:401 market.js:413 |
| `chip` | sheets.css:20 sheets.css:21 |  | ui-modals.js:53 intro-shader.js:11 |
| `chips` | sheets.css:19 |  | ui-modals.js:56 warehouse.js:55 |
| `codex-showcase` | style.css:685 | index.html:392 |  |
| `coin-mark` | draw.css:88 frame.css:226 parts.css:84 parts.css:83 shell.css:237 style.css:489 …+1 | index.html:53 index.html:72 index.html:99 index.html:108 index.html:214 index.html:215 …+1 | arena.js:109 home.js:7 result.js:12 result.js:13 versus.js:134 result.js:21 …+1 |
| `collection-back` | style.css:590 style.css:606 style.css:607 style.css:608 style.css:622 ui.css:87 …+1 | index.html:363 index.html:380 |  |
| `collection-grid` | style.css:326 style.css:480 style.css:684 style.css:848 style.css:851 | index.html:393 |  |
| `cols` | frame.css:155 frame.css:156 frame.css:157 frame.css:214 frame.css:232 pages.css:6 |  | ui-farm.js:81 ui-friends.js:69 ui-inn.js:95 ui-overview.js:117 ui-process.js:57 ui-ranch.js:79 |
| `content` | draw.css:4 draw.css:131 draw.css:153 intro.css:226 style.css:180 style.css:477 …+6 | index.html:133 | app.js:51 market.js:610 motion.js:68 theme.js:13 warehouse.js:70 |
| `cv` | card-viewer.css:2 card-viewer.css:18 card-viewer.css:24 card-viewer.css:32 card-viewer.css:33 card-viewer.css:34 …+8 |  | card-viewer.js:159 |
| `cv-crimson` | card-viewer.css:18 card-viewer.css:107 |  | card-viewer.js:159 |
| `cv-facts` | card-viewer.css:81 card-viewer.css:82 card-viewer.css:83 card-viewer.css:84 card-viewer.css:85 card-viewer.css:129 |  | card-viewer.js:166 |
| `cv-flat` | card-viewer.css:99 card-viewer.css:100 card-viewer.css:101 card-viewer.css:102 card-viewer.css:103 card-viewer.css:132 |  | card-viewer.js:101 |
| `cv-head` | card-viewer.css:38 card-viewer.css:39 card-viewer.css:40 card-viewer.css:41 card-viewer.css:109 |  | card-viewer.js:166 |
| `cv-hint` | card-viewer.css:52 card-viewer.css:110 card-viewer.css:119 card-viewer.css:125 |  | card-viewer.js:166 |
| `cv-info` | card-viewer.css:60 card-viewer.css:61 card-viewer.css:69 card-viewer.css:112 card-viewer.css:113 card-viewer.css:122 …+2 |  | card-viewer.js:166 |
| `cv-note` | card-viewer.css:86 |  | card-viewer.js:137 card-viewer.js:166 card-viewer.js:188 |
| `cv-poster` | card-viewer.css:48 card-viewer.css:49 card-viewer.css:50 card-viewer.css:132 |  | card-viewer.js:166 card-viewer.js:196 |
| `cv-prism` | card-viewer.css:24 card-viewer.css:108 |  | card-viewer.js:159 |
| `cv-scale` | card-viewer.css:78 card-viewer.css:79 card-viewer.css:80 |  | card-viewer.js:141 |
| `cv-serial` | card-viewer.css:70 card-viewer.css:71 card-viewer.css:72 |  | card-viewer.js:166 card-viewer.js:184 |
| `cv-share` | card-viewer.css:91 card-viewer.css:92 card-viewer.css:132 |  | card-viewer.js:255 card-viewer.js:266 share-card.js:60 |
| `cv-share-acts` | card-viewer.css:95 card-viewer.css:96 card-viewer.css:97 |  | share-card.js:61 |
| `cv-share-view` | card-viewer.css:93 card-viewer.css:94 card-viewer.css:132 |  | share-card.js:61 share-card.js:82 |
| `cv-stage` | card-viewer.css:42 card-viewer.css:43 card-viewer.css:44 card-viewer.css:45 |  | card-viewer.js:166 card-viewer.js:195 |
| `cv-tier` | card-viewer.css:67 card-viewer.css:68 |  | card-viewer.js:166 |
| `cv-title` | card-viewer.css:65 card-viewer.css:66 |  | card-viewer.js:166 |
| `cv-toast` | card-viewer.css:87 card-viewer.css:88 |  | card-viewer.js:166 card-viewer.js:210 card-viewer.js:212 |
| `cv-tools` | card-viewer.css:53 card-viewer.css:54 card-viewer.css:55 card-viewer.css:56 card-viewer.css:57 card-viewer.css:111 …+1 |  | card-viewer.js:166 |
| `cv-wear` | card-viewer.css:73 card-viewer.css:74 card-viewer.css:75 card-viewer.css:76 card-viewer.css:77 card-viewer.css:128 |  | card-viewer.js:141 |
| `cv-word` | card-viewer.css:46 card-viewer.css:114 card-viewer.css:119 |  | card-viewer.js:166 |
| `danger` | shell.css:170 shell.css:171 shell.css:172 style.css:858 style.css:859 |  | views.js:60 views.js:61 market-chart.js:133 sheet.js:108 sheet.js:109 |
| `danger-solid` | style.css:860 style.css:861 |  | app.js:1286 |
| `delete-guest-target` | style.css:862 style.css:870 style.css:871 style.css:872 |  | app.js:1286 |
| `dex-face` | style.css:828 style.css:829 style.css:830 |  | app.js:960 |
| `dex-form` | style.css:815 style.css:827 style.css:830 style.css:831 style.css:834 |  | app.js:960 app.js:1694 |
| `dex-form-meta` | style.css:832 ui.css:354 |  | app.js:960 |
| `dex-forms` | style.css:814 |  | app.js:966 |
| `dex-pair` | style.css:804 style.css:844 |  | app.js:966 |
| `dex-pair-head` | style.css:811 style.css:812 style.css:813 style.css:845 ui.css:351 ui.css:354 |  | app.js:966 |
| `dex-pairs` | style.css:798 style.css:838 |  | app.js:971 |
| `dex-source` | style.css:773 style.css:793 style.css:849 |  | app.js:971 |
| `dex-source-count` | style.css:797 ui.css:351 |  | app.js:971 |
| `dex-source-head` | style.css:781 style.css:791 style.css:792 style.css:793 style.css:839 |  | app.js:971 |
| `dex-source-list` | style.css:772 |  |  |
| `dex-source-title` | style.css:794 style.css:795 style.css:796 ui.css:350 ui.css:351 |  | app.js:971 |
| `dex-state` | style.css:833 style.css:834 ui.css:354 |  | app.js:960 |
| `dish` | pages.css:92 pages.css:94 pages.css:95 pages.css:96 pages.css:97 |  | ui-inn.js:26 ui-inn.js:81 ui-inn.js:96 |
| `dish-art` | pages.css:93 pages.css:97 |  | ui-inn.js:81 |
| `dishes` | pages.css:91 pages.css:131 |  | art-assets.js:53 ui-inn.js:96 |
| `dragging` | style.css:210 style.css:217 |  | guide.js:112 guide.js:145 |
| `draw-box` | draw.css:53 draw.css:54 draw.css:55 draw.css:63 draw.css:64 draw.css:65 …+1 | index.html:201 |  |
| `draw-confirm` | draw.css:102 | index.html:443 |  |
| `draw-confirm-actions` | draw.css:112 draw.css:113 | index.html:454 |  |
| `draw-confirm-card` | draw.css:103 draw.css:104 | index.html:444 |  |
| `draw-confirm-head` | draw.css:105 draw.css:106 draw.css:107 | index.html:445 |  |
| `draw-confirm-list` | draw.css:108 draw.css:109 draw.css:110 draw.css:111 | index.html:449 |  |
| `draw-cta` | draw.css:83 draw.css:84 draw.css:85 draw.css:86 draw.css:87 draw.css:88 …+9 | index.html:214 index.html:215 index.html:216 |  |
| `draw-cta-row` | draw.css:82 draw.css:135 draw.css:162 draw.css:166 | index.html:213 |  |
| `draw-faces` | draw.css:68 draw.css:69 draw.css:70 draw.css:124 draw.css:125 draw.css:143 …+2 | index.html:203 |  |
| `draw-info` | draw.css:49 draw.css:50 draw.css:51 draw.css:118 draw.css:119 draw.css:120 …+3 | index.html:196 |  |
| `draw-links` | draw.css:77 draw.css:78 draw.css:79 draw.css:80 draw.css:81 draw.css:133 …+3 | index.html:208 |  |
| `draw-main` | draw.css:42 draw.css:117 draw.css:156 draw.css:157 | index.html:195 |  |
| `draw-pool` | draw.css:21 draw.css:37 draw.css:38 draw.css:39 draw.css:138 draw.css:168 |  | app.js:624 |
| `draw-pools` | draw.css:19 draw.css:20 draw.css:155 draw.css:162 | index.html:193 |  |
| `draw-results-panel` | draw.css:97 draw.css:98 draw.css:99 draw.css:139 draw.css:140 | index.html:219 |  |
| `draw-roster` | draw.css:67 draw.css:123 draw.css:149 draw.css:161 draw.css:171 | index.html:202 |  |
| `draw-roster-text` | draw.css:71 draw.css:72 draw.css:73 draw.css:74 draw.css:126 draw.css:127 …+1 | index.html:204 |  |
| `draw-timer` | draw.css:51 draw.css:52 draw.css:121 draw.css:122 | index.html:199 |  |
| `draw-view` | draw.css:5 draw.css:16 draw.css:132 draw.css:154 | index.html:192 |  |
| `du-arena` | match.css:88 |  | table-view.js:45 |
| `du-art` | piece.css:26 piece.css:27 piece.css:31 piece.css:37 piece.css:80 |  | piece.js:23 |
| `du-back` | piece.css:87 piece.css:88 piece.css:99 piece.css:100 |  | piece.js:32 |
| `du-board` | match.css:89 |  | table-motion.js:79 table-view.js:45 |
| `du-budget` | deck.css:27 deck.css:28 deck.css:29 deck.css:30 |  | deck.js:216 |
| `du-builder` | deck.css:3 deck.css:64 |  | deck.js:216 |
| `du-cell` | match.css:100 match.css:114 match.css:115 match.css:116 match.css:117 match.css:122 …+3 |  | match.js:44 match.js:49 match.js:63 pointer.js:10 pointer.js:91 table-motion.js:57 …+4 |
| `du-chapters` | pages.css:42 pages.css:43 pages.css:150 |  | home.js:61 |
| `du-clause` | pages.css:81 |  | versus.js:20 |
| `du-cost` | deck.css:13 |  | deck.js:59 |
| `du-count` | match.css:58 match.css:59 match.css:60 match.css:181 |  | table-motion.js:124 table-view.js:45 table-view.js:66 table-view.js:67 |
| `du-deck-go` | deck.css:31 |  | deck.js:216 |
| `du-demo` | pages.css:133 pages.css:136 |  | manual.js:51 |
| `du-edge` | pages.css:136 piece.css:45 piece.css:57 piece.css:58 piece.css:59 piece.css:60 …+2 |  | manual.js:56 piece.js:13 piece.js:40 table-motion.js:138 |
| `du-empty-guard` | pages.css:111 |  | arena.js:32 |
| `du-filters` | deck.css:33 deck.css:34 deck.css:81 deck.css:83 |  | deck.js:216 |
| `du-five` | pages.css:112 piece.css:103 |  | arena.js:35 arena.js:43 versus.js:32 |
| `du-foe` | match.css:26 match.css:27 match.css:34 match.css:219 |  | table-view.js:45 |
| `du-foe-copy` | match.css:28 match.css:29 match.css:30 match.css:31 match.css:220 |  | table-view.js:45 |
| `du-gain` | match.css:207 match.css:208 match.css:209 match.css:210 match.css:211 match.css:213 |  | result.js:12 result.js:13 result.js:15 result.js:19 result.js:20 |
| `du-gains` | match.css:206 |  | result.js:35 |
| `du-ghost` | match.css:53 match.css:120 match.css:121 |  | pointer.js:24 |
| `du-grid` | deck.css:35 deck.css:84 |  | deck.js:216 deck.js:239 |
| `du-ground` | pages.css:91 pages.css:92 pages.css:93 pages.css:94 |  | piece.js:52 |
| `du-guard-mark` | deck.css:7 |  | deck.js:103 deck.js:213 |
| `du-hand` | match.css:42 match.css:43 match.css:44 match.css:175 match.css:176 |  | match.js:58 pointer.js:9 table-motion.js:27 table-motion.js:55 table-view.js:45 table-view.js:93 |
| `du-hold` | deck.css:67 deck.css:76 deck.css:79 deck.css:80 |  | deck.js:216 |
| `du-ink` | pages.css:34 pages.css:35 pages.css:148 |  | home.js:16 |
| `du-job` | piece.css:64 piece.css:76 piece.css:77 piece.css:83 |  | piece.js:23 |
| `du-jobs` | pages.css:95 pages.css:96 |  | match.js:215 |
| `du-keeper` | pages.css:46 pages.css:61 pages.css:62 pages.css:68 pages.css:69 pages.css:75 …+2 |  | home.js:52 |
| `du-keeper-art` | pages.css:59 pages.css:60 pages.css:69 pages.css:75 |  | home.js:52 |
| `du-keepers` | pages.css:45 pages.css:151 |  | home.js:61 |
| `du-leave` | match.css:37 match.css:178 |  | table-view.js:45 |
| `du-lesson` | pages.css:128 pages.css:129 pages.css:130 pages.css:131 pages.css:132 pages.css:153 …+1 |  | manual.js:110 manual.js:122 |
| `du-line` | match.css:204 |  | result.js:35 result.js:42 |
| `du-loan` | deck.css:9 |  | deck.js:66 |
| `du-mark` | match.css:126 match.css:127 match.css:128 |  | manual.js:47 table-view.js:23 |
| `du-match` | match.css:3 match.css:51 match.css:161 |  | match.js:279 |
| `du-meet` | pages.css:82 pages.css:83 pages.css:84 pages.css:85 |  | versus.js:59 |
| `du-mine` | pages.css:122 pages.css:123 pages.css:152 |  | rank.js:19 |
| `du-mine-box` | pages.css:117 pages.css:121 |  | rank.js:31 rank.js:47 |
| `du-mini` | piece.css:104 |  | arena.js:37 arena.js:43 arena.js:46 versus.js:31 |
| `du-names` | pages.css:36 |  | arena.js:21 home.js:16 home.js:28 |
| `du-next` | match.css:212 match.css:213 match.css:214 |  | result.js:19 |
| `du-option` | deck.css:60 deck.css:61 |  | deck.js:194 |
| `du-options` | deck.css:59 |  | deck.js:198 |
| `du-piece` | deck.css:38 deck.css:40 deck.css:41 deck.css:42 deck.css:44 deck.css:82 …+18 |  | piece.js:23 piece.js:32 pointer.js:9 table-motion.js:27 table-motion.js:90 table-motion.js:136 …+1 |
| `du-pill` | deck.css:83 piece.css:112 piece.css:124 piece.css:125 piece.css:126 |  | deck.js:213 deck.js:215 versus.js:29 versus.js:32 |
| `du-pills` | deck.css:6 pages.css:97 piece.css:111 |  | deck.js:216 versus.js:32 |
| `du-place` | deck.css:10 deck.css:11 |  | deck.js:74 deck.js:75 |
| `du-places` | deck.css:8 deck.css:76 deck.css:80 |  | deck.js:94 deck.js:216 |
| `du-points` | pages.css:37 pages.css:38 pages.css:149 |  | arena.js:21 |
| `du-prompt` | match.css:150 match.css:152 match.css:153 match.css:154 match.css:155 match.css:156 |  | table-view.js:45 table-view.js:75 |
| `du-quiet` | match.css:210 |  | result.js:20 |
| `du-rank` | pages.css:117 pages.css:118 |  | rank.js:47 |
| `du-ranks` | pages.css:124 |  | rank.js:26 rank.js:28 rank.js:39 rank.js:47 |
| `du-result` | match.css:188 match.css:190 match.css:191 match.css:192 match.css:194 match.css:195 …+6 |  | result.js:32 |
| `du-result-card` | match.css:189 |  | result.js:35 |
| `du-result-go` | match.css:215 match.css:216 match.css:217 |  | result.js:35 result.js:59 |
| `du-resume` | pages.css:8 pages.css:20 pages.css:21 pages.css:22 pages.css:23 pages.css:24 |  | arena.js:15 home.js:10 home.js:37 |
| `du-ring` | match.css:129 match.css:130 |  | table-motion.js:75 |
| `du-rival` | pages.css:106 |  | arena.js:43 |
| `du-rival-go` | pages.css:109 pages.css:110 |  | arena.js:43 |
| `du-rival-head` | pages.css:103 pages.css:104 |  | arena.js:77 |
| `du-rival-who` | pages.css:107 pages.css:108 |  | arena.js:43 |
| `du-rivals` | pages.css:105 pages.css:139 |  | arena.js:53 arena.js:66 arena.js:77 |
| `du-rule` | pages.css:87 pages.css:88 pages.css:89 pages.css:90 |  | match.js:210 match.js:215 versus.js:24 versus.js:25 |
| `du-rule-list` | pages.css:86 |  | versus.js:59 |
| `du-rules` | match.css:32 match.css:33 |  | table-view.js:45 table-view.js:49 |
| `du-score` | match.css:57 match.css:177 |  | table-view.js:45 |
| `du-score-no` | pages.css:119 |  | rank.js:13 rank.js:19 |
| `du-setup` | deck.css:5 deck.css:6 |  | deck.js:216 |
| `du-shout` | match.css:134 match.css:135 match.css:136 match.css:146 |  | table-motion.js:38 table-view.js:45 |
| `du-side` | deck.css:4 deck.css:66 |  | deck.js:216 |
| `du-slot` | match.css:45 match.css:46 match.css:48 match.css:49 match.css:50 match.css:176 |  | match.js:58 pointer.js:57 table-motion.js:55 table-view.js:13 table-view.js:14 table-view.js:17 …+1 |
| `du-stake` | pages.css:98 pages.css:99 |  | versus.js:63 |
| `du-state` | pages.css:63 pages.css:64 pages.css:65 pages.css:66 |  | home.js:48 home.js:49 |
| `du-tally` | pages.css:44 |  | home.js:61 |
| `du-tie` | match.css:67 match.css:81 match.css:82 match.css:83 match.css:84 match.css:183 |  | table-motion.js:121 table-view.js:45 table-view.js:68 |
| `du-tile` | deck.css:36 deck.css:38 deck.css:39 deck.css:40 deck.css:41 deck.css:42 …+4 |  | deck.js:65 deck.js:108 |
| `du-tile-demo` | pages.css:134 pages.css:135 |  | manual.js:49 |
| `du-tip` | match.css:205 |  | result.js:35 result.js:43 |
| `du-today` | pages.css:32 pages.css:33 pages.css:142 pages.css:143 pages.css:144 pages.css:145 …+2 |  | home.js:16 |
| `du-tug` | match.css:62 match.css:63 match.css:66 match.css:182 |  | table-view.js:45 |
| `du-tug-foe` | match.css:64 |  | table-view.js:45 |
| `du-tug-me` | match.css:65 match.css:66 |  | table-view.js:45 table-view.js:65 |
| `du-veil` | match.css:52 |  | table-view.js:15 |
| `du-why` | deck.css:45 deck.css:46 deck.css:57 |  | deck.js:65 deck.js:114 |
| `empty` | parts.css:94 parts.css:95 parts.css:96 parts.css:97 style.css:321 |  | app.js:980 engine-farm.js:302 engine-farm.js:313 engine-state.js:167 engine-state.js:171 engine-state.js:250 …+14 |
| `entry` | intro.css:3 intro.css:18 intro.css:109 intro.css:110 intro.css:222 intro.css:231 | index.html:80 | market.js:403 market.js:430 market.js:707 |
| `entry-card` | intro.css:124 intro.css:125 intro.css:142 intro.css:195 intro.css:196 intro.css:201 …+3 |  | intro.js:36 intro.js:88 intro.js:148 |
| `entry-links` | intro.css:177 intro.css:178 |  | intro.js:36 |
| `entry-note` | intro.css:179 intro.css:211 |  | intro.js:36 |
| `entry-theme` | intro.css:58 intro.css:74 intro.css:188 intro.css:217 |  | intro.js:59 intro.js:148 |
| `error` | style.css:466 |  | app.js:869 app.js:903 app.js:1013 app.js:1283 app.js:1360 app.js:1623 …+21 |
| `event-badge` | style.css:271 ui.css:229 |  | guide.js:50 guide.js:97 |
| `event-card` | style.css:258 style.css:270 style.css:281 style.css:282 style.css:389 ui.css:227 |  | guide.js:97 |
| `event-list` | style.css:257 | index.html:188 |  |
| `event-panel` | ui.css:135 | index.html:183 |  |
| `ex-aim` | battle-fx.css:28 battle-fx.css:29 battle-fx.css:31 battle-fx.css:32 battle-fx.css:33 |  | battle.js:19 battle.js:95 |
| `ex-badge` | battle-fx.css:46 |  | board.js:82 |
| `ex-banner` | battle-fx.css:59 battle-fx.css:60 battle-fx.css:61 battle-fx.css:62 battle-fx.css:63 battle-fx.css:64 …+7 |  | fx.js:111 fx.js:113 |
| `ex-battle` | battle.css:3 battle.css:141 battle.css:153 | index.html:85 | battle.js:37 |
| `ex-bench` | squad.css:22 squad.css:56 squad.css:64 |  | squad.js:185 |
| `ex-body` | battle-fx.css:6 battle-fx.css:7 battle-fx.css:8 battle-fx.css:9 battle.css:47 battle.css:48 …+1 |  | foe.js:65 foe.js:70 |
| `ex-boss` | map.css:4 map.css:19 map.css:20 map.css:21 map.css:22 map.css:48 …+3 |  | map.js:68 map.js:76 map.js:91 |
| `ex-brings` | squad.css:23 squad.css:24 squad.css:25 squad.css:26 squad.css:27 squad.css:28 …+7 |  | squad.js:54 squad.js:185 |
| `ex-burst` | battle-fx.css:48 battle-fx.css:49 battle-fx.css:50 battle-fx.css:51 battle-fx.css:52 battle-fx.css:53 |  | fx.js:74 |
| `ex-buy` | rooms.css:59 rooms.css:60 |  | rooms.js:28 rooms.js:30 |
| `ex-card` | battle-fx.css:55 battle.css:120 battle.css:137 battle.css:148 battle.css:154 card.css:3 …+20 |  | card.js:31 library.js:18 |
| `ex-card-art` | battle.css:128 card.css:27 card.css:34 card.css:35 card.css:38 card.css:40 …+2 |  | card.js:21 |
| `ex-card-brief` | battle.css:122 battle.css:124 battle.css:126 card.css:72 card.css:73 card.css:74 …+11 |  | card.js:21 |
| `ex-card-copy` | card.css:69 card.css:99 card.css:106 |  | card.js:21 |
| `ex-card-cost` | battle.css:130 card.css:54 card.css:100 |  | card.js:18 |
| `ex-card-text` | battle.css:125 card.css:85 card.css:86 card.css:98 |  | card.js:21 |
| `ex-card-why` | card.css:110 |  | hand.js:128 |
| `ex-chip` | squad.css:39 squad.css:40 squad.css:41 |  | library.js:40 squad.js:177 squad.js:179 |
| `ex-chips` | squad.css:38 squad.css:71 |  | squad.js:185 |
| `ex-choices` | rooms.css:31 rooms.css:32 rooms.css:33 rooms.css:34 rooms.css:35 rooms.css:36 …+3 |  | rooms.js:71 rooms.js:118 |
| `ex-coach` | battle-fx.css:70 battle-fx.css:71 battle-fx.css:72 battle-fx.css:73 |  | coach.js:16 |
| `ex-count` | frame.css:140 |  | library.js:75 views.js:104 |
| `ex-deeper` | frame.css:32 |  | app.js:39 |
| `ex-depth-row` | lobby.css:32 lobby.css:33 lobby.css:34 lobby.css:35 lobby.css:36 lobby.css:37 …+4 |  | lobby.js:45 |
| `ex-depth-text` | lobby.css:40 lobby.css:41 lobby.css:42 |  | lobby.js:45 |
| `ex-desk` | battle.css:104 battle.css:147 |  | battle.js:19 |
| `ex-edge` | battle-fx.css:4 |  | battle.js:19 board.js:77 |
| `ex-effects` | rooms.css:37 rooms.css:38 rooms.css:39 rooms.css:40 rooms.css:41 |  | rooms.js:94 rooms.js:111 |
| `ex-end` | battle.css:110 battle.css:111 battle.css:112 battle.css:113 battle.css:114 battle.css:115 |  | battle.js:19 board.js:54 coach.js:9 |
| `ex-energy` | battle.css:105 battle.css:106 |  | battle.js:19 board.js:35 coach.js:8 |
| `ex-fighting` | frame.css:33 |  | app.js:42 app.js:85 |
| `ex-figure` | battle-fx.css:13 battle-fx.css:16 battle-fx.css:17 battle-fx.css:18 battle.css:46 battle.css:49 …+4 |  | foe.js:65 |
| `ex-flash` | battle-fx.css:6 |  | echo.js:67 |
| `ex-focus` | battle.css:135 battle.css:136 battle.css:137 battle.css:138 battle.css:149 battle.css:155 |  | battle.js:19 battle.js:95 battle.js:278 |
| `ex-foe` | battle-fx.css:11 battle-fx.css:12 battle-fx.css:13 battle-fx.css:16 battle-fx.css:17 battle-fx.css:18 …+7 |  | foe.js:61 |
| `ex-foe-big` | library.css:20 library.css:21 library.css:22 |  | library.js:32 |
| `ex-foes` | battle.css:30 battle.css:142 |  | battle.js:19 battle.js:47 battle.js:62 battle.js:107 battle.js:265 battle.js:313 …+1 |
| `ex-go` | frame.css:74 frame.css:85 frame.css:151 frame.css:152 frame.css:153 | index.html:86 | squad.js:66 |
| `ex-good` | rooms.css:52 rooms.css:53 |  | rooms.js:26 |
| `ex-goods` | rooms.css:51 rooms.css:97 |  | rooms.js:30 |
| `ex-grid` | frame.css:131 frame.css:154 |  | views.js:29 |
| `ex-ground` | battle.css:6 battle.css:7 battle.css:8 battle.css:9 battle.css:11 battle.css:12 …+13 |  | battle.js:19 |
| `ex-guess` | battle-fx.css:22 battle-fx.css:23 battle-fx.css:24 |  | foe.js:65 foe.js:103 |
| `ex-hand` | battle.css:119 battle.css:120 battle.css:122 battle.css:124 battle.css:125 battle.css:126 …+7 |  | battle.js:19 battle.js:95 battle.js:278 coach.js:7 |
| `ex-heads` | battle.css:89 battle.css:90 battle.css:91 battle.css:92 |  | battle.js:19 |
| `ex-hp` | battle.css:64 battle.css:65 battle.css:68 battle.css:94 battle.css:95 battle.css:97 |  | foe.js:46 foe.js:50 foe.js:106 |
| `ex-hp-lose` | battle-fx.css:26 battle.css:67 |  | foe.js:46 |
| `ex-hp-now` | battle-fx.css:25 battle.css:66 battle.css:69 battle.css:96 battle.css:98 |  | foe.js:46 |
| `ex-hud` | frame.css:37 frame.css:49 frame.css:61 frame.css:62 frame.css:63 frame.css:146 …+4 | index.html:78 |  |
| `ex-hud-back` | frame.css:63 frame.css:147 |  | hud.js:86 |
| `ex-hud-hp` | frame.css:69 |  | hud.js:84 |
| `ex-hud-main` | frame.css:64 frame.css:65 frame.css:66 frame.css:67 frame.css:68 frame.css:148 …+4 |  | hud.js:86 |
| `ex-hud-supply` | frame.css:70 |  | hud.js:84 |
| `ex-intent` | battle-fx.css:12 battle.css:33 battle.css:34 battle.css:35 battle.css:36 battle.css:37 …+9 |  | coach.js:6 foe.js:65 foe.js:96 foe.js:131 |
| `ex-layer` | battle-fx.css:3 | index.html:87 | battle.js:19 battle.js:41 board.js:86 |
| `ex-line` | squad.css:12 squad.css:61 |  | squad.js:37 squad.js:185 |
| `ex-loot` | rooms.css:67 rooms.css:68 rooms.css:69 rooms.css:70 rooms.css:71 rooms.css:72 …+3 |  | offer.js:16 |
| `ex-me` | battle.css:88 |  | battle.js:19 board.js:30 |
| `ex-mine` | battle.css:93 battle.css:94 battle.css:95 battle.css:96 battle.css:97 battle.css:98 …+4 |  | battle.js:19 board.js:16 board.js:18 board.js:31 |
| `ex-mine-rank` | library.css:25 |  | library.js:90 |
| `ex-minis` | rooms.css:78 rooms.css:104 rooms.css:105 rooms.css:106 |  | offer.js:24 |
| `ex-node` | map.css:30 map.css:31 map.css:32 map.css:33 map.css:34 map.css:35 …+10 |  | map.js:47 map.js:68 |
| `ex-offer` | rooms.css:75 rooms.css:76 rooms.css:77 rooms.css:79 rooms.css:80 rooms.css:81 …+11 |  | offer.js:24 offer.js:28 |
| `ex-outcome` | rooms.css:42 |  | rooms.js:111 |
| `ex-piece` | library.css:8 library.css:9 library.css:10 library.css:11 library.css:12 library.css:13 …+7 |  | library.js:20 library.js:21 library.js:23 library.js:24 |
| `ex-pile` | battle.css:107 battle.css:108 battle.css:109 |  | battle.js:17 |
| `ex-pop` | battle-fx.css:36 battle-fx.css:37 battle-fx.css:38 battle-fx.css:39 battle-fx.css:40 battle-fx.css:41 …+5 |  | fx.js:59 |
| `ex-poster` | lobby.css:3 lobby.css:28 lobby.css:29 lobby.css:30 lobby.css:54 lobby.css:57 …+6 |  | lobby.js:16 lobby.js:84 result.js:35 |
| `ex-poster-cast` | lobby.css:17 lobby.css:18 lobby.css:19 lobby.css:20 lobby.css:26 lobby.css:55 …+9 |  | lobby.js:16 result.js:35 |
| `ex-poster-copy` | lobby.css:27 lobby.css:72 lobby.css:73 |  | lobby.js:16 result.js:35 |
| `ex-price` | rooms.css:54 rooms.css:55 rooms.css:56 rooms.css:57 |  | rooms.js:21 rooms.js:22 |
| `ex-prizes` | lobby.css:62 lobby.css:63 lobby.css:64 |  | result.js:25 |
| `ex-rank` | library.css:24 |  | library.js:80 library.js:84 |
| `ex-relic` | frame.css:133 frame.css:134 frame.css:135 frame.css:136 frame.css:142 library.css:10 …+7 |  | board.js:82 library.js:21 rooms.js:30 views.js:98 |
| `ex-relic-big` | frame.css:141 frame.css:142 frame.css:143 |  | library.js:28 offer.js:49 |
| `ex-reward` | rooms.css:64 rooms.css:65 |  | offer.js:40 offer.js:63 |
| `ex-room` | rooms.css:3 |  | rooms.js:13 |
| `ex-route` | map.css:24 map.css:25 map.css:26 map.css:27 map.css:28 |  | map.js:91 |
| `ex-row-copy` | frame.css:137 frame.css:138 frame.css:139 rooms.css:58 |  | rooms.js:30 views.js:100 |
| `ex-rules` | frame.css:115 frame.css:116 frame.css:117 frame.css:118 frame.css:119 frame.css:120 |  | rules.js:17 |
| `ex-running` | frame.css:32 |  | app.js:38 |
| `ex-scene` | rooms.css:6 rooms.css:17 rooms.css:18 rooms.css:23 rooms.css:25 rooms.css:26 …+6 |  | scenes.js:24 |
| `ex-scene-cast` | rooms.css:19 rooms.css:20 rooms.css:22 rooms.css:23 rooms.css:25 rooms.css:26 …+4 |  | scenes.js:24 |
| `ex-seg` | library.css:3 library.css:4 |  | library.js:39 library.js:65 |
| `ex-shard` | battle-fx.css:9 battle-fx.css:10 battle.css:48 |  | echo.js:98 |
| `ex-shelf` | library.css:5 library.css:6 library.css:31 library.css:32 |  | library.js:41 library.js:42 library.js:65 |
| `ex-shield` | battle.css:70 battle.css:71 battle.css:72 battle.css:99 battle.css:100 battle.css:101 |  | foe.js:46 foe.js:53 |
| `ex-shop` | rooms.css:95 rooms.css:96 |  |  |
| `ex-slot` | squad.css:13 squad.css:14 squad.css:15 squad.css:16 squad.css:17 squad.css:18 …+3 |  | squad.js:30 squad.js:31 |
| `ex-squad` | squad.css:59 |  | squad.js:164 squad.js:183 squad.js:200 |
| `ex-stand` | squad.css:3 squad.css:11 squad.css:60 |  | squad.js:185 |
| `ex-status` | battle.css:75 battle.css:77 battle.css:78 battle.css:79 battle.css:80 battle.css:81 …+3 |  | board.js:13 foe.js:42 foe.js:88 foe.js:89 |
| `ex-statuses` | battle.css:74 battle.css:102 |  | battle.js:19 board.js:18 foe.js:65 foe.js:91 |
| `ex-story` | rooms.css:30 rooms.css:91 |  | rooms.js:118 |
| `ex-tally` | lobby.css:58 lobby.css:59 lobby.css:60 lobby.css:61 |  | result.js:35 |
| `ex-team-row` | lobby.css:44 lobby.css:45 lobby.css:46 lobby.css:47 lobby.css:48 lobby.css:49 …+1 |  | lobby.js:52 lobby.js:59 |
| `ex-tile` | squad.css:42 squad.css:45 squad.css:46 squad.css:47 squad.css:48 squad.css:49 …+6 |  | squad.js:89 squad.js:103 squad.js:135 |
| `ex-tiles` | squad.css:44 squad.css:72 |  | squad.js:185 squad.js:203 |
| `ex-tip` | frame.css:89 frame.css:103 frame.css:104 frame.css:105 frame.css:106 |  | tip.js:19 |
| `ex-toggle` | frame.css:110 frame.css:111 frame.css:112 frame.css:113 |  | hud.js:12 |
| `ex-totals` | squad.css:31 squad.css:32 squad.css:33 squad.css:34 squad.css:35 squad.css:36 …+1 |  | squad.js:63 squad.js:79 squad.js:185 |
| `ex-trail` | map.css:3 map.css:54 |  | map.js:91 |
| `ex-under` | battle-fx.css:12 battle-fx.css:19 battle.css:57 battle.css:58 battle.css:156 |  | battle.js:270 foe.js:65 foe.js:86 |
| `ex-vital` | battle.css:59 battle.css:63 battle.css:144 |  | battle.js:19 foe.js:65 |
| `ex-word` | frame.css:129 frame.css:130 |  | views.js:12 |
| `ex-words` | frame.css:127 frame.css:128 |  | views.js:22 views.js:25 |
| `ex-zoom` | frame.css:122 frame.css:123 frame.css:124 frame.css:125 frame.css:126 |  | views.js:22 views.js:59 views.js:84 |
| `expanded-view` | style.css:561 |  | app.js:567 fullscreen.js:15 |
| `facts` | parts.css:185 parts.css:186 parts.css:187 parts.css:188 parts.css:189 |  | ui-shared.js:132 |
| `farm-frame` | ui.css:324 ui.css:325 |  |  |
| `farm-id` | pages.css:101 pages.css:102 pages.css:103 |  | ui-friends.js:71 |
| `farm-loading` | frame.css:152 frame.css:153 | index.html:113 | app.js:728 |
| `farm-open` | ui.css:325 ui.css:326 |  |  |
| `few` | reveal.css:128 reveal.css:132 |  | reveal.js:302 |
| `flow` | pages.css:43 |  | ui-process.js:25 pass-glow.js:72 |
| `flow-art` | pages.css:47 pages.css:48 pages.css:119 pages.css:120 |  | ui-process.js:24 |
| `flow-belt` | pages.css:50 |  | ui-process.js:25 |
| `flow-end` | pages.css:44 pages.css:45 pages.css:46 |  | ui-process.js:24 |
| `foil` | frame.css:187 frame.css:188 shell.css:169 shell.css:172 |  | arena.js:15 home.js:10 lesson.js:87 versus.js:63 versus.js:123 versus.js:125 …+10 |
| `form-error` | intro.css:156 intro.css:157 style.css:49 ui.css:391 |  | app.js:1161 app.js:1286 app.js:1457 app.js:1553 intro.js:36 profile-edit.js:88 …+1 |
| `friend-add` | pages.css:104 pages.css:105 pages.css:106 |  | ui-friends.js:71 |
| `fs-enter` | style.css:585 | index.html:118 |  |
| `fs-exit` | style.css:585 | index.html:119 |  |
| `fullscreen-btn` | frame.css:115 frame.css:229 style.css:568 style.css:582 style.css:583 style.css:584 …+11 | index.html:107 index.html:116 |  |
| `game` | style.css:79 style.css:389 style.css:521 | index.html:93 | hud.js:25 lobby.js:45 lobby.js:52 |
| `game-locked` | style.css:498 style.css:503 |  | app.js:1085 app.js:1112 |
| `game-open` | draw.css:4 draw.css:131 draw.css:153 market.css:19 style.css:388 style.css:389 …+16 |  | app.js:1084 app.js:1111 |
| `ghost` | style.css:72 style.css:73 |  | intro-shader.js:11 |
| `glyphs` | frame.css:41 | index.html:37 |  |
| `guest` | pages.css:65 pages.css:66 pages.css:67 pages.css:78 pages.css:79 pages.css:126 …+1 |  | app.js:1246 app.js:1269 engine-state.js:781 engine-state.js:786 ui-inn.js:38 ui-inn.js:45 …+2 |
| `guest-copy` | pages.css:69 pages.css:70 pages.css:71 pages.css:72 pages.css:73 pages.css:74 |  | ui-inn.js:49 ui-inn.js:54 |
| `guest-pay` | pages.css:74 pages.css:75 |  | ui-inn.js:49 |
| `guest-photo` | pages.css:68 pages.css:130 |  | ui-inn.js:47 |
| `guest-short` | pages.css:89 |  | ui-inn.js:38 ui-inn.js:39 |
| `guest-time` | pages.css:76 pages.css:77 |  | ui-inn.js:49 ui-inn.js:54 |
| `guests` | pages.css:64 pages.css:125 |  | ui-inn.js:94 |
| `guide` | sheets.css:30 sheets.css:31 sheets.css:32 sheets.css:33 sheets.css:34 sheets.css:35 …+1 |  | app.js:140 app.js:1030 app.js:1073 app.js:1148 app.js:1803 app.js:1804 …+4 |
| `guide-carousel` | home-play.css:89 home-play.css:90 home-play.css:91 home-play.css:93 style.css:210 style.css:217 …+2 | index.html:135 | guide.js:14 |
| `guide-carousel-footer` | home-play.css:89 ui.css:168 ui.css:245 | index.html:139 |  |
| `guide-carousel-track` | style.css:211 style.css:217 ui.css:143 | index.html:137 |  |
| `guide-carousel-viewport` | style.css:203 style.css:210 ui.css:143 | index.html:136 | guide.js:15 |
| `guide-counter` | home-play.css:93 ui.css:172 | index.html:141 |  |
| `guide-dot` | home-play.css:90 home-play.css:91 ui.css:170 ui.css:171 |  | guide.js:90 |
| `guide-dots` | ui.css:169 | index.html:140 |  |
| `guide-more-head` | style.css:285 style.css:286 style.css:287 |  | guide.js:40 guide.js:50 |
| `guide-more-item` | style.css:284 style.css:288 |  | guide.js:40 guide.js:50 |
| `guide-more-list` | style.css:283 |  | guide.js:36 |
| `guide-slide` | home-play.css:84 home-play.css:85 home-play.css:86 home-play.css:87 ui.css:145 ui.css:161 …+6 |  | guide.js:65 |
| `guide-slide-badge` | home-play.css:86 ui.css:160 |  | guide.js:65 |
| `guide-slide-btn` | home-play.css:87 ui.css:163 ui.css:241 |  | guide.js:65 |
| `guide-slide-cast` | home-play.css:80 home-play.css:81 home-play.css:82 home-play.css:85 home-play.css:96 home-play.css:97 …+2 |  | guide.js:62 |
| `guide-slide-copy` | ui.css:159 ui.css:238 |  | guide.js:65 |
| `guide-slide-print` | ui.css:165 ui.css:166 ui.css:167 ui.css:242 ui.css:243 ui.css:244 |  | guide.js:63 |
| `guide-slide-stripe` | home-play.css:82 home-play.css:96 home-play.css:100 |  | guide.js:62 |
| `has-cast` | home-play.css:93 |  | guide.js:82 |
| `has-guess` | battle-fx.css:25 battle-fx.css:26 |  | foe.js:107 |
| `hb` | reveal.css:134 reveal.css:145 |  | reveal.js:302 reveal.js:379 |
| `hb-face` | reveal.css:135 reveal.css:147 reveal.css:148 reveal.css:152 |  | reveal.js:302 reveal.js:309 |
| `hb-halo` | reveal.css:140 reveal.css:141 reveal.css:142 reveal.css:143 |  | reveal.js:302 |
| `hb-name` | reveal.css:150 reveal.css:153 |  | reveal.js:302 reveal.js:307 |
| `hb-new` | reveal.css:149 |  | reveal.js:302 reveal.js:305 |
| `hb-pack` | reveal.css:135 reveal.css:137 reveal.css:138 reveal.css:139 reveal.css:145 reveal.css:154 …+1 |  | reveal.js:302 |
| `hb-style` | reveal.css:151 |  | reveal.js:302 reveal.js:305 |
| `hidden` | style.css:17 | index.html:93 index.html:111 index.html:192 index.html:219 index.html:231 index.html:310 …+10 | app.js:278 app.js:534 app.js:535 app.js:553 app.js:554 app.js:727 …+47 |
| `hold` | reveal.css:160 |  | reveal.js:334 reveal.js:396 |
| `home-card` | ui.css:211 ui.css:212 ui.css:213 |  | home.js:76 |
| `home-codex` | ui.css:9 ui.css:187 ui.css:188 ui.css:189 | index.html:152 |  |
| `home-empty` | ui.css:214 ui.css:215 |  | home.js:77 |
| `home-index` | ui.css:9 ui.css:197 ui.css:198 ui.css:199 ui.css:200 |  | home.js:86 |
| `home-market` | ui.css:132 ui.css:193 ui.css:194 | index.html:159 |  |
| `home-market-body` | ui.css:191 ui.css:192 | index.html:164 |  |
| `home-mine` | ui.css:207 |  | home.js:86 |
| `home-movers` | ui.css:204 ui.css:205 ui.css:206 |  | home.js:86 |
| `home-play` | home-play.css:6 home-play.css:60 home-play.css:71 | index.html:145 |  |
| `home-recent` | ui.css:133 | index.html:167 |  |
| `home-recent-list` | ui.css:209 ui.css:210 | index.html:172 |  |
| `home-spark` | ui.css:201 ui.css:202 ui.css:203 |  | home.js:29 |
| `home-today` | ui.css:131 ui.css:174 | index.html:147 |  |
| `home-view` | ui.css:121 ui.css:129 ui.css:136 ui.css:137 ui.css:138 ui.css:139 …+3 | index.html:134 |  |
| `home-welfare` | ui.css:184 ui.css:185 ui.css:186 | index.html:156 |  |
| `hot` | draw.css:89 draw.css:90 draw.css:94 | index.html:215 |  |
| `icon` | draw.css:80 frame.css:42 frame.css:133 frame.css:134 frame.css:182 frame.css:211 …+28 | index.html:94 index.html:101 index.html:104 index.html:106 index.html:108 index.html:117 …+24 | app.js:19 app.js:48 arena.js:68 arena.js:77 deck.js:65 deck.js:74 …+62 |
| `icon-btn` | draw.css:99 draw.css:107 market.css:396 style.css:331 style.css:340 | index.html:225 index.html:289 index.html:437 index.html:447 |  |
| `icon-sprite` | ui.css:18 | index.html:59 |  |
| `immersive` | style.css:624 style.css:628 |  | app.js:563 app.js:564 app.js:576 app.js:577 app.js:583 app.js:590 …+6 |
| `in-app` | frame.css:115 ui.css:35 |  | app.js:1834 index.html:26 |
| `in-away` | intro.css:215 intro.css:216 intro.css:217 intro.css:218 intro.css:219 intro.css:220 …+2 |  | intro.js:190 intro.js:219 intro.js:225 |
| `in-bar` | intro.css:100 intro.css:101 | index.html:84 | intro.js:87 |
| `in-body` | intro.css:146 intro.css:198 intro.css:209 |  | intro.js:36 |
| `in-count` | intro.css:106 intro.css:107 intro.css:108 intro.css:110 intro.css:193 | index.html:83 | intro.js:87 |
| `in-cross` | intro.css:55 |  | intro.js:59 |
| `in-cross-a` | intro.css:56 |  | intro.js:59 |
| `in-cross-b` | intro.css:57 |  | intro.js:59 |
| `in-foot` | intro.css:102 intro.css:194 | index.html:85 |  |
| `in-go` | intro.css:158 intro.css:160 intro.css:161 intro.css:162 intro.css:173 intro.css:176 …+4 |  | intro.js:36 update.js:71 |
| `in-guest` | intro.css:158 intro.css:174 intro.css:175 intro.css:176 update.css:24 |  | intro.js:36 update.js:71 update.js:78 |
| `in-half` | intro.css:87 intro.css:191 intro.css:218 |  | intro.js:19 |
| `in-head` | intro.css:143 intro.css:144 intro.css:145 intro.css:208 |  | intro.js:36 |
| `in-host` | frame.css:115 |  | index.html:27 theme.js:17 |
| `in-hud` | intro.css:30 intro.css:217 |  | intro.js:59 |
| `in-latin` | intro.css:92 |  | intro.js:19 |
| `in-latin-thin` | intro.css:93 |  | intro.js:19 |
| `in-load` | intro.css:99 intro.css:109 | index.html:82 |  |
| `in-logo` | intro.css:78 intro.css:182 intro.css:190 intro.css:197 |  | intro.js:19 |
| `in-lower` | intro.css:95 intro.css:220 |  | intro.js:19 |
| `in-note` | intro.css:103 | index.html:86 | index.html:53 intro.js:88 |
| `in-plain` | intro.css:21 intro.css:22 intro.css:186 |  | intro.js:106 |
| `in-plate` | intro.css:88 intro.css:96 intro.css:221 |  | intro.js:19 |
| `in-plate-back` | intro.css:89 |  | intro.js:19 |
| `in-plate-dark` | intro.css:91 |  | intro.js:19 |
| `in-plate-word` | intro.css:90 |  | intro.js:19 |
| `in-retry` | intro.css:105 | index.html:88 |  |
| `in-side` | intro.css:45 intro.css:189 intro.css:207 |  | intro.js:59 |
| `in-skip` | intro.css:104 | index.html:87 | index.html:54 |
| `in-tag` | intro.css:31 intro.css:43 intro.css:44 intro.css:187 |  | intro.js:59 |
| `in-tap` | intro.css:114 intro.css:115 intro.css:116 intro.css:118 intro.css:119 intro.css:120 …+2 |  | intro.js:66 |
| `in-upper` | intro.css:94 intro.css:219 |  | intro.js:19 |
| `in-view` | intro.css:19 intro.css:21 intro.css:216 | index.html:81 | intro.js:59 intro.js:87 |
| `inventory-list` | style.css:291 ui.css:280 warehouse.css:53 warehouse.css:54 | index.html:374 |  |
| `is-active` | frame.css:132 frame.css:134 frame.css:253 frame.css:261 shell.css:141 shell.css:265 | index.html:117 | app.js:174 shell.js:88 |
| `is-aiming` | match.css:120 match.css:121 battle-fx.css:16 |  | match.js:31 match.js:42 battle.js:84 |
| `is-alert` | deck.css:29 |  | deck.js:87 deck.js:167 |
| `is-asking` | battle.css:114 battle.css:115 |  | board.js:57 |
| `is-at` | map.css:44 |  | map.js:47 |
| `is-attack` | battle.css:37 battle.css:38 battle.css:39 battle.css:40 battle.css:145 battle.css:146 …+2 |  | foe.js:19 |
| `is-aura` | battle.css:80 |  | board.js:13 |
| `is-away` | match.css:50 |  | pointer.js:28 pointer.js:48 |
| `is-back` | piece.css:100 |  | piece.js:32 |
| `is-bad` | parts.css:75 parts.css:76 shell.css:221 |  |  |
| `is-battle` | map.css:40 map.css:41 |  |  |
| `is-bind` | battle.css:84 |  |  |
| `is-block` | battle-fx.css:40 battle-fx.css:49 battle.css:41 card.css:82 parts.css:122 | index.html:63 index.html:64 index.html:82 index.html:83 | arena.js:55 |
| `is-blue` | parts.css:78 |  |  |
| `is-boss` | battle.css:32 frame.css:135 frame.css:136 |  | app.js:103 views.js:98 |
| `is-buff` | battle.css:42 |  |  |
| `is-build` | parts.css:152 parts.css:153 parts.css:154 parts.css:155 |  | ui-shared.js:95 ui-shared.js:98 |
| `is-burn` | battle-fx.css:42 battle-fx.css:50 battle.css:83 card.css:84 |  |  |
| `is-busy` | pages.css:23 parts.css:91 | index.html:113 |  |
| `is-choosing` | match.css:117 match.css:152 |  | match.js:67 match.js:154 battle.js:85 |
| `is-chosen` | deck.css:44 battle.css:133 |  | deck.js:65 deck.js:112 hand.js:57 |
| `is-closing` | shell.css:199 shell.css:200 shell.css:244 |  | sheet.js:65 |
| `is-coat` | parts.css:73 |  | match.js:210 versus.js:24 squad.js:65 |
| `is-coins` | lobby.css:64 |  | result.js:21 |
| `is-cost` | battle.css:122 card.css:78 card.css:79 |  | card.js:10 |
| `is-curse` | battle-fx.css:43 battle-fx.css:45 |  |  |
| `is-dark` | home-play.css:84 home-play.css:85 home-play.css:86 home-play.css:87 home-play.css:89 home-play.css:90 …+1 |  | guide.js:65 guide.js:66 guide.js:81 |
| `is-dead` | battle-fx.css:11 battle-fx.css:12 battle-fx.css:13 |  | foe.js:140 foe.js:141 foe.js:149 |
| `is-debuff` | battle.css:43 |  |  |
| `is-detail` | market.css:407 market.css:444 market.css:445 market.css:446 |  | market.js:478 market.js:616 market.js:623 market.js:909 |
| `is-done` | pages.css:66 lobby.css:39 pages.css:35 |  | home.js:49 lobby.js:35 ui-overview.js:91 |
| `is-down` | pages.css:4 piece.css:62 card.css:89 |  | arena.js:43 manual.js:59 piece.js:12 piece.js:44 result.js:15 result.js:16 …+1 |
| `is-dragging` | battle-fx.css:34 |  | hand.js:166 hand.js:205 |
| `is-duel` | home-play.css:21 home-play.css:54 home-play.css:66 |  |  |
| `is-eating` | pages.css:78 pages.css:79 |  | ui-inn.js:49 |
| `is-elite` | map.css:34 |  |  |
| `is-empty` | battle.css:106 lobby.css:49 lobby.css:50 squad.css:19 pages.css:67 pages.css:129 …+2 |  | board.js:38 lobby.js:64 squad.js:30 ui-inn.js:45 |
| `is-even` | frame.css:157 frame.css:214 |  | ui-friends.js:69 ui-process.js:57 |
| `is-event` | map.css:35 |  |  |
| `is-expedition` | home-play.css:27 home-play.css:52 home-play.css:57 home-play.css:67 |  |  |
| `is-faint` | parts.css:135 |  | ui-ranch.js:15 ui-ranch.js:36 |
| `is-flying` | battle-fx.css:55 |  | fx.js:96 |
| `is-foe` | match.css:43 match.css:60 match.css:175 piece.css:32 piece.css:37 piece.css:77 …+6 |  | piece.js:38 table-motion.js:28 table-motion.js:55 table-view.js:45 table-view.js:67 table-view.js:92 …+2 |
| `is-foe-turn` | battle.css:113 battle.css:131 |  | battle.js:133 board.js:62 board.js:66 |
| `is-foil` | parts.css:89 parts.css:90 parts.css:116 | index.html:113 | ui-inn.js:68 ui-process.js:28 |
| `is-fresh` | frame.css:148 frame.css:149 frame.css:150 shell.css:114 shell.css:115 shell.css:116 |  | app.js:26 app.js:32 library.js:63 library.js:80 lobby.js:71 map.js:90 …+5 |
| `is-full` | rooms.css:23 rooms.css:90 |  |  |
| `is-gain` | battle-fx.css:43 battle-fx.css:44 rooms.css:39 |  | rooms.js:71 rooms.js:88 |
| `is-ghost` | match.css:115 match.css:117 match.css:118 match.css:121 |  | match.js:32 match.js:47 table-motion.js:59 table-motion.js:90 table-motion.js:136 table-view.js:85 |
| `is-glyph` | piece.css:108 |  | rank.js:10 |
| `is-going` | map.css:42 |  | map.js:56 map.js:60 |
| `is-gold` | parts.css:77 |  |  |
| `is-gone` | battle-fx.css:9 |  | echo.js:85 foe.js:150 |
| `is-good` | parts.css:74 parts.css:76 shell.css:220 |  |  |
| `is-guarded` | battle.css:69 battle.css:98 |  | foe.js:56 |
| `is-heal` | battle-fx.css:41 battle.css:41 card.css:83 |  |  |
| `is-held` | battle.css:132 |  | hand.js:56 |
| `is-here` | sheets.css:28 |  | ui-modals.js:45 |
| `is-hinted` | match.css:131 |  | match.js:61 match.js:65 match.js:156 |
| `is-hit` | battle-fx.css:39 card.css:81 |  |  |
| `is-hot` | battle-fx.css:17 battle-fx.css:18 battle-fx.css:19 frame.css:114 home-play.css:48 home-play.css:68 | index.html:104 | battle.js:91 home-play.js:42 |
| `is-issue` | pages.css:25 parts.css:76 parts.css:147 parts.css:148 parts.css:149 |  |  |
| `is-kill` | battle-fx.css:24 |  | foe.js:104 |
| `is-landing` | match.css:116 |  | table-motion.js:65 table-motion.js:72 table-motion.js:93 table-motion.js:103 |
| `is-lifted` | battle.css:127 |  | hand.js:58 |
| `is-link` | piece.css:126 |  | versus.js:32 |
| `is-loading` | home-play.css:106 |  | play-frame.js:72 play-frame.js:86 |
| `is-locked` | pages.css:75 pages.css:76 pages.css:77 lobby.css:35 lobby.css:36 |  | home.js:50 lobby.js:35 |
| `is-loss` | rooms.css:40 |  | rooms.js:88 |
| `is-max` | market.css:211 market.css:219 market.css:222 market.css:223 market.css:468 |  | market.js:628 market.js:792 market.js:891 |
| `is-me` | match.css:59 piece.css:30 piece.css:31 parts.css:110 |  | piece.js:37 rank.js:13 table-view.js:45 table-view.js:66 library.js:75 |
| `is-mine` | match.css:44 match.css:47 match.css:48 match.css:49 match.css:50 match.css:51 …+1 |  | match.js:58 pointer.js:9 table-motion.js:28 table-motion.js:55 table-view.js:45 table-view.js:92 …+1 |
| `is-missing` | piece.css:104 |  | versus.js:31 |
| `is-next` | pages.css:68 pages.css:69 |  | home.js:50 |
| `is-noise` | battle.css:43 |  |  |
| `is-odds` | rooms.css:41 |  | rooms.js:92 |
| `is-off` | deck.css:41 deck.css:42 deck.css:43 deck.css:46 battle.css:128 battle.css:129 …+2 |  | deck.js:65 deck.js:113 hand.js:72 hand.js:127 |
| `is-on` | deck.css:61 match.css:135 piece.css:125 battle-fx.css:29 lobby.css:37 rooms.css:77 …+12 |  | deck.js:98 deck.js:123 deck.js:194 table-motion.js:41 table-motion.js:49 versus.js:29 …+15 |
| `is-open` | map.css:28 map.css:39 map.css:40 map.css:41 map.css:46 map.css:47 …+3 |  | map.js:37 map.js:47 map.js:68 map.js:91 map.js:92 app.js:216 …+1 |
| `is-out` | frame.css:204 shell.css:222 |  | app.js:51 sheet.js:136 |
| `is-pack` | parts.css:168 parts.css:169 |  | art-assets.js:32 |
| `is-pair` | frame.css:124 frame.css:125 rooms.css:43 rooms.css:44 rooms.css:45 rooms.css:46 …+2 |  | rooms.js:71 views.js:22 views.js:59 |
| `is-passive` | battle.css:80 |  | foe.js:88 foe.js:89 |
| `is-past` | map.css:43 map.css:46 map.css:47 |  | map.js:47 |
| `is-phase` | battle-fx.css:66 battle-fx.css:79 |  | foe.js:137 |
| `is-photo` | piece.css:107 |  | rank.js:9 table-view.js:32 |
| `is-picked` | match.css:48 match.css:49 |  | match.js:60 match.js:156 |
| `is-picking` | battle.css:132 battle.css:133 |  | hand.js:264 |
| `is-pink` | parts.css:79 |  |  |
| `is-plain` | pages.css:130 |  | manual.js:122 |
| `is-playing` | match.css:22 |  | match.js:255 match.js:283 |
| `is-poster` | parts.css:121 parts.css:160 | index.html:62 index.html:81 |  |
| `is-power` | card.css:24 squad.css:27 |  |  |
| `is-prize` | pages.css:24 |  | arena.js:15 |
| `is-raw` | pages.css:121 pages.css:122 pages.css:123 |  | ui-process.js:43 |
| `is-ready` | battle-fx.css:8 pages.css:24 parts.css:74 parts.css:75 parts.css:141 parts.css:142 …+2 |  | echo.js:72 |
| `is-refined` | card.css:106 |  | card.js:31 |
| `is-regen` | battle.css:81 |  |  |
| `is-relics` | library.css:6 library.css:32 rooms.css:79 rooms.css:80 rooms.css:81 rooms.css:82 …+10 |  | offer.js:28 |
| `is-rest` | map.css:37 |  |  |
| `is-result` | lobby.css:54 lobby.css:55 lobby.css:56 lobby.css:57 lobby.css:81 lobby.css:83 …+4 |  | result.js:35 |
| `is-row` | parts.css:123 |  | rank.js:47 rank.js:48 library.js:82 |
| `is-shade` | rooms.css:25 |  |  |
| `is-shop` | map.css:36 |  |  |
| `is-short` | rooms.css:56 pages.css:97 parts.css:192 |  | rooms.js:22 ui-inn.js:81 ui-shared.js:126 ui-shared.js:127 |
| `is-signature` | battle-fx.css:65 battle-fx.css:78 card.css:105 squad.css:28 |  | card.js:31 player.js:102 squad.js:55 |
| `is-skill` | card.css:23 |  |  |
| `is-sold` | rooms.css:57 rooms.css:58 |  | rooms.js:21 rooms.js:26 rooms.js:28 rooms.js:30 rooms.js:33 |
| `is-stopped` | battle.css:109 |  | battle.js:134 |
| `is-strength` | battle.css:80 |  |  |
| `is-thorns` | battle.css:82 |  |  |
| `is-tight` | battle.css:125 battle.css:126 |  | hand.js:49 |
| `is-tinted` | pages.css:136 |  | manual.js:51 |
| `is-top` | pages.css:120 |  | rank.js:13 rank.js:14 |
| `is-twin` | rooms.css:26 rooms.css:27 |  |  |
| `is-unknown` | card.css:108 card.css:109 library.css:15 library.css:16 library.css:17 library.css:18 |  | library.js:18 library.js:21 library.js:24 |
| `is-up` | pages.css:3 piece.css:61 card.css:88 |  | arena.js:43 manual.js:58 piece.js:12 piece.js:43 result.js:15 result.js:16 …+1 |
| `is-vulnerable` | battle.css:84 |  |  |
| `is-walked` | map.css:27 |  | map.js:37 |
| `is-weak` | battle.css:84 |  |  |
| `is-wide` | frame.css:156 frame.css:214 pages.css:6 sheets.css:5 sheets.css:40 shell.css:190 …+1 |  | ui-modals.js:13 ui-modals.js:14 ui-overview.js:117 sheet.js:35 |
| `is-win` | match.css:191 |  | result.js:32 |
| `is-word` | battle-fx.css:43 |  |  |
| `kind-activity` | style.css:254 |  |  |
| `kind-announce` | style.css:252 |  |  |
| `kind-update` | style.css:253 |  |  |
| `lack` | draw.css:93 draw.css:94 |  | app.js:712 |
| `level-cells` | parts.css:182 parts.css:183 parts.css:184 |  | ui-shared.js:132 |
| `link-btn` | intro.css:178 market.css:417 style.css:218 style.css:226 ui.css:26 ui.css:27 …+1 | index.html:162 index.html:170 index.html:178 index.html:186 index.html:350 | intro.js:36 |
| `live` | card-viewer.css:45 draw.css:64 |  | card-viewer.js:295 draw-stage.js:16 draw-stage.js:40 card.js:21 |
| `locked` | style.css:830 style.css:831 style.css:834 |  | app.js:960 lobby.js:36 rooms.js:94 rooms.js:95 ui-farm.js:68 ui-shared.js:98 …+1 |
| `main` | card-viewer.css:97 |  | intro-shader.js:2 intro-shader.js:11 market.js:21 market.js:125 market.js:437 market.js:767 …+16 |
| `market-view` | market.css:4 market.css:19 market.css:26 market.css:27 market.css:358 market.css:376 …+10 | index.html:231 |  |
| `me` | market.css:348 |  | app.js:138 app.js:1009 app.js:1033 app.js:1043 app.js:1105 app.js:1147 …+46 |
| `me-card` | ui.css:250 ui.css:251 ui.css:254 ui.css:256 ui.css:257 | index.html:398 |  |
| `me-delete` | ui.css:275 ui.css:276 | index.html:427 |  |
| `me-exit` | ui.css:271 | index.html:425 |  |
| `me-face` | ui.css:372 ui.css:373 ui.css:374 ui.css:375 ui.css:376 | index.html:399 |  |
| `me-id` |  | index.html:401 |  |
| `me-list` | ui.css:262 | index.html:409 index.html:416 |  |
| `me-logout` | ui.css:272 ui.css:273 ui.css:274 | index.html:426 |  |
| `me-row` | ui.css:263 ui.css:264 ui.css:265 ui.css:266 ui.css:267 ui.css:268 …+2 | index.html:410 index.html:411 index.html:412 index.html:413 index.html:414 index.html:417 …+2 |  |
| `me-stats` | ui.css:9 ui.css:259 ui.css:260 ui.css:261 | index.html:407 |  |
| `me-value` | ui.css:268 | index.html:410 index.html:411 index.html:413 index.html:423 | quality.js:42 update.js:49 |
| `me-view` | ui.css:249 | index.html:397 |  |
| `merchant` | sheets.css:23 sheets.css:24 sheets.css:25 sheets.css:26 sheets.css:27 sheets.css:28 |  | engine-state.js:769 engine-state.js:770 ui-modals.js:37 ui-modals.js:45 |
| `mix` | draw.css:37 |  | app.js:624 intro-shader.js:11 pass-effects.js:3 pass-effects.js:21 pass-glow.js:6 pass-glow.js:72 …+8 |
| `mk-account` | market.css:284 market.css:285 market.css:286 market.css:433 market.css:434 | index.html:353 |  |
| `mk-back` | market.css:121 market.css:123 market.css:219 market.css:448 | index.html:255 |  |
| `mk-bg-down` | market.css:276 |  |  |
| `mk-bg-up` | market.css:275 | index.html:312 index.html:337 |  |
| `mk-board` | market.css:53 market.css:407 | index.html:233 |  |
| `mk-board-bar` | market.css:77 market.css:420 | index.html:235 |  |
| `mk-box` | market.css:234 | index.html:300 index.html:310 |  |
| `mk-breadth` | market.css:72 market.css:73 market.css:74 market.css:75 |  | market.js:166 |
| `mk-brief` | market.css:54 market.css:70 market.css:418 market.css:419 | index.html:234 |  |
| `mk-brief-change` | market.css:71 |  | market.js:166 |
| `mk-brief-foot` | market.css:76 |  | market.js:166 |
| `mk-cells` | market.css:309 market.css:310 market.css:311 market.css:435 market.css:436 market.css:437 …+1 |  | market.js:384 |
| `mk-chart` | market.css:179 market.css:180 market.css:223 market.css:465 | index.html:271 |  |
| `mk-chips` | market.css:37 market.css:38 market.css:49 market.css:50 market.css:287 market.css:421 | index.html:236 index.html:354 |  |
| `mk-code` | market.css:120 | index.html:257 |  |
| `mk-cols` | market.css:78 market.css:79 market.css:80 market.css:81 market.css:82 market.css:83 …+5 | index.html:243 |  |
| `mk-crowd` | market.css:204 market.css:205 market.css:206 | index.html:275 |  |
| `mk-crowd-bar` | market.css:207 market.css:208 market.css:209 market.css:473 | index.html:275 |  |
| `mk-danger` | market.css:31 |  | market.js:403 market.js:426 market.js:428 |
| `mk-down` | market.css:29 ui.css:194 |  | market-chart.js:132 |
| `mk-empty` | market.css:33 |  | market.js:191 market.js:318 market.js:418 market.js:425 market.js:438 market.js:457 …+1 |
| `mk-estimate` | market.css:266 market.css:267 market.css:268 market.css:269 market.css:270 market.css:271 …+1 | index.html:311 index.html:336 |  |
| `mk-feed` | market.css:298 market.css:316 market.css:330 market.css:331 market.css:332 |  | market.js:439 |
| `mk-feed-tag` | market.css:332 market.css:334 |  | market.js:439 |
| `mk-flash` | market.css:352 market.css:353 market.css:472 | index.html:358 |  |
| `mk-flat` | market.css:30 |  | market.js:428 |
| `mk-form` | market.css:234 market.css:240 market.css:398 | index.html:295 index.html:314 |  |
| `mk-frames` | market.css:154 market.css:156 market.css:168 market.css:170 market.css:171 market.css:458 …+1 | index.html:266 |  |
| `mk-hot` | market.css:32 market.css:152 |  | market.js:166 market.js:171 market.js:260 |
| `mk-indicators` | market.css:154 market.css:156 market.css:168 market.css:172 market.css:173 market.css:174 …+7 | index.html:267 |  |
| `mk-input` | market.css:237 market.css:238 market.css:239 market.css:251 market.css:252 | index.html:302 index.html:320 |  |
| `mk-kind-earnings` | market.css:335 |  |  |
| `mk-kind-liq` | market.css:335 |  |  |
| `mk-kind-macro` | market.css:338 |  |  |
| `mk-kind-review` | market.css:338 |  |  |
| `mk-kind-rumor` | market.css:335 |  |  |
| `mk-kind-split` | market.css:338 |  |  |
| `mk-label` | market.css:236 | index.html:301 index.html:319 index.html:327 | market.js:315 |
| `mk-last` | market.css:130 market.css:452 | index.html:261 |  |
| `mk-legend` | market.css:181 market.css:182 | index.html:270 |  |
| `mk-link` | market.css:301 market.css:302 |  | market.js:383 |
| `mk-list` | market.css:288 market.css:432 | index.html:355 |  |
| `mk-main` | market.css:117 market.css:211 market.css:219 market.css:222 market.css:223 market.css:407 …+2 | index.html:253 | market.js:66 |
| `mk-max` | market.css:176 market.css:177 market.css:464 |  | market.js:748 |
| `mk-mine` | market.css:210 market.css:219 market.css:466 market.css:467 | index.html:276 |  |
| `mk-modes` | market.css:231 market.css:232 market.css:233 | index.html:291 |  |
| `mk-more` | market.css:262 market.css:263 | index.html:329 |  |
| `mk-note` | market.css:34 |  | market.js:426 market.js:437 market.js:460 |
| `mk-only-phone` | market.css:226 market.css:406 | index.html:345 |  |
| `mk-pair` | market.css:264 market.css:265 | index.html:331 |  |
| `mk-panel` | market.css:279 market.css:287 market.css:407 | index.html:342 |  |
| `mk-panel-body` | market.css:407 | index.html:352 |  |
| `mk-price` | market.css:131 market.css:453 | index.html:261 | market.js:236 |
| `mk-quote` | market.css:129 market.css:451 | index.html:260 |  |
| `mk-rank` | market.css:342 market.css:343 market.css:344 market.css:345 market.css:346 market.css:347 …+1 |  | market.js:458 |
| `mk-ranks` | market.css:341 market.css:441 |  | market.js:460 |
| `mk-readout` | market.css:203 | index.html:273 |  |
| `mk-row` | market.css:289 market.css:298 |  | market.js:390 market.js:401 market.js:413 market.js:426 market.js:447 |
| `mk-row-actions` | market.css:312 market.css:439 market.css:440 |  | market.js:390 market.js:401 |
| `mk-row-detail` | market.css:315 |  | market.js:426 market.js:447 |
| `mk-row-main` | market.css:300 |  | market.js:390 market.js:401 market.js:413 market.js:426 market.js:447 |
| `mk-row-net` | market.css:306 market.css:307 market.css:308 market.css:314 |  | market.js:385 market.js:401 market.js:402 market.js:413 market.js:426 market.js:447 |
| `mk-row-slim` | market.css:313 market.css:314 |  | market.js:426 market.js:447 |
| `mk-rules` | market.css:351 |  | market.js:731 |
| `mk-seg` | market.css:253 market.css:254 market.css:255 market.css:256 market.css:257 market.css:397 | index.html:296 index.html:303 index.html:315 index.html:321 index.html:328 | market.js:315 |
| `mk-sheet-backdrop` | market.css:226 market.css:375 market.css:376 | index.html:283 |  |
| `mk-sheet-head` | market.css:226 market.css:395 market.css:396 | index.html:287 |  |
| `mk-side` | market.css:303 |  | market.js:381 market.js:382 |
| `mk-side-long` | market.css:304 |  |  |
| `mk-side-short` | market.css:305 |  |  |
| `mk-sides` | market.css:258 market.css:259 market.css:260 market.css:261 | index.html:296 index.html:315 |  |
| `mk-spark` | market.css:110 market.css:111 market.css:112 |  | market.js:185 |
| `mk-stage` | market.css:178 market.css:222 | index.html:269 |  |
| `mk-star` | market.css:121 market.css:124 market.css:125 market.css:126 market.css:127 market.css:128 | index.html:258 |  |
| `mk-stats` | market.css:132 market.css:133 market.css:134 market.css:454 market.css:455 market.css:456 | index.html:262 |  |
| `mk-submit` | market.css:272 market.css:273 market.css:274 | index.html:312 index.html:337 | market.js:312 market.js:362 |
| `mk-symbol` | market.css:88 market.css:103 market.css:104 market.css:105 market.css:106 market.css:107 …+6 |  | market.js:185 market.js:192 |
| `mk-symbol-change` | market.css:114 market.css:428 market.css:429 market.css:430 market.css:431 |  | market.js:185 |
| `mk-symbol-name` | market.css:108 market.css:109 |  | market.js:185 |
| `mk-symbol-price` | market.css:113 |  | market.js:185 |
| `mk-symbols` | market.css:87 | index.html:249 |  |
| `mk-tabs` | market.css:280 market.css:281 market.css:282 market.css:283 market.css:415 market.css:416 …+1 | index.html:343 |  |
| `mk-ticker` | market.css:135 market.css:149 market.css:150 market.css:151 market.css:152 market.css:219 | index.html:264 |  |
| `mk-ticket` | market.css:230 market.css:377 market.css:394 market.css:405 market.css:473 | index.html:286 |  |
| `mk-tip` | market.css:183 market.css:196 market.css:197 market.css:198 market.css:199 market.css:200 …+2 | index.html:272 |  |
| `mk-title` | market.css:118 market.css:119 market.css:449 market.css:450 | index.html:254 |  |
| `mk-tools` | market.css:153 market.css:457 | index.html:265 |  |
| `mk-trade-bar` | market.css:226 market.css:363 market.css:374 market.css:407 market.css:446 market.css:447 | index.html:279 |  |
| `mk-up` | market.css:28 ui.css:193 |  | market-chart.js:132 |
| `mk-wait` | market.css:308 |  | market.js:402 market.js:413 |
| `mk-zoom` | market.css:175 market.css:462 |  | market.js:749 |
| `modal` | style.css:401 style.css:660 ui.css:365 update.css:4 update.css:5 update.css:6 | index.html:433 |  |
| `modal-actions` | style.css:424 style.css:670 style.css:855 warehouse.css:113 warehouse.css:114 |  | app.js:1161 app.js:1286 app.js:1457 app.js:1535 app.js:1553 guide.js:29 …+5 |
| `modal-card` | style.css:389 style.css:411 style.css:661 ui.css:358 update.css:3 | index.html:434 |  |
| `modal-head` | style.css:422 style.css:423 style.css:667 style.css:668 ui.css:6 update.css:4 …+1 | index.html:435 |  |
| `modal-note` | style.css:425 style.css:669 ui.css:360 ui.css:390 |  | app.js:1161 app.js:1286 app.js:1457 app.js:1535 app.js:1553 guide.js:29 …+5 |
| `muted` | style.css:201 | index.html:164 index.html:223 index.html:369 index.html:386 | app.js:990 home.js:106 home.js:116 market-chart.js:132 |
| `notice-date` | style.css:256 style.css:287 ui.css:227 |  | guide.js:40 guide.js:91 |
| `notice-list` | style.css:227 | index.html:180 |  |
| `notice-panel` | ui.css:134 | index.html:175 |  |
| `notice-row` | style.css:228 style.css:242 style.css:243 style.css:389 ui.css:225 |  | guide.js:91 |
| `notice-tag` | style.css:244 style.css:252 style.css:253 style.css:254 |  | guide.js:40 guide.js:91 |
| `notice-title` | style.css:255 ui.css:226 |  | guide.js:91 |
| `odds-note` | style.css:448 ui.css:362 |  | app.js:1535 |
| `odds-table` | style.css:444 style.css:445 style.css:446 style.css:447 |  | app.js:1535 |
| `on` | market.css:353 market.css:472 reveal.css:62 reveal.css:73 |  | hud.js:12 squad.js:30 squad.js:31 squad.js:89 foley.js:53 foley.js:112 …+7 |
| `one` | reveal.css:129 |  | reveal.js:302 |
| `open` | style.css:148 |  | app.js:536 app.js:971 home.js:52 map.js:48 market.js:20 market.js:125 …+5 |
| `opened` | reveal.css:141 reveal.css:142 reveal.css:143 reveal.css:145 reveal.css:152 reveal.css:153 …+2 |  | reveal.js:342 reveal.js:343 |
| `panel` | draw.css:97 draw.css:139 parts.css:56 parts.css:205 market.css:26 market.css:53 …+14 | index.html:147 index.html:159 index.html:167 index.html:175 index.html:183 index.html:219 …+9 | ui-farm.js:81 ui-friends.js:69 ui-inn.js:67 ui-inn.js:75 ui-inn.js:95 ui-process.js:57 …+4 |
| `panel-actions` | parts.css:60 |  | ui-shared.js:64 ui-shared.js:65 |
| `panel-head` | draw.css:98 draw.css:140 parts.css:57 parts.css:58 parts.css:206 parts.css:207 …+5 | index.html:160 index.html:168 index.html:176 index.html:184 index.html:220 index.html:366 …+1 | ui-shared.js:64 |
| `panel-meta` | parts.css:59 |  | ui-shared.js:64 ui-shared.js:65 |
| `panel-text` | parts.css:61 |  | ui-friends.js:76 |
| `pass-tile` | style.css:311 style.css:312 style.css:313 style.css:314 style.css:315 style.css:316 …+18 |  | app.js:727 app.js:1683 app.js:1688 warehouse.js:191 warehouse.js:195 |
| `pf-face` | ui.css:378 ui.css:379 ui.css:380 ui.css:381 |  | profile-edit.js:88 profile-edit.js:104 |
| `pf-file` | ui.css:387 |  | profile-edit.js:88 profile-edit.js:114 profile-edit.js:121 |
| `pf-form` | ui.css:377 ui.css:390 ui.css:391 |  | profile-edit.js:88 |
| `pf-name` | ui.css:388 ui.css:389 |  | profile-edit.js:88 |
| `pf-pick` | ui.css:384 ui.css:385 ui.css:386 |  | profile-edit.js:88 |
| `pf-zoom` | ui.css:382 ui.css:383 |  | profile-edit.js:88 profile-edit.js:105 profile-edit.js:130 profile-edit.js:140 |
| `pick` | parts.css:103 parts.css:104 parts.css:105 parts.css:106 parts.css:107 parts.css:108 …+3 |  | app.js:828 app.js:1702 deck.js:194 battle.js:208 views.js:30 ui-farm.js:68 …+1 |
| `pick-art` | parts.css:111 parts.css:210 |  | ui-farm.js:68 ui-farm.js:69 ui-ranch.js:63 ui-ranch.js:66 |
| `pick-row` | parts.css:101 parts.css:102 parts.css:208 |  | ui-farm.js:80 ui-ranch.js:78 |
| `pl-bar` | parts.css:114 parts.css:115 parts.css:116 |  | deck.js:96 deck.js:216 |
| `pl-brand` | shell.css:76 shell.css:77 shell.css:78 shell.css:79 shell.css:80 shell.css:81 …+6 | index.html:47 index.html:66 |  |
| `pl-coins` | shell.css:84 shell.css:95 shell.css:235 shell.css:236 shell.css:237 | index.html:53 index.html:72 |  |
| `pl-cols` | parts.css:56 parts.css:143 parts.css:158 |  | lobby.js:72 |
| `pl-dot` | parts.css:79 |  |  |
| `pl-empty` | parts.css:128 parts.css:129 parts.css:130 parts.css:131 |  | app.js:48 arena.js:68 deck.js:216 rank.js:30 rank.js:41 app.js:181 …+5 |
| `pl-icon` | deck.css:57 match.css:127 pages.css:65 pages.css:94 piece.css:76 battle-fx.css:38 …+43 | index.html:48 index.html:55 index.html:67 index.html:91 index.html:92 index.html:93 | icons.js:47 relic-icons.js:44 icons.js:37 |
| `pl-keys` | parts.css:135 parts.css:136 parts.css:137 parts.css:139 |  | manual.js:112 rules.js:17 |
| `pl-panel` | pages.css:112 library.css:24 parts.css:50 parts.css:155 |  | app.js:48 arena.js:32 arena.js:35 arena.js:43 arena.js:68 home.js:61 …+8 |
| `pl-panel-head` | pages.css:43 parts.css:51 parts.css:52 parts.css:53 parts.css:54 parts.css:156 …+1 |  | arena.js:32 arena.js:35 home.js:61 rank.js:47 library.js:91 lobby.js:45 …+2 |
| `pl-poster` | match.css:190 match.css:191 match.css:200 pages.css:29 pages.css:30 parts.css:5 …+7 |  | arena.js:21 home.js:16 result.js:35 versus.js:59 |
| `pl-poster-cast` | match.css:200 match.css:201 pages.css:29 pages.css:30 pages.css:85 pages.css:147 …+9 |  | arena.js:21 home.js:16 result.js:35 versus.js:59 |
| `pl-poster-copy` | pages.css:83 parts.css:18 parts.css:147 |  | arena.js:21 home.js:16 result.js:35 versus.js:59 |
| `pl-poster-foot` | match.css:194 match.css:195 match.css:196 match.css:197 pages.css:36 parts.css:38 …+9 |  | arena.js:21 home.js:16 result.js:35 lobby.js:16 |
| `pl-price` | pages.css:20 pages.css:64 parts.css:82 parts.css:83 |  | arena.js:109 home.js:7 result.js:12 result.js:13 result.js:15 versus.js:134 |
| `pl-row` | rooms.css:60 parts.css:88 parts.css:101 parts.css:110 |  | rank.js:13 hud.js:12 hud.js:15 library.js:75 rooms.js:30 views.js:100 |
| `pl-row-art` | match.css:27 match.css:214 pages.css:20 piece.css:107 piece.css:108 parts.css:104 …+1 |  | piece.js:49 rank.js:9 rank.js:10 table-view.js:32 table-view.js:34 |
| `pl-row-copy` | parts.css:106 parts.css:107 parts.css:108 parts.css:109 |  | arena.js:43 rank.js:13 rank.js:19 hud.js:12 hud.js:15 library.js:75 |
| `pl-row-no` | pages.css:120 pages.css:123 parts.css:102 |  | rank.js:13 rank.js:19 library.js:75 |
| `pl-rows` | parts.css:87 |  | rank.js:29 hud.js:15 library.js:90 library.js:91 library.js:92 rooms.js:30 …+1 |
| `pl-scrim` | shell.css:176 shell.css:199 shell.css:242 |  | pointer.js:117 battle.js:286 sheet.js:34 |
| `pl-sheet` | shell.css:177 shell.css:190 shell.css:200 shell.css:243 shell.css:244 |  | sheet.js:35 |
| `pl-sheet-body` | shell.css:196 shell.css:247 shell.css:248 |  | sheet.js:35 sheet.js:42 |
| `pl-sheet-close` | shell.css:194 shell.css:195 shell.css:246 |  | sheet.js:37 |
| `pl-sheet-foot` | shell.css:197 shell.css:198 shell.css:249 |  | sheet.js:35 sheet.js:43 |
| `pl-sheet-head` | shell.css:191 shell.css:192 shell.css:193 shell.css:245 |  | sheet.js:35 sheet.js:53 |
| `pl-skel` | pages.css:124 parts.css:120 parts.css:121 parts.css:122 parts.css:123 parts.css:159 …+1 | index.html:62 index.html:63 index.html:64 index.html:81 index.html:82 index.html:83 | arena.js:55 rank.js:47 rank.js:48 library.js:82 |
| `pl-stack` | parts.css:57 parts.css:158 |  |  |
| `pl-stage` | match.css:22 pages.css:116 pages.css:117 pages.css:118 pages.css:121 frame.css:33 …+8 | index.html:61 index.html:80 | library.js:63 library.js:80 lobby.js:71 map.js:90 offer.js:63 result.js:33 …+2 |
| `pl-stamp` | frame.css:65 frame.css:160 parts.css:46 |  | arena.js:21 home.js:16 result.js:35 fx.js:114 fx.js:115 hud.js:83 …+4 |
| `pl-tab` | shell.css:139 shell.css:140 shell.css:141 shell.css:264 shell.css:265 | index.html:91 index.html:92 index.html:93 | app.js:19 shell.js:120 |
| `pl-tabs` | match.css:22 frame.css:32 shell.css:121 shell.css:131 shell.css:138 shell.css:240 …+2 | index.html:66 index.html:89 | app.js:17 |
| `pl-tag` | match.css:33 pages.css:89 pages.css:108 squad.css:36 parts.css:61 parts.css:72 …+4 |  | arena.js:43 arena.js:45 match.js:210 match.js:215 table-view.js:37 versus.js:24 …+4 |
| `pl-text` | parts.css:55 |  | lesson.js:86 sheet.js:107 |
| `pl-toast` | shell.css:211 shell.css:220 shell.css:221 shell.css:222 |  | sheet.js:131 |
| `pl-toasts` | shell.css:210 shell.css:267 |  | sheet.js:16 sheet.js:126 |
| `pl-top` | match.css:22 frame.css:32 shell.css:63 shell.css:227 | index.html:46 index.html:65 |  |
| `pl-top-btn` | match.css:34 shell.css:96 shell.css:107 | index.html:54 index.html:57 index.html:73 index.html:74 | table-view.js:44 table-view.js:45 shell.js:120 |
| `pl-top-right` | shell.css:83 shell.css:234 | index.html:52 index.html:71 |  |
| `play-card` | home-play.css:7 home-play.css:20 home-play.css:21 home-play.css:27 home-play.css:34 home-play.css:48 …+4 |  | home-play.js:21 |
| `play-card-cast` | home-play.css:49 home-play.css:51 home-play.css:52 home-play.css:64 home-play.css:65 home-play.css:74 …+1 |  | home-play.js:21 |
| `play-card-line` | home-play.css:35 home-play.css:63 |  | home-play.js:21 home-play.js:41 |
| `play-card-print` | home-play.css:53 home-play.css:54 home-play.css:55 home-play.css:57 home-play.css:66 home-play.css:67 …+1 |  | home-play.js:21 |
| `play-cover` | home-play.css:110 home-play.css:111 home-play.css:112 home-play.css:113 home-play.css:114 home-play.css:115 …+13 |  | play-frame.js:29 |
| `play-frame` | home-play.css:105 home-play.css:106 |  |  |
| `play-open` | home-play.css:106 home-play.css:107 home-play.css:112 |  |  |
| `player-line` | style.css:342 ui.css:253 | index.html:403 |  |
| `poster` | parts.css:12 parts.css:45 parts.css:46 parts.css:195 parts.css:197 parts.css:198 |  | ui-friends.js:69 ui-overview.js:117 ui-shared.js:53 |
| `poster-cast` | parts.css:26 parts.css:29 parts.css:30 parts.css:199 |  | ui-shared.js:53 |
| `poster-copy` | parts.css:43 parts.css:196 |  | ui-shared.js:53 |
| `poster-duty` | parts.css:31 parts.css:201 |  | ui-shared.js:53 |
| `poster-foot` | parts.css:47 parts.css:48 parts.css:49 parts.css:50 parts.css:51 parts.css:202 …+2 |  | ui-shared.js:53 |
| `poster-print` | parts.css:26 parts.css:28 parts.css:199 parts.css:200 |  | ui-shared.js:53 |
| `poster-tag` | parts.css:44 |  | ui-shared.js:53 |
| `poster-xp` | parts.css:52 |  | ui-shared.js:59 |
| `price` | pages.css:75 parts.css:83 parts.css:84 parts.css:85 parts.css:107 parts.css:174 |  | rooms.js:22 rooms.js:26 rooms.js:28 rooms.js:30 rooms.js:48 rooms.js:56 …+21 |
| `primary` | frame.css:185 frame.css:188 shell.css:168 shell.css:172 style.css:65 style.css:71 …+2 | index.html:281 index.html:406 index.html:456 | app.js:814 app.js:828 app.js:990 app.js:1161 app.js:1457 app.js:1553 …+42 |
| `prism` | reveal.css:25 reveal.css:48 reveal.css:96 ui.css:223 ui.css:290 ui.css:298 …+3 |  | card-viewer.js:159 pass-glow.js:6 pass-traits.js:15 pass-traits.js:19 |
| `quality-list` | ui.css:329 ui.css:330 ui.css:341 ui.css:342 ui.css:343 |  | quality.js:50 quality.js:53 |
| `r-common` | reveal.css:75 reveal.css:76 |  |  |
| `r-epic` | reveal.css:78 reveal.css:142 ui.css:303 ui.css:320 |  |  |
| `r-legendary` | reveal.css:79 reveal.css:81 reveal.css:91 reveal.css:143 reveal.css:164 ui.css:303 …+2 |  |  |
| `r-rare` | reveal.css:77 reveal.css:141 |  |  |
| `r-ultimate` | reveal.css:24 reveal.css:80 reveal.css:81 reveal.css:91 reveal.css:94 reveal.css:143 …+7 |  | warehouse.js:13 |
| `recover-form` | style.css:854 style.css:855 |  | app.js:1161 |
| `rest` | reveal.css:74 reveal.css:75 |  | rooms.js:78 reveal.js:132 |
| `result-grid` | style.css:291 ui.css:280 | index.html:227 |  |
| `row` | pages.css:121 pages.css:122 pages.css:123 parts.css:161 parts.css:162 parts.css:163 …+1 |  | deck.js:198 rank.js:13 library.js:75 ui-friends.js:28 ui-friends.js:68 ui-friends.js:83 …+8 |
| `row-actions` | pages.css:122 parts.css:173 parts.css:175 |  | ui-friends.js:28 ui-modals.js:28 ui-modals.js:40 ui-process.js:43 |
| `row-art` | parts.css:166 parts.css:167 |  | ui-modals.js:28 ui-modals.js:40 ui-process.js:32 ui-process.js:43 |
| `row-copy` | parts.css:170 parts.css:171 parts.css:172 parts.css:173 parts.css:174 |  | ui-friends.js:28 ui-friends.js:83 ui-modals.js:28 ui-modals.js:40 ui-process.js:32 ui-process.js:43 |
| `row-no` | parts.css:165 |  | ui-process.js:32 |
| `row-time` | parts.css:176 |  | ui-friends.js:83 ui-process.js:32 |
| `rows` | parts.css:161 parts.css:163 parts.css:164 sheets.css:26 |  | app.js:1457 app.js:1535 match.js:215 rooms.js:30 ui-friends.js:68 ui-friends.js:89 …+13 |
| `rule-group` | style.css:427 style.css:671 |  | app.js:990 app.js:1457 |
| `rule-group-title` | style.css:428 style.css:672 ui.css:362 |  | app.js:1457 |
| `rule-hint` | style.css:442 style.css:676 ui.css:362 |  | app.js:1457 |
| `rule-label` | style.css:430 style.css:674 |  | app.js:1452 app.js:1457 |
| `rule-row` | style.css:429 style.css:431 style.css:441 style.css:673 style.css:675 ui.css:360 |  | app.js:990 app.js:1452 app.js:1457 warehouse.js:124 warehouse.js:127 |
| `running-line` | pages.css:52 pages.css:53 |  | ui-process.js:25 |
| `rv` | reveal.css:4 reveal.css:18 reveal.css:19 reveal.css:20 reveal.css:21 reveal.css:22 …+6 |  | app.js:1796 app.js:1891 reveal.js:30 |
| `rv-aura` | reveal.css:72 reveal.css:73 reveal.css:74 reveal.css:75 reveal.css:76 reveal.css:77 …+8 |  | reveal.js:103 reveal.js:109 reveal.js:132 reveal.js:181 reveal.js:215 |
| `rv-bar` | reveal.css:26 reveal.css:29 reveal.css:30 reveal.css:31 reveal.css:32 reveal.css:178 |  | reveal.js:35 reveal.js:57 |
| `rv-foot` | reveal.css:26 reveal.css:43 reveal.css:179 |  | reveal.js:35 |
| `rv-hint` | reveal.css:100 reveal.css:101 reveal.css:102 reveal.css:103 |  | reveal.js:103 reveal.js:110 |
| `rv-next` | reveal.css:52 reveal.css:54 reveal.css:180 |  | reveal.js:35 reveal.js:52 |
| `rv-skip` | reveal.css:34 |  | app.js:1799 reveal.js:35 reveal.js:51 |
| `rv-sound` | reveal.css:34 reveal.css:36 |  | reveal.js:35 reveal.js:64 |
| `rv-spot` | reveal.css:158 reveal.css:159 reveal.css:160 |  | reveal.js:302 reveal.js:311 |
| `rv-stage` | reveal.css:42 |  | reveal.js:35 reveal.js:49 |
| `rv-tally` | reveal.css:26 reveal.css:37 reveal.css:38 reveal.css:39 reveal.css:40 reveal.css:41 |  | reveal.js:35 reveal.js:55 |
| `rv-tip` | reveal.css:32 reveal.css:44 reveal.css:45 reveal.css:46 reveal.css:48 reveal.css:50 |  | reveal.js:35 reveal.js:61 |
| `rv-track` | reveal.css:58 reveal.css:59 reveal.css:60 reveal.css:61 reveal.css:62 reveal.css:63 …+3 |  | reveal.js:35 reveal.js:50 |
| `rv-view` | reveal.css:69 reveal.css:70 reveal.css:71 |  | reveal.js:103 reveal.js:108 |
| `rv-wall` | reveal.css:107 reveal.css:128 reveal.css:129 reveal.css:131 reveal.css:132 |  | reveal.js:302 reveal.js:310 |
| `s-1` | reveal.css:18 ui.css:216 ui.css:283 ui.css:291 |  |  |
| `s-2` | reveal.css:19 ui.css:217 ui.css:284 ui.css:292 |  |  |
| `s-3` | reveal.css:20 ui.css:218 ui.css:285 ui.css:293 |  | icons.js:30 |
| `s-4` | reveal.css:21 ui.css:219 ui.css:286 ui.css:294 |  |  |
| `s-5` | reveal.css:22 ui.css:220 ui.css:287 ui.css:295 |  |  |
| `s-6` | reveal.css:23 ui.css:221 ui.css:288 ui.css:296 |  |  |
| `scrim` | sheets.css:3 sheets.css:6 sheets.css:39 |  | ui-modals.js:13 |
| `secondary` | showcase.css:36 |  | showcase.js:68 |
| `select-label` | style.css:38 style.css:324 style.css:325 style.css:481 style.css:482 | index.html:388 |  |
| `serve` | pages.css:82 pages.css:83 pages.css:84 pages.css:85 pages.css:86 pages.css:87 …+1 |  | ui-inn.js:26 |
| `serve-art` | pages.css:88 |  | ui-inn.js:26 ui-inn.js:27 |
| `serves` | pages.css:80 pages.css:81 pages.css:127 |  | ui-inn.js:38 |
| `sheet` | sheets.css:4 sheets.css:5 sheets.css:6 sheets.css:40 |  | ui-modals.js:13 pass-effects.js:21 pass-letters.js:29 |
| `sheet-body` | sheets.css:16 sheets.css:43 |  | ui-modals.js:13 |
| `sheet-close` | sheets.css:14 sheets.css:15 sheets.css:42 |  | ui-modals.js:13 |
| `sheet-head` | sheets.css:10 sheets.css:11 sheets.css:12 sheets.css:13 sheets.css:41 |  | ui-modals.js:13 |
| `sheet-note` | sheets.css:17 |  | ui-modals.js:56 ui-modals.js:77 |
| `sheet-open` | market.css:376 market.css:394 |  | market.js:367 market.js:890 |
| `shift` | pages.css:57 pages.css:58 pages.css:59 pages.css:60 pages.css:124 parts.css:58 …+1 |  | table-motion.js:29 table-motion.js:129 ui-inn.js:67 ui-inn.js:75 |
| `shift-count` | pages.css:61 pages.css:62 |  | ui-inn.js:67 |
| `show` | reveal.css:159 reveal.css:160 |  | ui-modals.js:56 pass-effects.js:21 reveal.js:321 reveal.js:333 reveal.js:336 reveal.js:396 |
| `showcase-action` | style.css:707 style.css:719 style.css:720 |  | app.js:814 app.js:828 app.js:837 |
| `showcase-actions` | showcase.css:34 style.css:706 |  | app.js:814 app.js:828 showcase.js:68 |
| `showcase-art` | showcase.css:24 showcase.css:25 showcase.css:26 |  | showcase.js:68 showcase.js:81 |
| `showcase-auto-btn` | style.css:737 |  | app.js:873 |
| `showcase-brand` | showcase.css:13 showcase.css:14 | showcase.html:15 |  |
| `showcase-button` | showcase.css:35 showcase.css:36 |  | showcase.js:68 |
| `showcase-card` | showcase.css:21 showcase.css:22 showcase.css:30 style.css:721 style.css:732 style.css:733 |  | app.js:828 showcase.js:68 |
| `showcase-content` | showcase.css:17 | showcase.html:19 |  |
| `showcase-copy` | style.css:699 style.css:702 |  | app.js:814 app.js:828 |
| `showcase-details` | showcase.css:31 showcase.css:32 showcase.css:33 |  | showcase.js:68 |
| `showcase-empty` | style.css:734 style.css:837 |  | app.js:814 |
| `showcase-error` | showcase.css:18 showcase.css:20 |  | showcase.js:19 |
| `showcase-kicker` | showcase.css:27 style.css:700 |  | app.js:814 app.js:828 showcase.js:68 |
| `showcase-label` | showcase.css:16 | showcase.html:17 |  |
| `showcase-loading` | showcase.css:18 | showcase.html:20 |  |
| `showcase-mark` | showcase.css:15 | showcase.html:16 |  |
| `showcase-meta` | style.css:703 style.css:704 style.css:705 ui.css:300 |  | app.js:828 |
| `showcase-option` | style.css:749 style.css:763 style.css:770 |  | app.js:849 |
| `showcase-option-art` | style.css:764 style.css:765 style.css:843 |  | app.js:849 |
| `showcase-option-info` | style.css:766 style.css:767 style.css:768 |  | app.js:849 |
| `showcase-option-mark` | style.css:769 style.css:770 |  | app.js:849 |
| `showcase-owner` | style.css:700 |  | app.js:828 |
| `showcase-panel` | style.css:686 style.css:697 style.css:836 ui.css:300 |  | app.js:814 app.js:828 |
| `showcase-picker-head` | style.css:735 style.css:736 |  | app.js:873 |
| `showcase-picker-list` | style.css:748 style.css:840 |  | app.js:873 |
| `showcase-shell` | showcase.css:12 | showcase.html:14 |  |
| `side` | frame.css:158 frame.css:232 |  | deck.js:51 deck.js:197 manual.js:49 piece.js:23 piece.js:32 table-motion.js:27 …+20 |
| `small` | frame.css:183 shell.css:166 style.css:74 |  | app.js:849 app.js:990 app.js:1286 card-viewer.js:141 card-viewer.js:166 card-viewer.js:184 …+103 |
| `spot-card` | reveal.css:46 reveal.css:48 reveal.css:50 reveal.css:94 reveal.css:96 reveal.css:161 …+3 |  | reveal.js:330 |
| `spot-face` | reveal.css:162 reveal.css:163 |  | reveal.js:330 |
| `stack` | frame.css:158 frame.css:232 |  | ui-friends.js:69 ui-process.js:57 warehouse.js:55 warehouse.js:156 |
| `stacked` | warehouse.css:73 warehouse.css:74 |  | app.js:727 |
| `success` | style.css:467 |  | app.js:572 app.js:1006 app.js:1209 app.js:1250 app.js:1315 app.js:1339 …+9 |
| `tab-bar` | frame.css:119 frame.css:210 frame.css:240 intro.css:225 ui.css:33 ui.css:56 …+2 | index.html:115 index.html:125 | app.js:1849 app.js:171 |
| `tab-glide` | frame.css:135 frame.css:142 frame.css:254 frame.css:262 ui.css:52 ui.css:53 …+4 | index.html:116 | motion.js:33 |
| `tab-link` | frame.css:129 frame.css:130 frame.css:131 frame.css:132 frame.css:133 frame.css:134 …+21 | index.html:117 index.html:118 index.html:119 index.html:120 index.html:121 index.html:122 …+5 | app.js:83 app.js:172 |
| `tab-quotes` | market.css:407 |  | market.js:479 |
| `tag` | parts.css:63 parts.css:74 parts.css:75 parts.css:76 parts.css:77 parts.css:78 …+2 |  | piece.js:23 card.js:37 rooms.js:26 ui-inn.js:49 ui-inn.js:54 ui-inn.js:81 …+4 |
| `tag-new` | style.css:300 ui.css:23 warehouse.css:56 warehouse.css:58 |  | app.js:727 app.js:728 |
| `tags` | parts.css:80 parts.css:81 |  | card.js:21 ui-modals.js:28 ui-process.js:25 ui-process.js:32 ui-process.js:43 |
| `task` | pages.css:28 pages.css:29 pages.css:35 |  | ui-overview.js:90 ui-overview.js:91 |
| `task-bonus` | pages.css:37 pages.css:38 pages.css:39 |  | ui-overview.js:101 |
| `task-copy` | pages.css:30 pages.css:31 pages.css:32 |  | ui-overview.js:91 |
| `task-got` | pages.css:36 |  | ui-overview.js:89 |
| `task-list` | pages.css:27 |  | ui-overview.js:101 |
| `task-side` | pages.css:33 pages.css:34 |  | ui-overview.js:91 |
| `theme-dark` | intro.css:18 intro.css:74 intro.css:124 intro.css:161 market.css:19 style.css:493 …+10 |  | app.js:486 |
| `theme-light` | intro.css:74 |  | app.js:487 |
| `theme-switch` | style.css:343 style.css:365 style.css:366 ui.css:24 | index.html:419 |  |
| `theme-switch-thumb` | style.css:354 style.css:366 ui.css:24 | index.html:420 |  |
| `theme-wash` | style.css:367 style.css:375 | index.html:463 |  |
| `tile-count` | warehouse.css:59 |  | app.js:727 app.js:728 |
| `tile-finish` | style.css:319 warehouse.css:56 warehouse.css:58 |  | app.js:728 |
| `tile-serial` | style.css:318 |  | app.js:727 |
| `tile-sold` | style.css:320 |  | app.js:727 app.js:728 |
| `toast` | frame.css:193 frame.css:204 style.css:450 style.css:466 style.css:467 ui.css:85 …+1 | index.html:461 | app.js:276 app.js:46 |
| `toast-root` | frame.css:192 frame.css:255 | index.html:126 |  |
| `top-badge` | frame.css:101 frame.css:113 frame.css:114 | index.html:101 index.html:104 |  |
| `top-btn` | frame.css:89 frame.css:99 frame.css:100 frame.css:227 frame.css:228 | index.html:100 index.html:103 index.html:106 index.html:107 |  |
| `topbar` | frame.css:55 frame.css:217 intro.css:224 style.css:85 style.css:389 style.css:470 …+7 | index.html:92 index.html:94 |  |
| `topbar-left` | style.css:97 style.css:471 style.css:638 style.css:650 | index.html:95 |  |
| `topbar-right` | frame.css:75 frame.css:223 style.css:97 style.css:104 style.css:471 style.css:495 …+2 | index.html:98 index.html:105 |  |
| `unit` | parts.css:117 parts.css:118 parts.css:119 parts.css:131 parts.css:132 parts.css:141 …+14 |  | ui-overview.js:73 ui-shared.js:80 ui-shared.js:95 ui-shared.js:98 |
| `unit-art` | parts.css:126 parts.css:128 parts.css:129 parts.css:131 parts.css:133 parts.css:134 …+3 |  | ui-farm.js:39 ui-farm.js:52 ui-friends.js:35 ui-friends.js:43 ui-live.js:40 ui-ranch.js:15 …+3 |
| `unit-building` | parts.css:156 parts.css:157 |  | ui-shared.js:94 |
| `unit-clear` | parts.css:123 parts.css:124 parts.css:125 |  | ui-shared.js:80 ui-shared.js:82 |
| `unit-copy` | parts.css:136 parts.css:137 parts.css:138 parts.css:139 |  | ui-shared.js:80 |
| `unit-no` | pages.css:66 parts.css:122 |  | ui-inn.js:44 ui-shared.js:80 |
| `unit-scene` | parts.css:118 parts.css:120 parts.css:121 parts.css:132 parts.css:142 parts.css:148 …+3 |  | ui-shared.js:80 |
| `unit-wait` | parts.css:140 |  | ui-friends.js:37 ui-friends.js:38 ui-friends.js:39 ui-friends.js:40 |
| `units` | parts.css:115 parts.css:116 parts.css:211 parts.css:212 |  | ui-farm.js:82 ui-friends.js:56 ui-ranch.js:80 |
| `up` | update.css:2 update.css:3 update.css:4 update.css:5 update.css:6 |  | ui-shared.js:121 ui-shared.js:129 ui-shared.js:131 home.js:14 market-chart.js:15 market.js:166 …+3 |
| `up-actions` | update.css:23 update.css:24 update.css:25 |  | update.js:71 |
| `up-actor` | update.css:11 update.css:40 |  | update.js:71 |
| `up-body` | update.css:17 update.css:18 |  | update.js:71 |
| `up-fine` | update.css:22 |  | update.js:94 update.js:100 update.js:119 |
| `up-hero` | update.css:8 update.css:9 update.css:10 update.css:34 update.css:40 |  | update.js:71 |
| `up-kicker` | update.css:13 |  | update.js:71 |
| `up-notes` | update.css:19 update.css:20 update.css:21 update.css:37 |  | update.js:100 |
| `up-text` | update.css:12 update.css:35 |  | update.js:71 |
| `up-version` | update.css:14 update.css:15 update.css:36 |  | update.js:71 |
| `upgrade-need` | parts.css:190 parts.css:191 parts.css:192 |  | ui-shared.js:120 ui-shared.js:121 ui-shared.js:126 |
| `view` | intro.css:226 style.css:184 ui.css:117 | index.html:134 index.html:192 index.html:231 index.html:361 index.html:378 index.html:397 | app.js:828 app.js:1701 lesson.js:85 table-view.js:45 ui-shared.js:50 home-play.js:21 …+4 |
| `view-draw` | draw.css:4 draw.css:131 draw.css:153 |  | app.js:1074 app.js:1111 |
| `warn` | frame.css:186 frame.css:188 |  | ui-farm.js:47 ui-overview.js:21 ui-overview.js:38 ui-overview.js:63 ui-ranch.js:21 |
| `wh-bar` | warehouse.css:2 | index.html:373 |  |
| `wh-chip` | warehouse.css:5 warehouse.css:21 warehouse.css:22 warehouse.css:23 warehouse.css:24 warehouse.css:25 |  | warehouse.js:52 |
| `wh-chips` | warehouse.css:3 warehouse.css:4 |  | warehouse.js:55 |
| `wh-copies` | warehouse.css:104 |  | warehouse.js:156 |
| `wh-copy` | warehouse.css:85 warehouse.css:100 warehouse.css:102 warehouse.css:105 warehouse.css:106 warehouse.css:107 …+2 |  | warehouse.js:149 |
| `wh-open` | warehouse.css:45 warehouse.css:46 warehouse.css:47 | index.html:371 |  |
| `wh-pick` | warehouse.css:28 warehouse.css:41 |  | warehouse.js:54 warehouse.js:55 |
| `wh-row` | warehouse.css:85 warehouse.css:99 warehouse.css:100 warehouse.css:102 |  | warehouse.js:126 |
| `wh-rows` | warehouse.css:84 |  | warehouse.js:124 warehouse.js:156 |
| `wh-stack` | warehouse.css:42 warehouse.css:43 |  | warehouse.js:55 |
| `wh-tidy` | warehouse.css:113 warehouse.css:114 |  | warehouse.js:118 warehouse.js:156 |
| `wh-tools` | warehouse.css:27 warehouse.css:112 |  | warehouse.js:55 |
| `wide` | frame.css:184 market.css:438 shell.css:167 style.css:75 |  | ui-farm.js:41 ui-farm.js:46 ui-farm.js:47 ui-farm.js:48 ui-friends.js:41 ui-modals.js:13 …+16 |
| `will-flip` | match.css:123 match.css:124 match.css:125 |  | match.js:33 match.js:49 |
| `word` | update.css:15 |  | deck.js:19 deck.js:20 piece.js:17 card.js:10 foe.js:146 pass-letters.js:29 …+2 |
| `working` | update.css:27 update.css:28 update.css:40 |  | update.js:105 update.js:146 |
| `workspace` | frame.css:146 frame.css:147 frame.css:148 frame.css:149 frame.css:150 frame.css:230 …+1 | index.html:113 | app.js:33 |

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
| `--accent` | theme.css:54 @`:root, body.theme-dark, [data…`<br>theme.css:84 @`body` | 98 |
| `--accent-ink` | theme.css:55 @`:root, body.theme-dark, [data…`<br>theme.css:85 @`body` | 21 |
| `--actor` | **未定义** | 2 |
| `--after` | battle.css:64 @`.ex-hp` | 1 |
| `--art` | **未定义** | 1 |
| `--at` | **未定义** | 2 |
| `--back` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--backdrop` | theme.css:63 @`:root, body.theme-dark, [data…`<br>theme.css:93 @`body` | 6 |
| `--bad` | shell.css:26 @`body`<br>shell.css:40 @`[data-theme="dark"] body` | 4 |
| `--badge` | **未定义** | 1 |
| `--bar` | match.css:62 @`.du-tug`<br>match.css:182 @`.du-tug` | 4 |
| `--bg` | gallery.css:2 @`:root`<br>theme.css:46 @`:root, body.theme-dark, [data…`<br>theme.css:76 @`body` | 18 |
| `--blue` | viewer.css:15 @`:root`<br>viewer.css:15 @`:root` | 0 |
| `--btn-bg` | theme.css:58 @`:root, body.theme-dark, [data…`<br>theme.css:88 @`body` | 8 |
| `--btn-border` | theme.css:60 @`:root, body.theme-dark, [data…`<br>theme.css:90 @`body` | 26 |
| `--btn-hover` | theme.css:59 @`:root, body.theme-dark, [data…`<br>theme.css:89 @`body` | 16 |
| `--btn-text` | theme.css:61 @`:root, body.theme-dark, [data…`<br>theme.css:91 @`body` | 3 |
| `--button` | showcase.css:6 @`:root`<br>showcase.css:8 @`:root` | 2 |
| `--card` | match.css:163 @`.du-match` | 2 |
| `--coat` | draw.css:22 @`.draw-pool`<br>match.css:190 @`.du-result .pl-poster`<br>match.css:191 @`.du-result.is-win .pl-poster`<br>parts.css:5 @`[data-page="overview"]`<br>parts.css:6 @`[data-page="farm"]`<br>…共 14 处 | 20 |
| `--coat-deep` | shell.css:15 @`[data-mode="duel"]`<br>shell.css:20 @`[data-mode="expedition"]` | 2 |
| `--coat-ink` | shell.css:14 @`[data-mode="duel"]`<br>shell.css:19 @`[data-mode="expedition"]` | 9 |
| `--cols` | reveal.css:108 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall.one`<br>reveal.css:131 @`.rv-wall`<br>reveal.css:132 @`.rv-wall.few` | 4 |
| `--count` | **未定义** | 4 |
| `--d` | deck.css:14 @`.du-cost` | 3 |
| `--danger` | theme.css:56 @`:root, body.theme-dark, [data…`<br>theme.css:86 @`body` | 17 |
| `--display` | theme.css:35 @`:root` | 92 |
| `--done` | **未定义** | 2 |
| `--down` | **未定义** | 1 |
| `--edge-bottom` | frame.css:9 @`:root`<br>shell.css:8 @`:root` | 14 |
| `--edge-top` | frame.css:8 @`:root`<br>shell.css:7 @`:root` | 12 |
| `--ex-block` | frame.css:14 @`body`<br>frame.css:25 @`[data-theme="dark"] body` | 0 |
| `--ex-burn` | frame.css:16 @`body`<br>frame.css:27 @`[data-theme="dark"] body` | 0 |
| `--ex-gold` | frame.css:17 @`body`<br>frame.css:28 @`[data-theme="dark"] body` | 4 |
| `--ex-heal` | frame.css:15 @`body`<br>frame.css:26 @`[data-theme="dark"] body` | 1 |
| `--ex-hit` | frame.css:13 @`body`<br>frame.css:24 @`[data-theme="dark"] body` | 5 |
| `--ex-ink` | frame.css:21 @`body` | 6 |
| `--ex-paper` | frame.css:20 @`body` | 3 |
| `--ex-violet` | frame.css:18 @`body`<br>frame.css:29 @`[data-theme="dark"] body` | 1 |
| `--face` | parts.css:5 @`[data-page="overview"]`<br>parts.css:6 @`[data-page="farm"]`<br>parts.css:7 @`[data-page="ranch"]`<br>parts.css:8 @`[data-page="process"]`<br>parts.css:9 @`[data-page="inn"]`<br>…共 6 处 | 1 |
| `--faint` | viewer.css:7 @`:root`<br>viewer.css:7 @`:root`<br>theme.css:53 @`:root, body.theme-dark, [data…`<br>theme.css:83 @`body` | 44 |
| `--fall` | ui.css:195 @`body.game-open`<br>ui.css:196 @`body.game-open.theme-dark` | 1 |
| `--field-bg` | theme.css:57 @`:root, body.theme-dark, [data…`<br>theme.css:87 @`body` | 60 |
| `--flat` | **未定义** | 1 |
| `--foe` | piece.css:7 @`[data-mode="duel"]` | 9 |
| `--foe-dark` | piece.css:8 @`[data-mode="duel"]` | 2 |
| `--foe-ink` | piece.css:9 @`[data-mode="duel"]` | 2 |
| `--foil` | theme.css:34 @`:root` | 16 |
| `--g` | reveal.css:18 @`.rv .s-1`<br>reveal.css:19 @`.rv .s-2`<br>reveal.css:20 @`.rv .s-3`<br>reveal.css:21 @`.rv .s-4`<br>reveal.css:22 @`.rv .s-5`<br>…共 8 处 | 14 |
| `--gap` | match.css:4 @`.du-match`<br>match.css:162 @`.du-match` | 2 |
| `--glow` | style.css:687 @`.showcase-panel` | 3 |
| `--go` | frame.css:14 @`body`<br>frame.css:29 @`[data-theme="dark"] body`<br>ui.css:102 @`html[data-go]`<br>ui.css:103 @`html[data-go="next"]`<br>ui.css:104 @`html[data-go="prev"]` | 10 |
| `--go-ink` | frame.css:15 @`body`<br>frame.css:30 @`[data-theme="dark"] body` | 1 |
| `--gold` | gallery.css:5 @`:root`<br>viewer.css:8 @`:root`<br>viewer.css:8 @`:root` | 25 |
| `--gold-ink` | viewer.css:10 @`:root`<br>viewer.css:10 @`:root` | 0 |
| `--gold-soft` | viewer.css:9 @`:root`<br>viewer.css:9 @`:root` | 4 |
| `--good` | shell.css:24 @`body`<br>shell.css:38 @`[data-theme="dark"] body` | 2 |
| `--good-ink` | shell.css:25 @`body`<br>shell.css:39 @`[data-theme="dark"] body` | 3 |
| `--gx` | reveal.css:111 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:131 @`.rv-wall` | 3 |
| `--gy` | reveal.css:112 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:131 @`.rv-wall`<br>reveal.css:132 @`.rv-wall.few` | 2 |
| `--h` | piece.css:48 @`.du-edge` | 4 |
| `--hand` | battle.css:3 @`.ex-battle`<br>battle.css:141 @`.ex-battle`<br>battle.css:153 @`.ex-battle` | 1 |
| `--hi` | reveal.css:84 @`.rv-aura::before` | 1 |
| `--holo` | viewer.css:13 @`:root`<br>viewer.css:13 @`:root` | 0 |
| `--holo-pink` | viewer.css:14 @`:root`<br>viewer.css:14 @`:root` | 0 |
| `--hp` | battle.css:64 @`.ex-hp` | 1 |
| `--i` | **未定义** | 1 |
| `--in-amber` | intro.css:6 @`.entry`<br>update.css:2 @`.up` | 12 |
| `--in-ease` | intro.css:7 @`.entry` | 8 |
| `--in-ink` | intro.css:5 @`.entry`<br>intro.css:18 @`.theme-dark .entry` | 3 |
| `--in-paper` | intro.css:4 @`.entry`<br>intro.css:18 @`.theme-dark .entry` | 2 |
| `--in-rise` | intro.css:227 @`.arriving` | 3 |
| `--ink` | offline.html:8 @`:root`<br>offline.html:9 @`:root`<br>viewer.css:2 @`:root`<br>viewer.css:2 @`:root`<br>pages.css:85 @`.du-meet .pl-poster-cast`<br>…共 10 处 | 15 |
| `--k` | reveal.css:76 @`.rv-aura.r-common`<br>reveal.css:77 @`.rv-aura.r-rare`<br>reveal.css:78 @`.rv-aura.r-epic`<br>reveal.css:79 @`.rv-aura.r-legendary`<br>reveal.css:80 @`.rv-aura.r-ultimate` | 2 |
| `--key` | **未定义** | 1 |
| `--kind` | card.css:4 @`.ex-card`<br>card.css:22 @`.ex-card.is-attack`<br>card.css:23 @`.ex-card.is-skill`<br>card.css:24 @`.ex-card.is-power`<br>squad.css:25 @`.ex-brings button`<br>…共 7 处 | 4 |
| `--kind-soft` | card.css:5 @`.ex-card`<br>card.css:22 @`.ex-card.is-attack`<br>card.css:23 @`.ex-card.is-skill`<br>card.css:24 @`.ex-card.is-power` | 1 |
| `--lean` | pages.css:85 @`.du-meet .pl-poster-cast`<br>parts.css:27 @`.poster-print, .poster-cast`<br>parts.css:199 @`.poster-print, .poster-cast`<br>home-play.css:80 @`.guide-slide-cast`<br>home-play.css:82 @`.guide-slide-cast + .guide-sl…`<br>…共 8 处 | 11 |
| `--line` | gallery.css:4 @`:root`<br>viewer.css:11 @`:root`<br>viewer.css:11 @`:root`<br>showcase.css:6 @`:root`<br>showcase.css:8 @`:root`<br>…共 7 处 | 96 |
| `--line-soft` | viewer.css:12 @`:root`<br>viewer.css:12 @`:root`<br>theme.css:50 @`:root, body.theme-dark, [data…`<br>theme.css:80 @`body` | 32 |
| `--lo` | reveal.css:85 @`.rv-aura::before` | 1 |
| `--long` | **未定义** | 2 |
| `--main` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--me` | piece.css:5 @`[data-mode="duel"]` | 12 |
| `--me-ink` | piece.css:6 @`[data-mode="duel"]` | 2 |
| `--mk-down` | market.css:6 @`.market-view`<br>market.css:21 @`body.game-open.theme-dark .ma…` | 6 |
| `--mk-line-1` | market.css:7 @`.market-view`<br>market.css:22 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-line-2` | market.css:8 @`.market-view`<br>market.css:23 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-line-3` | market.css:9 @`.market-view`<br>market.css:24 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-up` | market.css:5 @`.market-view`<br>market.css:20 @`body.game-open.theme-dark .ma…` | 6 |
| `--muted` | gallery.css:7 @`:root`<br>viewer.css:6 @`:root`<br>viewer.css:6 @`:root`<br>showcase.css:6 @`:root`<br>showcase.css:8 @`:root`<br>…共 7 处 | 152 |
| `--n` | **未定义** | 2 |
| `--name` | reveal.css:113 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall.one` | 2 |
| `--navy` | viewer.css:3 @`:root`<br>viewer.css:3 @`:root` | 0 |
| `--on` | offline.html:8 @`:root`<br>offline.html:9 @`:root`<br>showcase.css:6 @`:root`<br>showcase.css:8 @`:root` | 2 |
| `--pack` | **未定义** | 1 |
| `--page` | showcase.css:6 @`:root`<br>showcase.css:8 @`:root` | 1 |
| `--panel` | gallery.css:3 @`:root`<br>viewer.css:4 @`:root`<br>viewer.css:4 @`:root`<br>theme.css:47 @`:root, body.theme-dark, [data…`<br>theme.css:77 @`body` | 56 |
| `--panel-2` | theme.css:48 @`:root, body.theme-dark, [data…`<br>theme.css:78 @`body` | 10 |
| `--paper` | gallery.css:6 @`:root`<br>viewer.css:5 @`:root`<br>viewer.css:5 @`:root` | 4 |
| `--print-narrow` | **未定义** | 1 |
| `--prism` | ui.css:290 @`.prism`<br>ui.css:298 @`.theme-dark .prism` | 1 |
| `--px` | reveal.css:110 @`.rv-wall`<br>reveal.css:131 @`.rv-wall` | 1 |
| `--rarity-ink` | ui.css:283 @`.s-1`<br>ui.css:284 @`.s-2`<br>ui.css:285 @`.s-3`<br>ui.css:286 @`.s-4`<br>ui.css:287 @`.s-5`<br>…共 16 处 | 5 |
| `--rarity-line` | ui.css:216 @`.s-1`<br>ui.css:217 @`.s-2`<br>ui.css:218 @`.s-3`<br>ui.css:219 @`.s-4`<br>ui.css:220 @`.s-5`<br>…共 8 处 | 10 |
| `--rays` | **未定义** | 2 |
| `--rise` | ui.css:195 @`body.game-open`<br>ui.css:196 @`body.game-open.theme-dark` | 1 |
| `--rows` | reveal.css:109 @`.rv-wall`<br>reveal.css:128 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall.one`<br>reveal.css:131 @`.rv-wall`<br>reveal.css:132 @`.rv-wall.few` | 2 |
| `--run` | **未定义** | 2 |
| `--seal` | theme.css:37 @`:root` | 5 |
| `--seal-ink` | theme.css:38 @`:root` | 5 |
| `--serif` | theme.css:36 @`:root` | 2 |
| `--shadow` | theme.css:62 @`:root, body.theme-dark, [data…`<br>theme.css:92 @`body` | 9 |
| `--sheen` | ui.css:304 @`.pass-tile:is(.r-epic, .r-leg…`<br>ui.css:314 @`.pass-tile.r-legendary .art::…`<br>ui.css:315 @`.pass-tile.r-ultimate .art::a…`<br>ui.css:316 @`.pass-tile.prism .art::after` | 1 |
| `--soft` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--spot` | card-viewer.css:3 @`.cv`<br>card-viewer.css:106 @`.cv` | 6 |
| `--stripe` | pages.css:85 @`.du-meet .pl-poster-cast`<br>parts.css:22 @`.pl-poster-cast`<br>parts.css:150 @`.pl-poster-cast` | 2 |
| `--t` | reveal.css:76 @`.rv-aura.r-common`<br>reveal.css:77 @`.rv-aura.r-rare`<br>reveal.css:78 @`.rv-aura.r-epic`<br>reveal.css:79 @`.rv-aura.r-legendary`<br>reveal.css:80 @`.rv-aura.r-ultimate` | 1 |
| `--tab-h` | frame.css:6 @`:root`<br>frame.css:239 @`:root`<br>frame.css:259 @`:root`<br>ui.css:4 @`:root`<br>ui.css:70 @`:root`<br>…共 6 处 | 4 |
| `--tall` | match.css:200 @`.du-result .pl-poster .pl-pos…`<br>pages.css:29 @`.pl-poster .pl-poster-cast`<br>pages.css:147 @`.du-today .pl-poster-cast` | 2 |
| `--text` | showcase.css:6 @`:root`<br>showcase.css:8 @`:root`<br>theme.css:51 @`:root, body.theme-dark, [data…`<br>theme.css:81 @`body` | 100 |
| `--tier` | **未定义** | 6 |
| `--title` | frame.css:12 @`body` | 6 |
| `--toast-bg` | theme.css:64 @`:root, body.theme-dark, [data…`<br>theme.css:94 @`body` | 4 |
| `--toast-border` | theme.css:65 @`:root, body.theme-dark, [data…`<br>theme.css:95 @`body` | 4 |
| `--toast-error-border` | theme.css:69 @`:root, body.theme-dark, [data…`<br>theme.css:99 @`body` | 2 |
| `--toast-error-text` | theme.css:70 @`:root, body.theme-dark, [data…`<br>theme.css:100 @`body` | 2 |
| `--toast-success-border` | theme.css:67 @`:root, body.theme-dark, [data…`<br>theme.css:97 @`body` | 2 |
| `--toast-success-text` | theme.css:68 @`:root, body.theme-dark, [data…`<br>theme.css:98 @`body` | 2 |
| `--toast-text` | theme.css:66 @`:root, body.theme-dark, [data…`<br>theme.css:96 @`body` | 3 |
| `--tone` | battle-fx.css:48 @`.ex-burst`<br>battle-fx.css:49 @`.ex-burst.is-block`<br>battle-fx.css:50 @`.ex-burst.is-burn`<br>map.css:30 @`.ex-node`<br>map.css:34 @`.ex-node.is-elite`<br>…共 12 处 | 9 |
| `--u` | deck.css:38 @`.du-tile .du-piece`<br>deck.css:82 @`.du-tile .du-piece`<br>piece.css:20 @`.du-piece` | 7 |
| `--up` | **未定义** | 1 |
| `--w` | piece.css:47 @`.du-edge`<br>reveal.css:115 @`.rv-wall` | 19 |
| `--warn` | frame.css:16 @`body` | 10 |
| `--warn-ink` | frame.css:17 @`body`<br>frame.css:31 @`[data-theme="dark"] body` | 2 |
| `--wide` | match.css:90 @`.du-board` | 2 |
| `--x` | battle.css:135 @`.ex-focus` | 2 |
| `--y` | **未定义** | 1 |
| `--zoom` | ui.css:102 @`html[data-go]`<br>ui.css:105 @`html[data-go="in"]`<br>ui.css:106 @`html[data-go="out"]` | 1 |

## 动画

| @keyframes | 定义 | 被使用（选择器@位置） |
|---|---|---|
| `cv-sheen` | card-viewer.css:51 | `.cv-poster::after`@card-viewer.css:50 |
| `cv-in` | card-viewer.css:139 | `.cv`@card-viewer.css:15<br>`.cv-share`@card-viewer.css:91 |
| `cv-rise` | card-viewer.css:140 | `.cv-poster`@card-viewer.css:48 |
| `cv-pop` | card-viewer.css:141 | `.cv-share-view canvas`@card-viewer.css:94 |
| `cv-hint` | card-viewer.css:142 | `.cv-hint`@card-viewer.css:52 |
| `du-hint` | match.css:132 | `.is-hinted::before`@match.css:131 |
| `du-slam` | match.css:193 | `.du-result h1`@match.css:192 |
| `ex-breathe` | map.css:49 | `.ex-node.is-open > i`@map.css:39<br>`.ex-boss.is-open`@map.css:48 |
| `ex-breathe-soft` | map.css:51 | `.ex-boss.is-open`@map.css:50 |
| `ex-step` | squad.css:20 | `.ex-slot img`@squad.css:16 |
| `rise` | frame.css:151 | `.workspace.is-fresh > *`@frame.css:148 |
| `toast-in` | frame.css:205 | `.toast`@frame.css:202 |
| `belt` | pages.css:51 | `.flow-belt`@pages.css:50 |
| `flow` | parts.css:92 | `.bar.is-busy`@parts.css:91 |
| `ripe` | parts.css:145 | `.unit.is-ready .unit-art`@parts.css:143 |
| `scrim-in` | sheets.css:7 | `.scrim`@sheets.css:3 |
| `sheet-side` | sheets.css:8 | `.sheet`@sheets.css:4 |
| `sheet-up` | sheets.css:9 | `.sheet, .sheet.is-wide`@sheets.css:40 |
| `in-blink` | intro.css:111 | `.in-note::before`@intro.css:103 |
| `in-breathe` | intro.css:121 | `[data-phase="title"] .in-tap span`@intro.css:120 |
| `in-melt` | intro.css:223 | `.in-away`@intro.css:215 |
| `in-from-top` | intro.css:228 | `.arriving .topbar`@intro.css:224 |
| `in-from-foot` | intro.css:229 | `.arriving .tab-bar`@intro.css:225<br>`.arriving .content > .view`@intro.css:226 |
| `mk-flash` | market.css:354 | `.mk-flash.on`@market.css:353 |
| `pl-breathe` | parts.css:124 | `.pl-skel`@parts.css:120 |
| `pl-rise` | shell.css:117 | `.pl-stage.is-fresh > *`@shell.css:114<br>`.pl-toast`@shell.css:218 |
| `pl-fade` | shell.css:201 | `.pl-scrim`@shell.css:176 |
| `pl-out` | shell.css:202 | `.pl-scrim.is-closing`@shell.css:199 |
| `pl-pop` | shell.css:203 | `.pl-sheet`@shell.css:188 |
| `pl-drop` | shell.css:204 | `.is-closing .pl-sheet`@shell.css:200 |
| `pl-up` | shell.css:205 | `.pl-sheet, .pl-sheet.is-wide`@shell.css:243 |
| `pl-down` | shell.css:206 | `.is-closing .pl-sheet`@shell.css:244 |
| `rv-in` | reveal.css:55 | `.rv`@reveal.css:16 |
| `rv-swipe` | reveal.css:104 | `.rv-hint i`@reveal.css:102 |
| `hb-pulse` | reveal.css:169 | `.rv-aura::before`@reveal.css:89 |
| `hb-spin` | reveal.css:170 | `:is(.rv-aura.r-legendary, .rv-aura.r-ul…`@reveal.css:91<br>`.spot-card:is(.r-legendary, .r-ultimate…`@reveal.css:164 |
| `hb-rise` | reveal.css:171 | `.opened .hb-face`@reveal.css:152 |
| `hb-pop` | reveal.css:172 | `.rv-track .on`@reveal.css:62<br>`.spot-card`@reveal.css:161 |
| `hb-strip` | reveal.css:173 | `.opened .hb-pack i:first-child`@reveal.css:155 |
| `hb-drop` | reveal.css:174 | `.opened .hb-pack`@reveal.css:154 |
| `theme-wash` | style.css:378 | `.theme-wash.active`@style.css:376 |
| `theme-pan` | style.css:383 | `.theme-wash.active`@style.css:376 |
| `confirmIn` | style.css:610 | `.draw-confirm-card`@draw.css:103 |
| `tab-pop` | ui.css:50 | `.tab-link.active .icon`@ui.css:49 |
| `toast-in` | ui.css:99 | `.toast`@frame.css:202<br>`.toast`@ui.css:98 |
| `page-out` | ui.css:114 | `html[data-go]::view-transition-old(page)`@ui.css:112 |
| `page-in` | ui.css:115 | `html[data-go]::view-transition-new(page)`@ui.css:113<br>`html[data-go] .content > .view`@ui.css:117 |
| `tile-sweep` | ui.css:321 | `.pass-tile:is(.r-epic, .r-legendary, .r…`@ui.css:311 |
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
| `deck.css` | `@media (max-width: 1000px)` | 1 | 63 |
| `deck.css` | `@media (max-width: 760px)` | 1 | 78 |
| `match.css` | `@media (max-width: 760px)` | 2 | 36 198 |
| `match.css` | `@media (min-width: 700px) and (orientation: landscape)` | 1 | 160 |
| `match.css` | `@media (min-width: 1001px)` | 1 | 180 |
| `match.css` | `@media (max-width: 380px)` | 1 | 218 |
| `pages.css` | `@media (max-width: 1000px)` | 1 | 138 |
| `pages.css` | `@media (max-width: 760px)` | 1 | 141 |
| `piece.css` | `@container (max-width: 92px)` | 1 | 79 |
| `piece.css` | `@container (max-width: 60px)` | 1 | 82 |
| `battle-fx.css` | `@media (max-width: 760px)` | 1 | 75 |
| `battle.css` | `@media (max-width: 760px)` | 1 | 140 |
| `battle.css` | `@media (max-width: 760px) and (max-height: 760px)` | 1 | 152 |
| `card.css` | `@container (min-aspect-ratio: 3 / 2)` | 1 | 37 |
| `card.css` | `@container (max-width: 135px)` | 1 | 92 |
| `card.css` | `@container (min-width: 136px)` | 1 | 96 |
| `frame.css` | `@media (max-width: 760px)` | 1 | 145 |
| `frame.css` | `@media (max-width: 380px)` | 1 | 156 |
| `library.css` | `@media (max-width: 760px)` | 1 | 30 |
| `lobby.css` | `@media (max-width: 760px)` | 1 | 66 |
| `map.css` | `@media (max-width: 1000px)` | 1 | 53 |
| `rooms.css` | `@media (max-width: 760px)` | 1 | 86 |
| `squad.css` | `@media (max-width: 1000px)` | 1 | 55 |
| `squad.css` | `@media (max-width: 760px)` | 1 | 58 |
| `squad.css` | `@media (max-width: 380px)` | 1 | 75 |
| `frame.css` | `@media (min-width: 901px) and (max-width: 1160px)` | 1 | 209 |
| `frame.css` | `@media (max-width: 1000px)` | 1 | 213 |
| `frame.css` | `@media (max-width: 760px)` | 1 | 216 |
| `frame.css` | `@media (max-width: 379px)` | 1 | 235 |
| `frame.css` | `@media (max-width: 900px)` | 1 | 238 |
| `frame.css` | `@media (max-width: 900px) and (max-height: 560px)` | 1 | 258 |
| `frame.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 264 |
| `pages.css` | `@media (max-width: 760px)` | 1 | 108 |
| `parts.css` | `@media (max-width: 760px)` | 1 | 194 |
| `sheets.css` | `@media (max-width: 760px)` | 1 | 38 |
| `home-play.css` | `@media (max-width: 760px)` | 3 | 59 95 122 |
| `home-play.css` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 | 70 |
| `intro.css` | `@media (min-aspect-ratio: 95/100)` | 1 | 181 |
| `intro.css` | `@media (max-aspect-ratio: 95/100)` | 1 | 185 |
| `intro.css` | `@media (min-width: 620px) and (max-aspect-ratio: 95/100)` | 1 | 200 |
| `intro.css` | `@media (max-height: 520px)` | 1 | 204 |
| `intro.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 230 |
| `market.css` | `@media (max-width: 1100px)` | 1 | 357 |
| `market.css` | `@media (max-width: 760px)` | 1 | 403 |
| `market.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 471 |
| `parts.css` | `@media (hover: hover) and (pointer: fine)` | 1 | 138 |
| `parts.css` | `@media (max-width: 1000px)` | 1 | 142 |
| `parts.css` | `@media (max-width: 760px)` | 1 | 145 |
| `shell.css` | `@media (max-width: 760px)` | 1 | 226 |
| `shell.css` | `@media (max-width: 900px)` | 1 | 251 |
| `shell.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 270 |
| `reveal.css` | `@container (max-aspect-ratio: 1/1)` | 1 | 130 |
| `reveal.css` | `@media (hover: hover)` | 1 | 144 |
| `reveal.css` | `@media (orientation: landscape) and (max-height: 520px)` | 1 | 177 |
| `showcase.css` | `@media (prefers-color-scheme: dark)` | 1 | 7 |
| `style.css` | `@media (max-width: 760px)` | 3 | 469 559 615 |
| `style.css` | `@media (max-width: 520px)` | 4 | 485 563 619 659 |
| `style.css` | `@media (max-height: 560px)` | 1 | 631 |
| `style.css` | `@media (max-width: 340px)` | 1 | 649 |
| `style.css` | `@media (max-width: 720px)` | 1 | 835 |
| `style.css` | `@media (max-width: 430px)` | 1 | 842 |
| `ui.css` | `@media (min-width: 761px)` | 1 | 55 |
| `ui.css` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 | 61 |
| `ui.css` | `@media (min-width: 761px) and (max-height: 560px)` | 1 | 66 |
| `ui.css` | `@media (max-width: 760px)` | 2 | 69 234 |
| `ui.css` | `@media (max-width: 760px) and (max-height: 560px)` | 1 | 90 |
| `ui.css` | `@supports not (view-transition-name: none)` | 1 | 116 |
| `ui.css` | `@media (max-width: 1000px)` | 1 | 231 |
| `ui.css` | `@media (max-width: 520px)` | 3 | 255 279 359 |
| `update.css` | `@media (max-height: 560px)` | 1 | 33 |
| `update.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 39 |
| `warehouse.css` | `@media (max-width: 520px)` | 1 | 111 |

