# 前端页面与清单

`public/_v024/minigames/pass/` 下的 HTML、图标与 PWA 清单。带 `id` 的元素、语义化区块都有条目；元素上的 class / data-* 见 [CSS 类索引](14-css-classes.md) 与 [交叉引用](13-xref.md)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/coin.svg`](#f-837682bcdb) | 12 | 1 | 缘元图标，圆形方孔的金币，主页和农庄共用。 |
| [`public/_v024/minigames/pass/duel/index.html`](#f-30b325e992) | 45 | 29 | 九宫对弈的网页，现在是占位：顶栏和骨架，只加载共用外壳 `play/shell.js`。平时由主站的 `play-frame.js` 嵌着显示，也能单独打开；`data-mode… |
| [`public/_v024/minigames/pass/expedition/index.html`](#f-91ca19ca5f) | 99 | 76 | 残响远征的网页骨架：顶栏、局内常驻条、主区域、战斗区、底部操作条、特效层和分页条，内容由 `js/app.js` 起头画。平时由主站的 `play-frame.js` 嵌着显示，… |
| [`public/_v024/minigames/pass/farm/index.html`](#f-9b1cdd7149) | 149 | 66 | 农庄页的骨架：先定明暗主题，再放顶栏、正文、导航和弹层容器，按顺序加载样式、数值、规则引擎和各页脚本。 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82) | 101 | 1 | 本目录各字体（Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC）的版权声明与 SIL Open Font License 1.1 授权文本… |
| [`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](#f-67bffa9f37) | 261 | 1 | 残响远征标题用的字体，思源黑体粗体的子集，由 `design/play/make-font.py` 生成。 |
| [`public/_v024/minigames/pass/fonts/print-latin.woff2`](#f-2b6f18994a) | 51 | 1 | 盒面与界面数字用的拉丁印刷体：Outfit 的可变字重子集，在 `ui.css` 里叫 `Pass Print`。 |
| [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](#f-4dd4c61e8b) | 22 | 1 | 盒面与挂绳用的窄体英文：Bebas Neue 的子集，在 `ui.css` 里叫 `Pass Narrow`。 |
| [`public/_v024/minigames/pass/fonts/print-sc.woff2`](#f-81ecbd5067) | 125 | 1 | 盒面汉字用的黑体：Noto Sans SC 的可变字重子集，在 `ui.css` 里叫 `Pass Print SC`。 |
| [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](#f-7398ebf86a) | 5 | 1 | 品牌名、登录标题和印章用的宋体：思源宋体粗体的子集，在 `ui.css` 里叫 `YYZ Serif`。 |
| [`public/_v024/minigames/pass/index.html`](#f-25dac52eed) | 467 | 195 | 主应用的单页骨架，线上由 nginx 在 `/_v024/minigames/pass/` 以 `Cache-Control: no-store` 提供。它静态声明了全部顶层区域… |
| [`public/_v024/minigames/pass/manifest.webmanifest`](#f-496277817a) | 13 | 14 | Web App Manifest（PWA 清单），由 `index.html` 的 `<link rel="manifest" href="./manifest.webmanif… |
| [`public/_v024/minigames/pass/play/demo.html`](#f-850d4d785a) | 98 | 43 | 外壳零件的样例页，给写玩法页面的人看骨架和用法；合并时会删掉，别处不要引用。 |
| [`public/_v024/minigames/pass/showcase.html`](#f-10efc68906) | 25 | 19 | 公开展示页骨架：打开 `showcase.html?u=<玩家号>` 查看某玩家的展示通行证，链接由 `app.js` 的 `copyShowcaseLink` 生成。引入 `s… |
| [`public/_v024/minigames/pass/vendor/three.LICENSE.txt`](#f-fceed44257) | 21 | 1 | three.js 的 MIT 许可证，分发库文件时需要保留。 |
| [`public/_v024/minigames/pass/vendor/three.core.min.js`](#f-35a5a5bf60) | 6 | 1 | three.js 0.180.0 的核心压缩文件，供 `three.module.min.js` 导入，由 `unbox.js` 间接使用。 |
| [`public/_v024/minigames/pass/vendor/three.module.min.js`](#f-dca4886b94) | 6 | 1 | three.js 0.180.0 的主模块压缩文件，由 `unbox.js` 按需导入，用于单抽的 3D 开盒。 |

## 逐文件索引

### `public/_v024/minigames/pass/coin.svg` <a id="f-837682bcdb"></a>

> 缘元图标，圆形方孔的金币，主页和农庄共用。

- 类型 svg · 12 行 · 1,245 字节 · blob `2446327af4` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-e91a071b87"></a>L1–12 | 文件 | `(整个文件)` | 缘元的图标：圆形方孔的金币，带亮边和内圈凹槽。主页和农庄的 `.coin-mark` 都用它。 |

### `public/_v024/minigames/pass/duel/index.html` <a id="f-30b325e992"></a>

> 九宫对弈的网页，现在是占位：顶栏和骨架，只加载共用外壳 `play/shell.js`。平时由主站的 `play-frame.js` 嵌着显示，也能单独打开；`data-mode` 决定底色。

- 类型 html · 45 行 · 2,206 字节 · blob `84ce9b15d6` · 解析：parse5 · 索引单元 29
- 被引用：[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65)、[`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158)、[`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2)、[`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26)、[`public/_v024/minigames/pass/play/parts.css`](05-frontend-css.md#f-9778f930b7)、[`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0)、[`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513)、[`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab)、[`public/_v024/minigames/pass/play/sound.js`](03-frontend-js.md#f-a0cf01c595)、[`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-70f91076de"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-2ee249fff7"></a>L2 | 结构 | `<html>` |  |
| <a id="u-f3799dd002"></a>L3 | 结构 | `<head>` |  |
| <a id="u-f224424234"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-210b8a21fb"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1, maximum-scale=1, user-…` |  |
| <a id="u-e76f177778"></a>L6 | head | `meta color-scheme=light dark` |  |
| <a id="u-1de9a74e3e"></a>L7 | head | `meta theme-color=#16191e` |  |
| <a id="u-fc3b569b4d"></a>L8 | head | `meta description=九宫对弈：三乘三的棋盘，用自己的通行证对决。` |  |
| <a id="u-9e9e35d132"></a>L9 | head | `link[rel=icon] ../favicon.png?v=20261229-85` |  |
| <a id="u-ba61726ed1"></a>L10 | head | `title: 九宫对弈` |  |
| <a id="u-107a7e7bf3"></a>L11 | script | `script ../play/theme.js?v=20261229-85` |  |
| <a id="u-1dc5e42622"></a>L12 | head | `link[rel=stylesheet] ../theme.css?v=20261229-85` |  |
| <a id="u-886dac4447"></a>L13 | head | `link[rel=stylesheet] ../play/shell.css?v=20261229-85` |  |
| <a id="u-10b98a6051"></a>L14 | head | `link[rel=stylesheet] ../play/parts.css?v=20261229-85` |  |
| <a id="u-a27009f9d3"></a>L15 | head | `link[rel=modulepreload] ../play/shell.js?v=20261229-85` |  |
| <a id="u-bf0d7051ba"></a>L16 | head | `link[rel=modulepreload] ../play/host.js?v=20261229-85` |  |
| <a id="u-d06e4380e0"></a>L17 | head | `link[rel=modulepreload] ../play/net.js?v=20261229-85` |  |
| <a id="u-320a386c1f"></a>L18 | head | `link[rel=modulepreload] ../play/sheet.js?v=20261229-85` |  |
| <a id="u-418094c224"></a>L19 | head | `link[rel=modulepreload] ../play/icons.js?v=20261229-85` |  |
| <a id="u-5471a5c978"></a>L20 | head | `link[rel=modulepreload] ../play/sound.js?v=20261229-85` |  |
| <a id="u-ebb9be7026"></a>L21 | head | `link[rel=modulepreload] ../foley-synth.js?v=20261229-85` |  |
| <a id="u-8244ead275"></a>L22 | 结构 | `</head>` |  |
| <a id="u-ba3d8d897a"></a>L23 | 结构 | `<body>` |  |
| <a id="u-42bd5395f4"></a>L24–34 | 区块 | `header.pl-top` | 顶栏：点头像和名字回主站，右边是缘元和声音开关，都由 `shell.js` 接好。 |
| <a id="u-5a45244f5a"></a>L36–40 | 区块 | `main#stage.pl-stage` | 内容区，现在只有三块骨架占位。 |
| <a id="u-9ea17f0363"></a>L42 | 区块 | `noscript` | 浏览器关掉脚本时的提示。 |
| <a id="u-8fa1c9ed7c"></a>L43 | script | `script ../play/shell.js?v=20261229-85 [type=module]` |  |
| <a id="u-186050166f"></a>L44 | 结构 | `</body>` |  |
| <a id="u-48205f7b23"></a>L45 | 结构 | `</html>` |  |

### `public/_v024/minigames/pass/expedition/index.html` <a id="f-91ca19ca5f"></a>

> 残响远征的网页骨架：顶栏、局内常驻条、主区域、战斗区、底部操作条、特效层和分页条，内容由 `js/app.js` 起头画。平时由主站的 `play-frame.js` 嵌着显示，也能单独打开。

- 类型 html · 99 行 · 5,932 字节 · blob `33a53349bd` · 解析：parse5 · 索引单元 76
- 被引用：[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047)、[`public/_v024/minigames/pass/expedition/css/battle-fx.css`](05-frontend-css.md#f-303b6b645f)、[`public/_v024/minigames/pass/expedition/css/battle.css`](05-frontend-css.md#f-afced17b5e)、[`public/_v024/minigames/pass/expedition/css/card.css`](05-frontend-css.md#f-7e9453b4ae)、[`public/_v024/minigames/pass/expedition/css/frame.css`](05-frontend-css.md#f-a513db9ffa)、[`public/_v024/minigames/pass/expedition/css/library.css`](05-frontend-css.md#f-79f8dc3251)、[`public/_v024/minigames/pass/expedition/css/lobby.css`](05-frontend-css.md#f-bece14dc21)、[`public/_v024/minigames/pass/expedition/css/map.css`](05-frontend-css.md#f-037b72ff20)、[`public/_v024/minigames/pass/expedition/css/rooms.css`](05-frontend-css.md#f-d9aa573b69)、[`public/_v024/minigames/pass/expedition/css/squad.css`](05-frontend-css.md#f-375f492232)、[`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5)、[`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/coach.js`](03-frontend-js.md#f-30b7069384)、[`public/_v024/minigames/pass/expedition/js/echo.js`](03-frontend-js.md#f-616aeb9abb)、[`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9)、[`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7)、[`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc)、[`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c)、[`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc)、[`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2)、[`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7)、[`public/_v024/minigames/pass/expedition/js/relic-icons.js`](03-frontend-js.md#f-bb61704912)、[`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1)、[`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56)、[`public/_v024/minigames/pass/expedition/js/rules.js`](03-frontend-js.md#f-c8b1615f5c)、[`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55)、[`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1)、[`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/tip.js`](03-frontend-js.md#f-70e8b73f99)、[`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4)、[`public/_v024/minigames/pass/expedition/js/words.js`](03-frontend-js.md#f-18ee88e9f8)、[`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65)、[`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](#f-67bffa9f37)、[`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158)、[`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2)、[`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26)、[`public/_v024/minigames/pass/play/parts.css`](05-frontend-css.md#f-9778f930b7)、[`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0)、[`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513)、[`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab)、[`public/_v024/minigames/pass/play/sound.js`](03-frontend-js.md#f-a0cf01c595)、[`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)、[`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-fb7576eb46"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-25d4af5fa0"></a>L2 | 结构 | `<html>` |  |
| <a id="u-bca664a20b"></a>L3 | 结构 | `<head>` |  |
| <a id="u-340bf17698"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-49a411c83a"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1, maximum-scale=1, user-…` |  |
| <a id="u-74d76bbb4f"></a>L6 | head | `meta color-scheme=light dark` |  |
| <a id="u-de083cb837"></a>L7 | head | `meta theme-color=#16191e` |  |
| <a id="u-293a8e35bf"></a>L8 | head | `meta description=残响远征：选几位干员，一层层往下走。` |  |
| <a id="u-be0fd5300e"></a>L9 | head | `link[rel=icon] ../favicon.png?v=20261229-85` |  |
| <a id="u-b7ee975c60"></a>L10 | head | `title: 残响远征` |  |
| <a id="u-d0075c2573"></a>L11 | script | `script ../play/theme.js?v=20261229-85` |  |
| <a id="u-b2e130de3d"></a>L12 | head | `link[rel=stylesheet] ../theme.css?v=20261229-85` |  |
| <a id="u-951e52cec9"></a>L13 | head | `link[rel=stylesheet] ../play/shell.css?v=20261229-85` |  |
| <a id="u-f4384d130b"></a>L14 | head | `link[rel=stylesheet] ../play/parts.css?v=20261229-85` |  |
| <a id="u-f9e8756a61"></a>L15 | head | `link[rel=stylesheet] css/frame.css?v=20261229-85` |  |
| <a id="u-4459ded3b8"></a>L16 | head | `link[rel=stylesheet] css/card.css?v=20261229-85` |  |
| <a id="u-e4c79a150c"></a>L17 | head | `link[rel=stylesheet] css/lobby.css?v=20261229-85` |  |
| <a id="u-b65b6ff396"></a>L18 | head | `link[rel=stylesheet] css/squad.css?v=20261229-85` |  |
| <a id="u-e9647972c0"></a>L19 | head | `link[rel=stylesheet] css/map.css?v=20261229-85` |  |
| <a id="u-74ead8dceb"></a>L20 | head | `link[rel=stylesheet] css/battle.css?v=20261229-85` |  |
| <a id="u-f4a05ee7cd"></a>L21 | head | `link[rel=stylesheet] css/battle-fx.css?v=20261229-85` |  |
| <a id="u-9cf2398b69"></a>L22 | head | `link[rel=stylesheet] css/rooms.css?v=20261229-85` |  |
| <a id="u-f2bed05412"></a>L23 | head | `link[rel=stylesheet] css/library.css?v=20261229-85` |  |
| <a id="u-9200dd8f9e"></a>L24 | head | `link[rel=preload] ../fonts/expedition-sc.woff2?v=20261229-85` |  |
| <a id="u-f181ebdcd3"></a>L25 | head | `link[rel=preload] ../media/play/expedition.webp?v=20261229-85` |  |
| <a id="u-9ab42f5a8b"></a>L26 | head | `link[rel=modulepreload] ../play/shell.js?v=20261229-85` |  |
| <a id="u-45850dcea5"></a>L27 | head | `link[rel=modulepreload] ../play/host.js?v=20261229-85` |  |
| <a id="u-632f92fcaf"></a>L28 | head | `link[rel=modulepreload] ../play/net.js?v=20261229-85` |  |
| <a id="u-241d1e4b89"></a>L29 | head | `link[rel=modulepreload] ../play/sheet.js?v=20261229-85` |  |
| <a id="u-b2aedba473"></a>L30 | head | `link[rel=modulepreload] ../play/icons.js?v=20261229-85` |  |
| <a id="u-a73b6cb436"></a>L31 | head | `link[rel=modulepreload] ../play/sound.js?v=20261229-85` |  |
| <a id="u-a64a000872"></a>L32 | head | `link[rel=modulepreload] ../foley-synth.js?v=20261229-85` |  |
| <a id="u-d733b06c29"></a>L33 | head | `link[rel=modulepreload] ../avatar.js?v=20261229-85` |  |
| <a id="u-b734b9f3e4"></a>L34 | head | `link[rel=modulepreload] ../tile-window.js?v=20261229-85` |  |
| <a id="u-b34a0c53df"></a>L35 | head | `link[rel=modulepreload] js/app.js?v=20261229-85` |  |
| <a id="u-a64e9983e0"></a>L36 | head | `link[rel=modulepreload] js/art.js?v=20261229-85` |  |
| <a id="u-c9edf64da8"></a>L37 | head | `link[rel=modulepreload] js/battle.js?v=20261229-85` |  |
| <a id="u-b3ffb83219"></a>L38 | head | `link[rel=modulepreload] js/board.js?v=20261229-85` |  |
| <a id="u-9640a895df"></a>L39 | head | `link[rel=modulepreload] js/card.js?v=20261229-85` |  |
| <a id="u-015b47ad25"></a>L40 | head | `link[rel=modulepreload] js/coach.js?v=20261229-85` |  |
| <a id="u-c75db3737d"></a>L41 | head | `link[rel=modulepreload] js/echo.js?v=20261229-85` |  |
| <a id="u-658430d12e"></a>L42 | head | `link[rel=modulepreload] js/foe.js?v=20261229-85` |  |
| <a id="u-a28fef6812"></a>L43 | head | `link[rel=modulepreload] js/fx.js?v=20261229-85` |  |
| <a id="u-fd66dfc44d"></a>L44 | head | `link[rel=modulepreload] js/hand.js?v=20261229-85` |  |
| <a id="u-a8d00420aa"></a>L45 | head | `link[rel=modulepreload] js/hud.js?v=20261229-85` |  |
| <a id="u-9dde02e042"></a>L46 | head | `link[rel=modulepreload] js/icons.js?v=20261229-85` |  |
| <a id="u-ddd55f87a2"></a>L47 | head | `link[rel=modulepreload] js/library.js?v=20261229-85` |  |
| <a id="u-e6a96e04f2"></a>L48 | head | `link[rel=modulepreload] js/lobby.js?v=20261229-85` |  |
| <a id="u-c93f7e9a4e"></a>L49 | head | `link[rel=modulepreload] js/map.js?v=20261229-85` |  |
| <a id="u-14eb7c0c12"></a>L50 | head | `link[rel=modulepreload] js/offer.js?v=20261229-85` |  |
| <a id="u-a5770fed76"></a>L51 | head | `link[rel=modulepreload] js/player.js?v=20261229-85` |  |
| <a id="u-0b91f45d26"></a>L52 | head | `link[rel=modulepreload] js/relic-icons.js?v=20261229-85` |  |
| <a id="u-ad5ecec75e"></a>L53 | head | `link[rel=modulepreload] js/result.js?v=20261229-85` |  |
| <a id="u-5d6c6f95d5"></a>L54 | head | `link[rel=modulepreload] js/rooms.js?v=20261229-85` |  |
| <a id="u-c9a99db44f"></a>L55 | head | `link[rel=modulepreload] js/roster.js?v=20261229-85` |  |
| <a id="u-ea7ffe65e3"></a>L56 | head | `link[rel=modulepreload] js/rules.js?v=20261229-85` |  |
| <a id="u-c7d6f8558a"></a>L57 | head | `link[rel=modulepreload] js/scenes.js?v=20261229-85` |  |
| <a id="u-62bf083247"></a>L58 | head | `link[rel=modulepreload] js/squad.js?v=20261229-85` |  |
| <a id="u-64ea167611"></a>L59 | head | `link[rel=modulepreload] js/store.js?v=20261229-85` |  |
| <a id="u-3c320e40a2"></a>L60 | head | `link[rel=modulepreload] js/tip.js?v=20261229-85` |  |
| <a id="u-4d541701de"></a>L61 | head | `link[rel=modulepreload] js/views.js?v=20261229-85` |  |
| <a id="u-12d30d8705"></a>L62 | head | `link[rel=modulepreload] js/words.js?v=20261229-85` |  |
| <a id="u-3ab0f8e5dd"></a>L63 | 结构 | `</head>` |  |
| <a id="u-a1018571a5"></a>L64 | 结构 | `<body>` |  |
| <a id="u-8da88ef5ab"></a>L65–76 | 区块 | `header.pl-top` | 顶栏：点头像和名字回主站，右边是缘元、规则和声音，局内由常驻条代替。 |
| <a id="u-0274664835"></a>L73 | 区块 | ↳ `button#rules.pl-top-btn` |  |
| <a id="u-7a5d3ef57d"></a>L78 | 区块 | `header#hud.ex-hud` | 局内常驻条的空壳，内容由 `js/hud.js` 画。 |
| <a id="u-5b57a4762a"></a>L80–84 | 区块 | `main#stage.pl-stage` | 内容区，现在只有三块骨架占位。 |
| <a id="u-1732b1b1c3"></a>L85 | 区块 | `section#battle.ex-battle` | 战斗画面的空壳，内容由 `js/battle.js` 画。 |
| <a id="u-5fa8d49c71"></a>L86 | 区块 | `footer#go.ex-go` | 底部操作条的空壳，各页面把自己的按钮放进来。 |
| <a id="u-d0adbc1365"></a>L87 | 区块 | `div#layer.ex-layer` | 战斗以外的画面用的特效层。 |
| <a id="u-835fdb1e5d"></a>L89–94 | 区块 | `nav#tabs.pl-tabs` | 远征、图录、榜单三个分页的切换条。 |
| <a id="u-e064cf1a63"></a>L96 | 区块 | `noscript` | 浏览器关掉脚本时的提示。 |
| <a id="u-244f7f59a3"></a>L97 | script | `script js/app.js?v=20261229-85 [type=module]` |  |
| <a id="u-1a51184ad5"></a>L98 | 结构 | `</body>` |  |
| <a id="u-20b73ff31f"></a>L99 | 结构 | `</html>` |  |

### `public/_v024/minigames/pass/farm/index.html` <a id="f-9b1cdd7149"></a>

> 农庄页的骨架：先定明暗主题，再放顶栏、正文、导航和弹层容器，按顺序加载样式、数值、规则引擎和各页脚本。

- 类型 html · 149 行 · 8,204 字节 · blob `06495bace1` · 解析：parse5 · 索引单元 66
- 被引用：[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`public/_v024/minigames/pass/farm/css/frame.css`](05-frontend-css.md#f-8d7306e5d2)、[`public/_v024/minigames/pass/farm/css/pages.css`](05-frontend-css.md#f-ab212943ff)、[`public/_v024/minigames/pass/farm/css/parts.css`](05-frontend-css.md#f-31f1da38ff)、[`public/_v024/minigames/pass/farm/css/sheets.css`](05-frontend-css.md#f-4d800814a5)、[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd)、[`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f)、[`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90)、[`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92)、[`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9)、[`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4)、[`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873)、[`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd)、[`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b)、[`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f)、[`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14)、[`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172)、[`public/_v024/minigames/pass/farm/js/ui-live.js`](03-frontend-js.md#f-763b79dd68)、[`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316)、[`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe)、[`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103)、[`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d)、[`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-4e8e5d3a63"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-fc7ef682b4"></a>L2 | 结构 | `<html>` |  |
| <a id="u-553c444f6b"></a>L3 | 结构 | `<head>` |  |
| <a id="u-797d00fff0"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-a9916f19df"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1, viewport-fit=cover` |  |
| <a id="u-e93f10b851"></a>L6 | head | `meta color-scheme=light dark` |  |
| <a id="u-997cfe22d0"></a>L7 | head | `meta theme-color=#16191e` |  |
| <a id="u-3e623b4fbf"></a>L8 | head | `meta description=缘缘农庄：种田、养殖、加工，再开一家客栈。` |  |
| <a id="u-fc00d81151"></a>L9 | head | `link[rel=icon] ../favicon.png?v=20261229-85` |  |
| <a id="u-40b518a408"></a>L10 | head | `title: 缘缘农庄` |  |
| <a id="u-222cff2771"></a>L11–28 | script | `script (inline)` | 页面显示前先定好明暗主题，并给根节点加上 `in-app`（安卓 APP 里）或 `in-host`（嵌在主页里）。 |
| <a id="u-ba19e56e82"></a>L29 | head | `link[rel=stylesheet] ../theme.css?v=20261229-85` |  |
| <a id="u-e7be949102"></a>L30 | head | `link[rel=stylesheet] css/frame.css?v=20261229-85` |  |
| <a id="u-e84c6b6d84"></a>L31 | head | `link[rel=stylesheet] css/parts.css?v=20261229-85` |  |
| <a id="u-dd296f9102"></a>L32 | head | `link[rel=stylesheet] css/pages.css?v=20261229-85` |  |
| <a id="u-e6aaa19943"></a>L33 | head | `link[rel=stylesheet] css/sheets.css?v=20261229-85` |  |
| <a id="u-09affb2a16"></a>L34 | 结构 | `</head>` |  |
| <a id="u-f12e2e050a"></a>L35 | 结构 | `<body>` |  |
| <a id="u-18d9e42567"></a>L36 | 注释 | `顶栏和导航的图标直接写在页面里，脚本还没到就看得见；其余图标在 js/art-icons.js` |  |
| <a id="u-a0b135609c"></a>L37–91 | 区块 | `svg.glyphs` | 顶栏和导航用的图标，直接写在页面里，脚本还没到就看得见；用 `<use href="#g-…">` 引用。 |
| <a id="u-1fd09ff3e4"></a>L38–40 | 区块 | ↳ `symbol#g-back` | 返回的箭头。 |
| <a id="u-5fe970a6b4"></a>L41–45 | 区块 | ↳ `symbol#g-warehouse` | 仓库的箱子。 |
| <a id="u-4d2d589d74"></a>L46–49 | 区块 | ↳ `symbol#g-mail` | 收件箱的信封。 |
| <a id="u-7c61afffa5"></a>L50–53 | 区块 | ↳ `symbol#g-book` | 玩法手册的书。 |
| <a id="u-c2b61c88b8"></a>L54–56 | 区块 | ↳ `symbol#g-fullscreen` | 全屏的四个角。 |
| <a id="u-f895cc476e"></a>L57–62 | 区块 | ↳ `symbol#g-overview` | 总览的四个格子。 |
| <a id="u-a6f7e1b616"></a>L63–68 | 区块 | ↳ `symbol#g-farm` | 农场的小苗。 |
| <a id="u-1344ff0ad8"></a>L69–75 | 区块 | ↳ `symbol#g-paw` | 养殖的爪印。 |
| <a id="u-6dac558b88"></a>L76–79 | 区块 | ↳ `symbol#g-process` | 加工的厂房。 |
| <a id="u-8386b21636"></a>L80–85 | 区块 | ↳ `symbol#g-inn` | 客栈的热碗。 |
| <a id="u-cb112fa1f3"></a>L86–90 | 区块 | ↳ `symbol#g-users` | 好友的两个人。 |
| <a id="u-9e607cab6f"></a>L92–111 | 区块 | `header.topbar` | 顶栏：头像和「缘缘农庄」连回主站，右边是缘元余额、仓库、收件箱、玩法手册和全屏按钮。 |
| <a id="u-b50a75a58c"></a>L99 | 区块 | ↳ `b#topCoin` | 文本「0」 |
| <a id="u-c2ea03f7bb"></a>L101 | 区块 | ↳ `i#topBag.top-badge` |  |
| <a id="u-75a739032a"></a>L104 | 区块 | ↳ `i#topInbox.top-badge.is-hot` |  |
| <a id="u-41114e088c"></a>L107–109 | 区块 | ↳ `button#fullscreenButton.top-btn.fullscreen-btn` | 顶栏的全屏按钮；窄屏、安卓 APP 和嵌在主页里时不显示。 |
| <a id="u-12a89b3e83"></a>L113 | 区块 | `main#workspace.workspace` | 各页面内容的容器，开始时是一条载入进度，由 app.js 的 render 填充。 |
| <a id="u-360704ba15"></a>L115–123 | 区块 | `nav.tab-bar` | 六个页签的导航：总览、农场、养殖、加工、客栈、好友，前面的 `.tab-glide` 是会滑动的选中底色；一开始就选中总览。 |
| <a id="u-8fa9e588c6"></a>L125 | 区块 | `div#modalRoot` | 仓库、收件箱和庄园手册弹窗的容器。 |
| <a id="u-bbfb4d3081"></a>L126 | 区块 | `div#toastRoot.toast-root` | 操作提示条的容器，读屏软件会读出新提示。 |
| <a id="u-a26ca64d01"></a>L128 | 区块 | `noscript` | 没开 JavaScript 时的提示文字。 |
| <a id="u-0be4956745"></a>L130 | script | `script js/data.js?v=20261229-85` |  |
| <a id="u-bbe0787d84"></a>L131 | script | `script js/engine-state.js?v=20261229-85` |  |
| <a id="u-39b20bbc1c"></a>L132 | script | `script js/engine-farm.js?v=20261229-85` |  |
| <a id="u-6ad27a0d75"></a>L133 | script | `script js/engine-ranch.js?v=20261229-85` |  |
| <a id="u-4df6f0a356"></a>L134 | script | `script js/engine-pond.js?v=20261229-85` |  |
| <a id="u-2457f561d6"></a>L135 | script | `script js/engine-inn.js?v=20261229-85` |  |
| <a id="u-32dbe6b712"></a>L136 | script | `script js/art-icons.js?v=20261229-85` |  |
| <a id="u-b6b5bde160"></a>L137 | script | `script js/art-assets.js?v=20261229-85` |  |
| <a id="u-eea856677d"></a>L138 | script | `script js/ui-shared.js?v=20261229-85` |  |
| <a id="u-e1cd5a69b5"></a>L139 | script | `script js/ui-overview.js?v=20261229-85` |  |
| <a id="u-5afc05577c"></a>L140 | script | `script js/ui-farm.js?v=20261229-85` |  |
| <a id="u-005b2b94c2"></a>L141 | script | `script js/ui-ranch.js?v=20261229-85` |  |
| <a id="u-1022a91089"></a>L142 | script | `script js/ui-process.js?v=20261229-85` |  |
| <a id="u-5ac2888bae"></a>L143 | script | `script js/ui-inn.js?v=20261229-85` |  |
| <a id="u-6398a5f5e1"></a>L144 | script | `script js/ui-modals.js?v=20261229-85` |  |
| <a id="u-58fe9b8941"></a>L145 | script | `script js/ui-friends.js?v=20261229-85` |  |
| <a id="u-aee1928147"></a>L146 | script | `script js/ui-live.js?v=20261229-85` |  |
| <a id="u-9d96431346"></a>L147 | script | `script js/app.js?v=20261229-85` |  |
| <a id="u-084997a059"></a>L148 | 结构 | `</body>` |  |
| <a id="u-3f23895ef2"></a>L149 | 结构 | `</html>` |  |

**内联脚本**

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-443d883a8d"></a>L13–24 | 语句 | ↳ `window.applyFarmTheme =` | 定义切换农庄明暗主题的全局函数。 |  |
| <a id="u-7fadec9e70"></a>L13–24 | 函数 | 　↳ `window.applyFarmTheme()` | 读主站存的 ark-theme，没选过就跟随 APP 或系统；设置页面主题和状态栏颜色（深色 `#16191e`、浅色白），并通知安卓外壳。 |  |
| <a id="u-4a09828a69"></a>L25 | 语句 | ↳ `applyFarmTheme()` | 页面加载时先套用一次主题，避免闪一下。 |  |
| <a id="u-94022e911c"></a>L26 | 语句 | ↳ `document.documentElement.classList.toggle('in-app')` | 在安卓 APP 里给根节点加 in-app，用来隐藏全屏按钮。 |  |
| <a id="u-a22d5a4449"></a>L27 | 语句 | ↳ `document.documentElement.classList.toggle('in-host')` | 嵌在主页里打开的，给根节点加上 `in-host`，样式据此隐藏全屏按钮。 |  |

### `public/_v024/minigames/pass/fonts/OFL.txt` <a id="f-15f4e6ff82"></a>

> 本目录各字体（Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC）的版权声明与 SIL Open Font License 1.1 授权文本，含远征标题字体的来源。

- 类型 text · 101 行 · 4,909 字节 · blob `3826bf737c` · 解析：整文件 · 索引单元 1
- 引用：[`design/play/make-font.py`](06-design-code.md#f-48e7ccd540)、[`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](#f-67bffa9f37)、[`public/_v024/minigames/pass/fonts/print-latin.woff2`](#f-2b6f18994a)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](#f-4dd4c61e8b)、[`public/_v024/minigames/pass/fonts/print-sc.woff2`](#f-81ecbd5067)、[`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](#f-7398ebf86a)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-5614f7aa82"></a>L1–101 | 文件 | `(整个文件)` | 本目录五个字体文件的版权与授权文本（SIL Open Font License 1.1）：开头逐个列出 Outfit、Bebas Neue、两份 Noto Sans SC 子集（其中远征标题字由 `make-font.py` 生成）和 Noto Serif SC 的来源，后面是许可证全文，随字体文件一起分发。 |

### `public/_v024/minigames/pass/fonts/expedition-sc.woff2` <a id="f-67bffa9f37"></a>

> 残响远征标题用的字体，思源黑体粗体的子集，由 `design/play/make-font.py` 生成。

- 类型 other · 261 行 · 67,316 字节 · blob `2689b2a13a` · 解析：整文件 · 索引单元 1
- 被引用：[`design/play/make-font.py`](06-design-code.md#f-48e7ccd540)、[`public/_v024/minigames/pass/expedition/css/frame.css`](05-frontend-css.md#f-a513db9ffa)、[`public/_v024/minigames/pass/expedition/index.html`](#f-91ca19ca5f)、[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-3a0e3c0dca"></a>L1–261 | 文件 | `(整个文件)` | 残响远征的标题字体：思源黑体粗体的子集，只含标题会用到的字。 |

### `public/_v024/minigames/pass/fonts/print-latin.woff2` <a id="f-2b6f18994a"></a>

> 盒面与界面数字用的拉丁印刷体：Outfit 的可变字重子集，在 `ui.css` 里叫 `Pass Print`。

- 类型 other · 51 行 · 14,456 字节 · blob `9e35ad5376` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-cba399d184"></a>L1–51 | 文件 | `(整个文件)` | Outfit 可变字重的拉丁子集，`ui.css` 以 `Pass Print` 加载，字重 500–900。用来排盒面上的大号期号与英文（`box-art.js` 的 `PRINT`），也是界面数字字体 `--display` 的首选。 |

### `public/_v024/minigames/pass/fonts/print-narrow.woff2` <a id="f-4dd4c61e8b"></a>

> 盒面与挂绳用的窄体英文：Bebas Neue 的子集，在 `ui.css` 里叫 `Pass Narrow`。

- 类型 other · 22 行 · 4,100 字节 · blob `ab9532b81f` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/index.html`](#f-25dac52eed)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-b7bf184f4a"></a>L1–22 | 文件 | `(整个文件)` | Bebas Neue 的拉丁子集，`ui.css` 以 `Pass Narrow` 加载，只有一个字重。`box-art.js` 的 `NARROW` 用它排盒面和挂绳上的窄体英文，如 `RHODES ISLAND`。 |

### `public/_v024/minigames/pass/fonts/print-sc.woff2` <a id="f-81ecbd5067"></a>

> 盒面汉字用的黑体：Noto Sans SC 的可变字重子集，在 `ui.css` 里叫 `Pass Print SC`。

- 类型 other · 125 行 · 28,044 字节 · blob `d11fc5eb3a` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-3c0115bba8"></a>L1–125 | 文件 | `(整个文件)` | Noto Sans SC 可变字重的子集，只含盒面要印的汉字，`ui.css` 以 `Pass Print SC` 加载，字重 400–800。由 `box-art.js` 使用；盒面文案用了新字就要重新生成子集，否则回退到系统黑体。 |

### `public/_v024/minigames/pass/fonts/yyz-serif.woff2` <a id="f-7398ebf86a"></a>

> 品牌名、登录标题和印章用的宋体：思源宋体粗体的子集，在 `ui.css` 里叫 `YYZ Serif`。

- 类型 other · 5 行 · 2,552 字节 · blob `9303d82713` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c3f50ae5a6"></a>L1–5 | 文件 | `(整个文件)` | 品牌字用的思源宋体粗体子集，只含品牌名、登录标题和印章会用到的字，缺字时回退到系统宋体；由 `ui.css` 的 `@font-face`（`YYZ Serif`）加载。改这些文案时如果用了新字，需要重新生成子集。 |

### `public/_v024/minigames/pass/index.html` <a id="f-25dac52eed"></a>

> 主应用的单页骨架，线上由 nginx 在 `/_v024/minigames/pass/` 以 `Cache-Control: no-store` 提供。它静态声明了全部顶层区域：入场画面 `#entry`（载入的第一帧写在页面里，其余由 `./intro.js` 补上）、游戏主壳 `#game`（顶栏、导航栏、六个视图）、通用弹窗 `#modal`、抽卡确认框 `#drawConfirm`、`#toast` 和 `#themeWash`，不含内联样式；`body` 开头有一段内联脚本（先定明暗，并在主脚本下载失败时自动重载），随后内联了一份 SVG 图标库。所有动态内容由文件末尾的模块脚本 `./app.js` 通过 `refs` 表按 id 抓取节点后填充，股市视图由 `./market.js` 填充，首页卡片由 `./home.js` 和 `./home-play.js` 填充，轮播、公告和活动由 `./guide.js` 填充，下载与更新入口由 `./update.js` 控制，样式依次来自 `./theme.css`、`./style.css`、`./market.css`、`./ui.css`、`./home-play.css`、`./draw.css`、`./warehouse.css`、`./reveal.css`、`./card-viewer.css`、`./intro.css` 和 `./update.css`；manifest、样式、脚本的 URL 都带版本戳 `?v=<版本>`，改前端时要更新，`./update.js` 靠 `app.js` 的版本戳判断页面是否有新版。

- 类型 html · 467 行 · 27,536 字节 · blob `dad821127f` · 解析：parse5 · 带 BOM · 索引单元 195
- 被引用：[`app/dev.js`](02-backend.md#f-533c6ec596)、[`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c)、[`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd)、[`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](#f-4dd4c61e8b)、[`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3)、[`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b)、[`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658)、[`public/_v024/minigames/pass/manifest.webmanifest`](#f-496277817a)、[`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1)、[`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea)、[`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)、[`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741)、[`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-05c7622de6"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-eef543d630"></a>L2 | 结构 | `<html>` |  |
| <a id="u-f90d7abab2"></a>L3 | 结构 | `<head>` |  |
| <a id="u-b936553495"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-0ff334876d"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1, maximum-scale=1, user-…` |  |
| <a id="u-1a3ad7942b"></a>L6 | head | `meta color-scheme=light dark` |  |
| <a id="u-c68c381dea"></a>L7 | head | `meta theme-color=#16191e` |  |
| <a id="u-599aa668ec"></a>L8 | head | `title: 缘缘庄通行证` |  |
| <a id="u-4c974de21d"></a>L9 | head | `link[rel=icon] ./favicon.png?v=20261229-85` |  |
| <a id="u-61ea21b474"></a>L10 | head | `link[rel=apple-touch-icon] ./icon-180.png?v=20261229-85` |  |
| <a id="u-52f9000312"></a>L11 | head | `link[rel=manifest] ./manifest.webmanifest?v=20261229-85` |  |
| <a id="u-8ec2d19dff"></a>L12 | head | `link[rel=stylesheet] ./theme.css?v=20261229-85` |  |
| <a id="u-9c1053c35c"></a>L13 | head | `link[rel=stylesheet] ./style.css?v=20261229-85` |  |
| <a id="u-80e64bc840"></a>L14 | head | `link[rel=stylesheet] ./market.css?v=20261229-85` |  |
| <a id="u-82ab294f6f"></a>L15 | head | `link[rel=stylesheet] ./ui.css?v=20261229-85` |  |
| <a id="u-5e3198620f"></a>L16 | head | `link[rel=stylesheet] ./home-play.css?v=20261229-85` |  |
| <a id="u-e781873488"></a>L17 | head | `link[rel=stylesheet] ./draw.css?v=20261229-85` |  |
| <a id="u-012715e6a8"></a>L18 | head | `link[rel=stylesheet] ./warehouse.css?v=20261229-85` |  |
| <a id="u-18007c1b86"></a>L19 | head | `link[rel=stylesheet] ./reveal.css?v=20261229-85` |  |
| <a id="u-845b8e492e"></a>L20 | head | `link[rel=stylesheet] ./card-viewer.css?v=20261229-85` |  |
| <a id="u-8e3e7cecc6"></a>L21 | head | `link[rel=stylesheet] ./intro.css?v=20261229-85` |  |
| <a id="u-4dff06d04b"></a>L22 | head | `link[rel=stylesheet] ./update.css?v=20261229-85` |  |
| <a id="u-fb06c16404"></a>L23 | head | `link[rel=preload] ./fonts/print-narrow.woff2?v=20261229-85` |  |
| <a id="u-0e7f7e2622"></a>L24 | 结构 | `</head>` |  |
| <a id="u-ce03cb5ed0"></a>L25 | 结构 | `<body>` |  |
| <a id="u-8d97836a1b"></a>L26–58 | script | `script (inline)` | 放在 `body` 最前面的内联脚本：样式出来之前按 `ark-theme` 或系统明暗给 `body` 加上主题类，免得闪一下；并提供 `window.arkLoaded` 与 `window.arkLoadFailed`，处理主脚本没下载完整的情况。 |
| <a id="u-c3f1047384"></a>L59–78 | 区块 | `svg.icon-sprite` | 内联的 SVG 图标库：导航栏 5 个（首页、抽卡、农庄、股市、我的），其余给「我的」页、抽卡页和登录页用（盒子、图鉴、签到、编辑、售卖、概率、明暗、邮箱、密码、退出、下载等），页面里用 `<use href="#i-…">` 引用，颜色跟随文字。 |
| <a id="u-5ed8386f1c"></a>L60 | 区块 | ↳ `symbol#i-home` |  |
| <a id="u-db18ecd850"></a>L61 | 区块 | ↳ `symbol#i-draw` |  |
| <a id="u-224d6f1765"></a>L62 | 区块 | ↳ `symbol#i-farm` |  |
| <a id="u-18bbe9eadf"></a>L63 | 区块 | ↳ `symbol#i-market` |  |
| <a id="u-7c2c9eae76"></a>L64 | 区块 | ↳ `symbol#i-me` |  |
| <a id="u-7e1b22a1e7"></a>L65 | 区块 | ↳ `symbol#i-box` |  |
| <a id="u-1a43bf76ab"></a>L66 | 区块 | ↳ `symbol#i-book` |  |
| <a id="u-ed9d103648"></a>L67 | 区块 | ↳ `symbol#i-gift` |  |
| <a id="u-5f2b83d01c"></a>L68 | 区块 | ↳ `symbol#i-edit` |  |
| <a id="u-21d614c96a"></a>L69 | 区块 | ↳ `symbol#i-sell` |  |
| <a id="u-b29787180a"></a>L70 | 区块 | ↳ `symbol#i-odds` |  |
| <a id="u-28ce5edb4d"></a>L71 | 区块 | ↳ `symbol#i-moon` |  |
| <a id="u-001be8b255"></a>L72 | 区块 | ↳ `symbol#i-sun` |  |
| <a id="u-df8370f00f"></a>L73 | 区块 | ↳ `symbol#i-mail` |  |
| <a id="u-f70f2f1d09"></a>L74 | 区块 | ↳ `symbol#i-lock` |  |
| <a id="u-05063c5144"></a>L75 | 区块 | ↳ `symbol#i-exit` |  |
| <a id="u-549b5b0073"></a>L76 | 区块 | ↳ `symbol#i-download` |  |
| <a id="u-a5901abb67"></a>L77 | 区块 | ↳ `symbol#i-chevron` |  |
| <a id="u-331d95de6e"></a>L79 | 注释 | `载入动画的第一帧直接写在页面里，脚本还没到就能看见；其余部分由 intro.js 补上` |  |
| <a id="u-9627f1ae66"></a>L80–91 | 区块 | `section#entry.entry` | 入场画面 `#entry`：载入阶段的第一帧直接写在页面里（画布、百分数、进度条、提示和「点击屏幕跳过」），脚本还没到就能看见；大标题、角标和账号面板由 `intro.js` 补上。`#bootRetry` 是多次没加载成功时才显示的「重新加载」按钮。 |
| <a id="u-fd9ad26989"></a>L88 | 区块 | ↳ `button#bootRetry.in-retry` | 文本「重新加载」 |
| <a id="u-2cf97483a7"></a>L93–431 | 区块 | `section#game.game.hidden` | 登录后的游戏主壳，初始 `hidden`，内含顶栏 `header.topbar`、导航栏 `nav.tab-bar` 和视图容器 `main.content`。`showGame()` 去掉它的 `hidden`，并给 `body` 加 `game-open`、给 `<html>` 加 `game-locked`（CSS 借此把页面变成固定 `100dvh`、禁止整页滚动的应用外壳）；`showEntry()` 再把它隐藏并移除这些类。 |
| <a id="u-bef101d044"></a>L94–123 | 区块 | ↳ `header.topbar` | 游戏顶栏：左侧是品牌区（头像 `face.webp`、「缘缘庄通行证」和 `YUANYUANZHUANG PASS`），右侧依次是余额胶囊 `#balanceWrap` 和全屏按钮 `#fullscreenButton`（安卓 APP 里隐藏）。余额由 `renderHeader()` 根据 `S.state` 更新；`body.game-open` 下顶栏的上内边距会加上 `env(safe-area-inset-top)`。 |
| <a id="u-b069e2cef2"></a>L106–115 | 区块 | 　↳ `div#balanceWrap.balance-wrap` | 余额按钮和余额浮层的定位容器（`position: relative`，浮层相对它绝对定位在右下方）。`initEvents()` 里的 `document` 级 `click` 监听用它判断点击是否落在外面：点到 `#balanceWrap` 之外就调 `closeBalancePopover()`。 |
| <a id="u-97f6954fbf"></a>L107–110 | 区块 | 　　↳ `button#balanceButton.balance-pill` | 顶栏的缘元余额胶囊按钮，左侧是用 CSS 画的铜钱 `.coin-mark`：`#balance` 显示 `S.state.balance` 的紧凑写法（`formatCompactAmount`，满 1 万显示为「万」、满 1 亿显示为「亿」，最多两位小数）。点击调 `toggleBalancePopover()` 开关下方浮层，同时切换自身的 `open` 类和 `aria-expanded`。 |
| <a id="u-81e7fd8c62"></a>L109 | 区块 | 　　　↳ `strong#balance` | 文本「0」 |
| <a id="u-8cc9ef1798"></a>L111–114 | 区块 | 　　↳ `div#balancePopover.balance-popover.hidden` | 余额浮层，初始 `hidden`，`#balanceExact` 显示未缩写的完整缘元整数（`formatExactAmount`，由 `renderHeader()` 写入）。由 `toggleBalancePopover()` 切换 `hidden`；点击 `#balanceWrap` 之外、按 Esc、打开主菜单、打开抽卡确认框以及 `showGame()`/`showEntry()` 都会把它关掉。 |
| <a id="u-cece9cf907"></a>L113 | 区块 | 　　　↳ `div#balanceExact.balance-popover-value` | 文本「0」 |
| <a id="u-e14b944ff3"></a>L116–121 | 区块 | 　↳ `button#fullscreenButton.fullscreen-btn` | 全屏切换按钮，点击调 `toggleFullscreen()`：优先用 Fullscreen API（含 `webkit` 前缀）让 `<html>` 全屏，浏览器不支持或请求失败时退化为给 `<html>` 加 `immersive` 类的「沉浸模式」并弹 toast 提示。内嵌 SVG 有 `.fs-enter` 和 `.fs-exit` 两条路径，CSS 按 `aria-pressed` 只显示其一；`syncFullscreenUi()` 负责更新 `aria-pressed`、`aria-label`、`title`（进入全屏 / 退出全屏 / 退出沉浸模式）并切换 `<html>` 的 `expanded-view` 类。 |
| <a id="u-4f341e8ffc"></a>L125–131 | 区块 | ↳ `nav.tab-bar` | 页面导航栏，五个 `.tab-link`：首页、抽卡、农庄、股市、我的，`data-view` 对应视图名，由 `setView` 切换 `active`。手机上固定在底部，宽屏时位于顶栏中间。 |
| <a id="u-1a2d6345d6"></a>L133–430 | 区块 | ↳ `main.content` | 六个页面视图（`#view-guide`、`#view-draw`、`#view-market`、`#view-inventory`、`#view-collection`、`#view-me`）的容器和滚动区，也是页面切换过渡作用的对象。`setView(view)` 通过切换各视图的 `hidden` 保证同一时刻只显示一个，并把 `refs.content.scrollTop` 归零；在 `body.game-open` 下它是纵向滚动的弹性区域，处于抽卡视图（`body.view-draw`）时 CSS 把它改成 `overflow: hidden`。 |
| <a id="u-3ce1dc648f"></a>L134–190 | 区块 | 　↳ `section#view-guide.view.home-view` | 首页视图：轮播、玩法、今日（黄历、图鉴进度、签到）、行情、最近抽到、系统公告和活动七块。轮播、公告和活动由 `guide.js` 填充，玩法由 `home-play.js` 填充，其余由 `home.js` 填充。 |
| <a id="u-0ad6a642be"></a>L135–143 | 区块 | 　　↳ `section.guide-carousel` | 首页推荐轮播的空壳：`#guideTrack` 放幻灯片，`#guideDots` 是圆点，`#guideCounter` 是计数。内容由 `guide.js` 的 `render` 用 `GUIDE_SLIDES` 填入，`showSlide` 负责翻页；可以拖拽翻页，也会定时自动翻，拖拽中、刚拖完或弹窗打开时暂停。点幻灯片上的按钮，会按数据进入对应页面、打开公告或弹出说明。 |
| <a id="u-35d9dc1f98"></a>L137 | 区块 | 　　　↳ `div#guideTrack.guide-carousel-track` |  |
| <a id="u-75161d022b"></a>L140 | 区块 | 　　　↳ `div#guideDots.guide-dots` |  |
| <a id="u-0847a16f80"></a>L141 | 区块 | 　　　↳ `span#guideCounter.guide-counter` |  |
| <a id="u-419beac6fb"></a>L145 | 区块 | 　　↳ `section#homePlay.home-play` | 首页「玩法」区，两张海报由 `home-play.js` 放进来。 |
| <a id="u-c255eec129"></a>L147–157 | 区块 | 　　↳ `section.panel.home-today` | 首页「今日」卡片：北京时间日期与宜忌、可点进图鉴的进度条，以及签到和低保按钮 `#homeWelfare`，由 `home.js` 渲染。 |
| <a id="u-3473720cd4"></a>L149 | 区块 | 　　　↳ `strong#almanacDay` |  |
| <a id="u-21b0228ac2"></a>L149 | 区块 | 　　　↳ `span#almanacMonth` |  |
| <a id="u-4fb366e3c5"></a>L150 | 区块 | 　　　↳ `dl#almanacLines.almanac-lines` |  |
| <a id="u-0517cd4991"></a>L153 | 区块 | 　　　↳ `b#homeCodex` |  |
| <a id="u-77e6858439"></a>L154 | 区块 | 　　　↳ `i#homeCodexBar` |  |
| <a id="u-9b1bd427ca"></a>L156 | 区块 | 　　　↳ `div#homeWelfare.home-welfare` |  |
| <a id="u-69f9a3130c"></a>L159–165 | 区块 | 　　↳ `section.panel.home-market` | 首页「行情」卡片：大盘走势和涨跌幅靠前的标的，点「去股市」进入股市视图；内容由 `home.js` 填进 `#homeMarket`。 |
| <a id="u-7825088e07"></a>L164 | 区块 | 　　　↳ `div#homeMarket.home-market-body` |  |
| <a id="u-602fd5c012"></a>L167–173 | 区块 | 　　↳ `section.panel.home-recent` | 首页「最近抽到」卡片：横向滑动的最近 10 张卡，点「仓库」进入仓库；内容由 `home.js` 填进 `#homeRecent`。 |
| <a id="u-079df90d0e"></a>L172 | 区块 | 　　　↳ `div#homeRecent.home-recent-list` |  |
| <a id="u-fedcd597f8"></a>L175–181 | 区块 | 　　↳ `section.panel.notice-panel` | 首页的「系统公告」面板：`#noticeList` 由 `guide.js` 按 `GUIDE_NOTICES` 画出，点一条看详情；`#noticeMore`（「更多」）弹出全部公告。 |
| <a id="u-3987a726da"></a>L178 | 区块 | 　　　↳ `button#noticeMore.link-btn` | 文本「更多」 |
| <a id="u-c229f7468b"></a>L180 | 区块 | 　　　↳ `div#noticeList.notice-list` |  |
| <a id="u-4c1d7fa9a4"></a>L183–189 | 区块 | 　　↳ `section.panel.event-panel` | 首页的「活动」面板：`#eventList` 由 `guide.js` 按 `GUIDE_EVENTS` 画出，点一张看详情或打开签到；`#eventMore`（「更多」）弹出活动列表。 |
| <a id="u-e6d939fb99"></a>L186 | 区块 | 　　　↳ `button#eventMore.link-btn` | 文本「更多」 |
| <a id="u-563c3eb92e"></a>L188 | 区块 | 　　　↳ `div#eventList.event-list` |  |
| <a id="u-112ffb0752"></a>L192–229 | 区块 | 　↳ `section#view-draw.view.hidden.draw-view` | 抽通行证视图，初始 `hidden`，激活时 `setView` 会给 `body` 加 `view-draw`。从上到下是卡池按钮条 `#poolList`（按钮带 `data-series`，点击调 `selectPool`）、主区 `#hero`（说明、待机盒子、本池卡面）、次要入口 `.draw-links`、抽卡按钮 `.draw-cta-row`（`#singleBtn` / `#tenBtn` / `#manyBtn`，点击调 `openDrawConfirm`）；另有抽卡结果面板 `#drawResultsPanel`。整体由 `renderDrawView()` 渲染。 |
| <a id="u-e72eab60b3"></a>L193 | 区块 | 　　↳ `div#poolList.draw-pools` |  |
| <a id="u-66fa9c743c"></a>L195–206 | 区块 | 　　↳ `section#hero.draw-main` | 抽卡页主区：`.draw-info` 放卡池名 `#drawTitle`、说明 `#drawLede` 和轮换倒计时 `#drawPoolNote`（每秒刷新）；`#drawBox` 是待机盒子的容器，由 `createDrawStage` 填入平面盒面或 3D 画布；右侧是本池卡面入口 `#drawCodexBtn`。文字由 `renderDrawShowcase()` 填写。 |
| <a id="u-678f6891bb"></a>L197 | 区块 | 　　　↳ `h1#drawTitle` |  |
| <a id="u-80ed83a778"></a>L198 | 区块 | 　　　↳ `p#drawLede` |  |
| <a id="u-a462db863e"></a>L199 | 区块 | 　　　↳ `b#drawPoolNote` |  |
| <a id="u-ced8ea2457"></a>L201 | 区块 | 　　　↳ `div#drawBox.draw-box` |  |
| <a id="u-ee899177eb"></a>L202–205 | 区块 | 　　　↳ `button#drawCodexBtn.draw-roster` | 本池卡面入口：`#drawShowcase` 放最多 6 张卡面，`#drawRoster` 写本池款数，`#drawRosterLit` 写已点亮数。点击后把图鉴的期数筛选切到当前卡池并打开图鉴视图。 |
| <a id="u-779589b9f6"></a>L203 | 区块 | 　　　　↳ `span#drawShowcase.draw-faces` |  |
| <a id="u-8790dec82b"></a>L204 | 区块 | 　　　　↳ `b#drawRoster` |  |
| <a id="u-d940c5909c"></a>L204 | 区块 | 　　　　↳ `small#drawRosterLit` |  |
| <a id="u-1a9835124d"></a>L208–212 | 区块 | 　　↳ `nav.draw-links` | 抽卡页的次要入口：`#oddsBtn` 打开概率表，`#autoSellBtn` 打开自动售卖设置（文字和 `aria-pressed` 由 `renderActions` 写入开关状态），`#drawWarehouseBtn` 跳到仓库。 |
| <a id="u-9647f1b300"></a>L209 | 区块 | 　　　↳ `button#oddsBtn` | 文本「概率」 |
| <a id="u-e54090b270"></a>L210 | 区块 | 　　　↳ `button#autoSellBtn` |  |
| <a id="u-4a2a175f00"></a>L211 | 区块 | 　　　↳ `button#drawWarehouseBtn` | 文本「仓库」 |
| <a id="u-bb002b1c0f"></a>L214 | 区块 | 　　↳ `button#singleBtn.draw-cta` |  |
| <a id="u-078e696f12"></a>L215 | 区块 | 　　↳ `button#tenBtn.draw-cta.hot` |  |
| <a id="u-20eaa9dd91"></a>L216 | 区块 | 　　↳ `button#manyBtn.draw-cta` |  |
| <a id="u-6f5988f10f"></a>L219–228 | 区块 | 　　↳ `section#drawResultsPanel.panel.draw-results-panel.hidden` | 抽卡结果浮层，初始 `hidden`，CSS 把它固定在屏幕底部居中（`position: fixed`，`z-index: 66`，内部可滚动）。`renderResults()` 在 `S.lastResults` 非空且 `S.resultsOpen` 为真时显示它：`#resultSummary` 写「抽取 N 次 · 消耗 X 缘元 · 新点亮 · 自动售卖」汇总，`#results` 里生成 `.pass-tile`，点击或按 Enter/空格打开 3D 检视器。`#drawResultsClose` 或 Esc 调 `closeDrawResults()` 关闭，切到其他视图或换卡池也会关掉。 |
| <a id="u-5f9bb62f78"></a>L223 | 区块 | 　　　↳ `p#resultSummary.muted` |  |
| <a id="u-671d67c2e2"></a>L225 | 区块 | 　　　↳ `button#drawResultsClose.icon-btn` | 文本「×」 |
| <a id="u-435ceafa74"></a>L227 | 区块 | 　　　↳ `div#results.result-grid` |  |
| <a id="u-faf5eeb54c"></a>L231–359 | 区块 | 　↳ `section#view-market.view.hidden.market-view` | 模拟股市视图，初始隐藏。依次是行情列表 `.mk-board`、报价与图表 `.mk-main`、手机和中屏底部的下单按钮、下单面板 `.mk-ticket`、持仓资讯榜单面板 `.mk-panel` 和爆仓闪光层，内容由 `market.js` 填充。宽屏三栏；中屏与手机的下单面板是抽屉；手机把列表和详情分成两级。 |
| <a id="u-ef1b7bac59"></a>L234 | 区块 | 　　↳ `button#marketBrief.mk-brief` |  |
| <a id="u-cf9bdfbee1"></a>L236–241 | 区块 | 　　↳ `div#marketFilters.mk-chips` | 行情列表的筛选按钮：全部、自选、期货、股票（`data-filter`）。 |
| <a id="u-c345c30b1f"></a>L243–248 | 区块 | 　　↳ `div#marketSort.mk-cols` | 行情列表的表头，名称、最新价、涨跌幅可点击排序（`data-sort`）。 |
| <a id="u-d7d44a9c50"></a>L249 | 区块 | 　　↳ `div#marketSymbols.mk-symbols` |  |
| <a id="u-23cf59c6a7"></a>L256 | 区块 | 　　↳ `h2#marketName` | 文本「模拟股市」 |
| <a id="u-8207e61c8c"></a>L257 | 区块 | 　　↳ `span#marketCode.mk-code` |  |
| <a id="u-1103332de0"></a>L258 | 区块 | 　　↳ `button#marketStar.mk-star` |  |
| <a id="u-64df1fc61e"></a>L261 | 区块 | 　　↳ `strong#marketPrice.mk-price` |  |
| <a id="u-47f2a9b8d7"></a>L261 | 区块 | 　　↳ `span#marketChange` |  |
| <a id="u-c71ca60e73"></a>L262 | 区块 | 　　↳ `dl#marketStats.mk-stats` |  |
| <a id="u-1d1cd70324"></a>L264 | 区块 | 　　↳ `button#marketTicker.mk-ticker` |  |
| <a id="u-1170b9efbf"></a>L266 | 区块 | 　　↳ `div#marketFrames.mk-frames` |  |
| <a id="u-3404d74ff8"></a>L267 | 区块 | 　　↳ `div#marketIndicators.mk-indicators` |  |
| <a id="u-bfe068857b"></a>L270 | 区块 | 　　↳ `div#marketLegend.mk-legend` |  |
| <a id="u-9326520184"></a>L271 | 区块 | 　　↳ `canvas#marketChart.mk-chart` |  |
| <a id="u-5dd5368e59"></a>L272 | 区块 | 　　↳ `div#marketTip.mk-tip` |  |
| <a id="u-372ba1f068"></a>L273 | 区块 | 　　↳ `p#marketReadout.mk-readout` | 文本「正在载入行情」 |
| <a id="u-05005f7b4c"></a>L275 | 区块 | 　　↳ `span#marketLong` |  |
| <a id="u-af2db18f4b"></a>L275 | 区块 | 　　↳ `div#marketCrowdBar.mk-crowd-bar` |  |
| <a id="u-3d83358649"></a>L275 | 区块 | 　　↳ `span#marketShort` |  |
| <a id="u-6bb540cd28"></a>L276 | 区块 | 　　↳ `div#marketMine.mk-mine` |  |
| <a id="u-8b5aef503a"></a>L288 | 区块 | 　　↳ `strong#marketSheetTitle` |  |
| <a id="u-f0a1e65168"></a>L291–294 | 区块 | 　　↳ `div#marketModes.mk-modes` | 下单面板顶部的囤股与杠杆切换（`data-mode`）。 |
| <a id="u-f64a04700c"></a>L295–313 | 区块 | 　　↳ `form#marketSpotForm.mk-form` | 囤股表单：买入与卖出切换、买入金额和按余额比例快填、卖出比例、预估和提交按钮。 |
| <a id="u-b90e5e0217"></a>L296–299 | 区块 | 　　　↳ `div#marketActions.mk-seg.mk-sides` | 囤股的买入与卖出切换（`data-action`）。 |
| <a id="u-8861e4764e"></a>L300–309 | 区块 | 　　　↳ `div#marketBuyBox.mk-box` | 囤股买入区：金额输入、可用余额和按余额比例快填；切到卖出时隐藏。 |
| <a id="u-112e35c22c"></a>L302 | 区块 | 　　　　↳ `input#marketAmount` |  |
| <a id="u-48cddc156e"></a>L310 | 区块 | 　　　↳ `div#marketSellBox.mk-box.hidden` |  |
| <a id="u-95d8aebf43"></a>L311 | 区块 | 　　　↳ `dl#marketSpotEstimate.mk-estimate` |  |
| <a id="u-268b8b3421"></a>L312 | 区块 | 　　　↳ `button#marketBuy.mk-submit.mk-bg-up` | 文本「买入」 |
| <a id="u-1c33266bfc"></a>L314–338 | 区块 | 　　↳ `form#marketForm.mk-form.hidden` | 杠杆下单表单，默认隐藏：方向、保证金、杠杆倍数、可展开的止盈止损、预估和提交按钮。 |
| <a id="u-9080d958b9"></a>L315–318 | 区块 | 　　　↳ `div#marketSides.mk-seg.mk-sides` | 做多、做空方向按钮，`data-side` 为 `long` 或 `short`。 |
| <a id="u-33d74c77b5"></a>L320 | 区块 | 　　　↳ `input#marketMargin` |  |
| <a id="u-2d6d5fe0c9"></a>L328 | 区块 | 　　　↳ `div#marketLeverages.mk-seg` |  |
| <a id="u-7f6382ccdc"></a>L332 | 区块 | 　　　↳ `input#marketTp` |  |
| <a id="u-3a799e5b58"></a>L333 | 区块 | 　　　↳ `input#marketSl` |  |
| <a id="u-608b0fc46f"></a>L336 | 区块 | 　　　↳ `dl#marketEstimate.mk-estimate` |  |
| <a id="u-136d155b38"></a>L337 | 区块 | 　　　↳ `button#marketSubmit.mk-submit.mk-bg-up` | 文本「做多」 |
| <a id="u-5f5e1e64e6"></a>L344–349 | 区块 | 　　↳ `div#marketTabs` | 持仓、资讯、榜单标签（`data-tab`）；「行情」标签只在手机上显示，手机列表页用这组标签切换。 |
| <a id="u-345e5308ac"></a>L350 | 区块 | 　　↳ `button#marketRules.link-btn` | 文本「规则」 |
| <a id="u-5a65dee132"></a>L353 | 区块 | 　　↳ `div#marketAccount.mk-account` |  |
| <a id="u-1fcb9edd55"></a>L354 | 区块 | 　　↳ `div#marketSubs.mk-chips` |  |
| <a id="u-9acba4ad9f"></a>L355 | 区块 | 　　↳ `div#marketPanel.mk-list` |  |
| <a id="u-98d7944637"></a>L358 | 区块 | 　　↳ `div#marketFlash.mk-flash` |  |
| <a id="u-0cb8a12497"></a>L361–376 | 区块 | 　↳ `section#view-inventory.view.hidden` | 通行证仓库视图，初始 `hidden`，顶部的返回按钮（`data-sub-back`）回到进来之前的页面。标题行有摘要 `#inventorySummary` 和有重复时才显示的「整理重复」按钮 `#warehouseTidy`；下面是筛选条 `#warehouseBar`、和卡片格子 `#inventoryList`，都由 `warehouse.js` 填。 |
| <a id="u-33fdefa5df"></a>L369 | 区块 | 　　↳ `p#inventorySummary.muted` |  |
| <a id="u-d613f25297"></a>L371 | 区块 | 　　↳ `button#warehouseTidy.btn.wh-open` | 文本「整理重复」 |
| <a id="u-e8358d2a84"></a>L373 | 区块 | 　　↳ `div#warehouseBar.wh-bar` |  |
| <a id="u-592631599d"></a>L374 | 区块 | 　　↳ `div#inventoryList.inventory-list` |  |
| <a id="u-d03f343798"></a>L378–395 | 区块 | 　↳ `section#view-collection.view.hidden` | 图鉴视图，初始 `hidden`，由 `renderCollectionView()` 渲染。包含返回按钮（`data-sub-back`）、汇总 `#collectionSummary`、按期筛选的下拉框 `#collectionIssue`（「全部来源」加各期，`change` 时重渲染）、「我的展示」面板 `#collectionShowcase`（按钮带 `data-showcase-action`：`view`、`pick`、`share`、`reset`、`draw`）和图鉴列表 `#collectionGrid`（每期一个 `details.dex-source`，其中的 `.dex-form` 按钮点击后调 `openCodexFormViewer`）。 |
| <a id="u-18fc142a72"></a>L386 | 区块 | 　　↳ `p#collectionSummary.muted` |  |
| <a id="u-386f77a3c4"></a>L389 | 区块 | 　　↳ `select#collectionIssue` |  |
| <a id="u-a1776be8b1"></a>L392 | 区块 | 　　↳ `div#collectionShowcase.codex-showcase` |  |
| <a id="u-5ddacbd08c"></a>L393 | 区块 | 　　↳ `div#collectionGrid.collection-grid` |  |
| <a id="u-7d36d8e9c4"></a>L397–429 | 区块 | 　↳ `section#view-me.view.hidden.me-view` | 「我的」视图：账号卡（点头像和名字可编辑资料，编号与绑定状态、游客可见的绑定按钮、缘元与图鉴等三项数字）、仓库/图鉴/签到/自动售卖/概率入口、卡片画质 `#meQuality`（内容由 `quality.js` 画）、暗色模式开关、下载 APP 或检查更新一行 `#meApp`（由 `update.js` 控制），最下面的 `.me-exit` 里是退出账号按钮和游客才有的注销文字按钮。账号信息由 `renderHeader` 更新，数字由 `renderMeView` 更新。 |
| <a id="u-df833ea4af"></a>L400 | 区块 | 　　↳ `span#meAvatar` |  |
| <a id="u-09184377af"></a>L402 | 区块 | 　　↳ `span#meName` |  |
| <a id="u-93b5443bd2"></a>L403 | 区块 | 　　↳ `span#playerLine.player-line` |  |
| <a id="u-f6f1970671"></a>L406 | 区块 | 　　↳ `button#bindButton.btn.primary.hidden` | 文本「绑定账号」 |
| <a id="u-4e4d2ae17b"></a>L407 | 区块 | 　　↳ `dl#meStats.me-stats` |  |
| <a id="u-c882d6d847"></a>L409–415 | 区块 | 　　↳ `nav.panel.me-list` | 「我的」页的入口列表：带 `data-view` 的两行进入仓库和图鉴，带 `data-action` 的三行打开签到与低保、自动售卖、抽卡概率弹窗。 |
| <a id="u-1c6feb903e"></a>L410 | 区块 | 　　　↳ `span#meInventory.me-value` |  |
| <a id="u-e8f8150cb1"></a>L411 | 区块 | 　　　↳ `span#meCollection.me-value` |  |
| <a id="u-819bbc1327"></a>L413 | 区块 | 　　　↳ `span#meAutoSell.me-value` |  |
| <a id="u-792948dc66"></a>L417 | 区块 | 　　↳ `button#meQuality.me-row` |  |
| <a id="u-6e88c0fe8c"></a>L419–421 | 区块 | 　　↳ `button#themeToggle.theme-switch` | 抽屉底部的暗色模式开关（`role="switch"`），点击调 `toggleTheme()`：先用 `animateThemeWash` 播放过渡，再由 `applyTheme` 切换 `body` 的 `theme-dark`/`theme-light` 类。`applyTheme` 同时更新它的 `aria-checked`（CSS 据此移动滑块）、把 `meta[name="theme-color"]` 改成 `#000000` 或 `#f4f7f8`，并把选择写入 `localStorage` 的 `ark-theme`。 |
| <a id="u-c0835eea2a"></a>L423 | 区块 | 　　↳ `button#meApp.me-row.hidden` |  |
| <a id="u-9968fcba1d"></a>L426 | 区块 | 　　↳ `button#logoutButton.me-logout` | 文本「退出账号」 |
| <a id="u-39cc777856"></a>L427 | 区块 | 　　↳ `button#deleteGuestButton.me-delete.hidden` | 文本「注销游客账号」 |
| <a id="u-8b7d499c56"></a>L433–441 | 区块 | `div#modal.modal.hidden` | 全站通用弹窗，初始 `hidden`（固定全屏遮罩，`z-index: 60`），由标题 `#modalTitle`、内容区 `#modalBody` 和关闭按钮 `#modalClose` 组成。`openModal(title, html)` 写入标题和 HTML 后显示，`closeModal()` 隐藏并清空 `#modalBody`；点击遮罩空白处或按 Esc 也会关闭。找回密码、绑定账号、注销游客、自动售卖规则、概率表、公告/活动详情和自定义展示选择器都复用它。 |
| <a id="u-9a8484fb2b"></a>L436 | 区块 | ↳ `h3#modalTitle` |  |
| <a id="u-f12c0cb5d8"></a>L437 | 区块 | ↳ `button#modalClose.icon-btn` | 文本「×」 |
| <a id="u-85ac39838d"></a>L439 | 区块 | ↳ `div#modalBody` |  |
| <a id="u-e20a6a797b"></a>L443–459 | 区块 | `div#drawConfirm.draw-confirm.hidden` | 抽卡二次确认框，初始 `hidden`（全屏遮罩，`z-index: 65`，高于 `#modal`、低于 toast）。`openDrawConfirm(mode, count)` 先检查余额和混盒池剩余次数，通过后把待执行的抽卡存进 `S.pendingDraw`，并填写 `#drawConfirmTitle`、`#drawConfirmPool`、`#drawConfirmCost`、`#drawConfirmLeft`。`#drawConfirmOk` 调 `confirmPendingDraw()` 进而 `performDraw` 请求 `./api/draw`；`#drawConfirmClose`、`#drawConfirmCancel`、点击遮罩、按 Esc、安卓返回键或离开抽卡视图都调 `closeDrawConfirm()` 取消。 |
| <a id="u-b790b4d980"></a>L446 | 区块 | ↳ `h2#drawConfirmTitle` |  |
| <a id="u-377690778d"></a>L447 | 区块 | ↳ `button#drawConfirmClose.icon-btn` | 文本「×」 |
| <a id="u-cb0c2c5cd7"></a>L450 | 区块 | ↳ `dd#drawConfirmPool` |  |
| <a id="u-8234cf3e5a"></a>L451 | 区块 | ↳ `dd#drawConfirmCost` |  |
| <a id="u-0a8ef24e02"></a>L452 | 区块 | ↳ `dd#drawConfirmLeft` |  |
| <a id="u-517fd0e14f"></a>L455 | 区块 | ↳ `button#drawConfirmCancel.btn` | 文本「取消」 |
| <a id="u-941fd96a3d"></a>L456 | 区块 | ↳ `button#drawConfirmOk.btn.primary` | 文本「确认抽卡」 |
| <a id="u-bd8cb9f997"></a>L461 | 区块 | `div#toast.toast.hidden` | 全局轻提示条，初始 `hidden`，固定在屏幕底部居中（`z-index: 80`，`role="status"`）。`showToast(message, tone)` 写入文案并把 `className` 重设为 `toast` 加可选的 `error` 或 `success`，3800ms 后由 `toastTimer` 重新加上 `hidden`；连续调用会重置计时。 |
| <a id="u-c830296605"></a>L463 | 区块 | `div#themeWash.theme-wash` | 切换明暗主题时的全屏过渡蒙层（`position: fixed`，`z-index: 70`，`pointer-events: none`，平时 `opacity: 0`）。`animateThemeWash(targetTheme)` 按目标主题给它设置一条渐变背景并加上 `active` 类，触发 `theme-wash` 和 `theme-pan` 两个 0.92s 的关键帧动画，980ms 后由 `themeWashTimer` 移除 `active`。 |
| <a id="u-fca20c50ac"></a>L465 | script | `script ./app.js?v=20261229-85 [type=module]` |  |
| <a id="u-f9c0a803ba"></a>L466 | 结构 | `</body>` |  |
| <a id="u-5786e38a1e"></a>L467 | 结构 | `</html>` |  |

**内联脚本**

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-44e7149f3a"></a>L28–57 | 语句 | ↳ `(IIFE)()` | 启动前的内联脚本本体：先定明暗并写到 `body` 的类名上，再挂好 `window.arkLoaded` 和 `window.arkLoadFailed`。 |  |
| <a id="u-6476890f13"></a>L28–57 | 回调 | 　↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9fd2d1fa19"></a>L39–41 | 函数 | 　　↳ `window.arkLoaded()` | 主脚本加载完成时调用（`script` 的 `onload`）：清掉自动重来的次数。 | ← [`window.arkLoadFailed`](#u-f8e857dbaf) |
| <a id="u-f8e857dbaf"></a>L42–56 | 函数 | 　　↳ `window.arkLoadFailed()` | 主脚本或它依赖的任一模块下载失败时调用（`script` 的 `onerror`）：自动刷新页面，最多三次，间隔逐次加长，次数记在 `sessionStorage`；还不行就在载入画面的提示处写明，藏起「点击屏幕跳过」，显示「重新加载」按钮。 | → [`window.arkLoaded`](#u-9fd2d1fa19) |
| <a id="u-d06ea1212c"></a>L49 | 回调 | 　　　↳ `setTimeout(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/manifest.webmanifest` <a id="f-496277817a"></a>

> Web App Manifest（PWA 清单），由 `index.html` 的 `<link rel="manifest" href="./manifest.webmanifest?v=<版本>">` 引用，让浏览器把主应用添加到主屏幕后以 `standalone` 方式运行。内容只有应用名称、`start_url`、显示模式、两个颜色和三个 PNG 图标（其中一个给系统裁形状），是纯静态文件，仓库内没有任何代码读取它。项目没有配套的 service worker，`app.js` 的 `cleanupLegacyWorkers()` 反而会在启动时注销本路径下遗留的 SW。

- 类型 json · 13 行 · 482 字节 · blob `56fe9c4a11` · 解析：JSON.parse + 结构推断 · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/index.html`](#f-25dac52eed)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-29688895da"></a>L1–13 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-11f76f430a"></a>`$` | object | 1 | 7 个键 | 清单根对象，共 7 个顶层字段：`name`、`short_name`、`start_url`、`display`、`background_color`、`theme_color`、`icons`。由浏览器在解析 `index.html` 的 `<link rel="manifest">` 时读取，仓库内的前后端代码都不读写它。 |
| <a id="u-9d6c179715"></a>`$.name` | string | 1 | `缘缘庄通行证`×1 | 应用全称，取值 `缘缘庄通行证`，与 `index.html` 的 `<title>` 一致。浏览器在安装提示、启动画面和任务切换器里显示它。 |
| <a id="u-3bff7bbe23"></a>`$.short_name` | string | 1 | `缘缘庄`×1 | 应用短名称，取值 `缘缘庄`，用于主屏幕图标下方等空间有限的位置。 |
| <a id="u-47cf2741b1"></a>`$.start_url` | string | 1 | `./`×1 | 从主屏幕启动时打开的地址，取值 `./`，相对清单自身的 URL 解析，即 `/_v024/minigames/pass/`。nginx 对这个路径直接返回 `index.html` 并带 `Cache-Control: no-store`。 |
| <a id="u-893abcd777"></a>`$.display` | string | 1 | `standalone`×1 | 显示模式，取值 `standalone`：安装后像独立应用一样打开，不显示浏览器地址栏和标签栏。页面内另有 `#fullscreenButton` 负责真正的全屏/沉浸模式，与此无关。 |
| <a id="u-208f77bf67"></a>`$.background_color` | string | 1 | `#0e1013`×1 | 启动画面的背景色，取值 `#0e1013`，与 `style.css` 中 `:root` 的 `--bg`（启动页、登录页的底色）一致，避免启动时闪色。 |
| <a id="u-a076a77a51"></a>`$.theme_color` | string | 1 | `#0e1013`×1 | 系统界面（状态栏、标题栏）的主题色，取值 `#0e1013`，即页面深色底。它只是清单里的初始值；页面内的状态栏颜色由 `index.html` 的 `<meta name="theme-color">` 决定，运行时 `setSystemBars()` 会按主题改成 `#16191e` 或 `#ffffff`。 |
| <a id="u-57b3860721"></a>`$.icons` | array | 1 | 长度 3 | 应用图标列表，共 3 项，都是 PNG：180 和 512 两个尺寸，以及给系统裁形状用的 `icon-mask-512.png`。 |
| <a id="u-5d6441fc9a"></a>`$.icons[]` | object | 3 | 3–4 个键 | 单个图标条目，含 `src`、`sizes`、`type` 三个字段，第三个另有 `purpose`，表示可以裁成系统要的形状。 |
| <a id="u-f4e735b66f"></a>`$.icons[].src` | string | 3 | `./icon-180.png?v=20261229-85`×1 `./icon-512.png?v=20261229-85`×1 `./icon-mask-512.png?v=20261229-85`×1 | 图标文件地址，相对清单 URL，带版本号，分别是 `./icon-180.png`、`./icon-512.png` 和 `./icon-mask-512.png`。 |
| <a id="u-eb058a77e0"></a>`$.icons[].sizes` | string | 3 | `180x180`×1 `512x512`×2 | 图标尺寸声明，`180x180` 或 `512x512`。 |
| <a id="u-c1a1264921"></a>`$.icons[].type` | string | 3 | `image/png`×3 | 图标的 MIME 类型，都是 `image/png`。 |
| <a id="u-10dfc0c5df"></a>`$.icons[].purpose` | string | 1 | `maskable`×1 | 图标用途，只有 `icon-mask-512.png` 写了 `maskable`，它的底色铺满、图案缩在安全区里，系统可以按自己的形状裁切。 |

### `public/_v024/minigames/pass/play/demo.html` <a id="f-850d4d785a"></a>

> 外壳零件的样例页，给写玩法页面的人看骨架和用法；合并时会删掉，别处不要引用。

- 类型 html · 98 行 · 5,118 字节 · blob `ca40637336` · 解析：parse5 · 索引单元 43
- 被引用：[`public/_v024/minigames/pass/play/demo.js`](03-frontend-js.md#f-3f1c97809b)
- 引用：[`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65)、[`public/_v024/minigames/pass/play/demo.js`](03-frontend-js.md#f-3f1c97809b)、[`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158)、[`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2)、[`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26)、[`public/_v024/minigames/pass/play/parts.css`](05-frontend-css.md#f-9778f930b7)、[`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0)、[`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513)、[`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab)、[`public/_v024/minigames/pass/play/sound.js`](03-frontend-js.md#f-a0cf01c595)、[`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-60c017b26b"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-4b79707acc"></a>L2 | 结构 | `<html>` |  |
| <a id="u-6ee2f055d5"></a>L3 | 结构 | `<head>` |  |
| <a id="u-2d139e50e0"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-0032f3bc58"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1, maximum-scale=1, user-…` |  |
| <a id="u-8af3c42901"></a>L6 | head | `meta color-scheme=light dark` |  |
| <a id="u-11d063b571"></a>L7 | head | `meta theme-color=#16191e` |  |
| <a id="u-8dfe335984"></a>L8 | head | `meta description=外壳零件一览，只用来看样子。` |  |
| <a id="u-95fa43b822"></a>L9 | head | `link[rel=icon] ../favicon.png?v=20261229-85` |  |
| <a id="u-ed79e7cf59"></a>L10 | head | `title: 外壳零件` |  |
| <a id="u-c10a84b56f"></a>L11 | script | `script ../play/theme.js?v=20261229-85` |  |
| <a id="u-8c56c83d66"></a>L12 | head | `link[rel=stylesheet] ../theme.css?v=20261229-85` |  |
| <a id="u-8a8461a004"></a>L13 | head | `link[rel=stylesheet] ../play/shell.css?v=20261229-85` |  |
| <a id="u-7278b7723d"></a>L14 | head | `link[rel=stylesheet] ../play/parts.css?v=20261229-85` |  |
| <a id="u-0756b0a446"></a>L15 | head | `link[rel=modulepreload] ../play/shell.js?v=20261229-85` |  |
| <a id="u-3af8b09f8b"></a>L16 | head | `link[rel=modulepreload] ../play/host.js?v=20261229-85` |  |
| <a id="u-176e1c4e4c"></a>L17 | head | `link[rel=modulepreload] ../play/net.js?v=20261229-85` |  |
| <a id="u-5419bc3873"></a>L18 | head | `link[rel=modulepreload] ../play/sheet.js?v=20261229-85` |  |
| <a id="u-ffd43f8fbb"></a>L19 | head | `link[rel=modulepreload] ../play/icons.js?v=20261229-85` |  |
| <a id="u-26753dd4d1"></a>L20 | head | `link[rel=modulepreload] ../play/sound.js?v=20261229-85` |  |
| <a id="u-7104a9d22d"></a>L21 | head | `link[rel=modulepreload] ../foley-synth.js?v=20261229-85` |  |
| <a id="u-24230caf11"></a>L22–25 | style | `style (inline)` | 样例页自己的排版：几个按钮排成一行、进度条之间留空。 |
| <a id="u-fe47e1974d"></a>L26 | 结构 | `</head>` |  |
| <a id="u-5eedc63665"></a>L27 | 结构 | `<body>` |  |
| <a id="u-396f6d7ffc"></a>L28–38 | 区块 | `header.pl-top` | 顶栏示例：头像和名字回主站、缘元、声音开关。 |
| <a id="u-de1ec9577a"></a>L40–91 | 区块 | `main#stage.pl-stage.is-fresh` | 内容区示例：海报、两列面板，带入场动画。 |
| <a id="u-2271325d29"></a>L41–45 | 区块 | ↳ `section.pl-poster` | 海报示例：斜纹、人物、标题和底部三项数据。 |
| <a id="u-63dc66fe57"></a>L48–57 | 区块 | ↳ `section.pl-panel` | 各种按钮的示例面板。 |
| <a id="u-fae745ab5a"></a>L58–66 | 区块 | ↳ `section.pl-panel` | 弹层、提示条和二级页的示例面板。 |
| <a id="u-51db02d822"></a>L67–70 | 区块 | ↳ `section.pl-panel` | 音效试听面板，按钮由 `demo.js` 放进来。 |
| <a id="u-15cb5c1fc7"></a>L69 | 区块 | 　↳ `div#sounds.demo-flow` |  |
| <a id="u-005309182e"></a>L73–76 | 区块 | ↳ `section.pl-panel` | 列表行示例，内容由 `demo.js` 放进来。 |
| <a id="u-d84e6f1933"></a>L75 | 区块 | 　↳ `div#rows.pl-rows` |  |
| <a id="u-e7988feb20"></a>L77–86 | 区块 | ↳ `section.pl-panel` | 标签、红点、缘元数量和进度条的示例面板。 |
| <a id="u-f812436280"></a>L87 | 区块 | ↳ `section#empty.pl-panel` | 空状态示例，内容由 `demo.js` 放进来。 |
| <a id="u-84d5b5e031"></a>L93 | 区块 | `nav.pl-tabs` | 底部导航示例，按钮由 `demo.js` 放进来。 |
| <a id="u-aa85fe8f6a"></a>L95 | 区块 | `noscript` | 浏览器关掉脚本时的提示。 |
| <a id="u-01f054e2c5"></a>L96 | script | `script ./demo.js?v=20261229-85 [type=module]` |  |
| <a id="u-2aa80cc231"></a>L97 | 结构 | `</body>` |  |
| <a id="u-a83766cf60"></a>L98 | 结构 | `</html>` |  |

**内联样式**

#### <a id="u-1ed0c00cb2"></a>L23–24 · (文件开头)

样例页里横排换行的 `.demo-flow` 和进度条间距。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-22131bcd76"></a>L23 | `.demo-flow` |  | 4 |
| <a id="u-5ec877de9e"></a>L24 | `.demo-flow + .pl-bar, .pl-bar + .pl-bar` |  | 1 |

### `public/_v024/minigames/pass/showcase.html` <a id="f-10efc68906"></a>

> 公开展示页骨架：打开 `showcase.html?u=<玩家号>` 查看某玩家的展示通行证，链接由 `app.js` 的 `copyShowcaseLink` 生成。引入 `showcase.css`、`card-viewer.css` 和模块脚本 `showcase.js`。

- 类型 html · 25 行 · 1,109 字节 · blob `a9e9695cdb` · 解析：parse5 · 带 BOM · 索引单元 19
- 被引用：[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-1433248ef8"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-9057bf8cd7"></a>L2 | 结构 | `<html>` |  |
| <a id="u-db85d157bb"></a>L3 | 结构 | `<head>` |  |
| <a id="u-5a96c8e41c"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-640114cab5"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1, viewport-fit=cover` |  |
| <a id="u-c34f33599c"></a>L6 | head | `meta theme-color=#eef0f3` |  |
| <a id="u-5b30ebf997"></a>L7 | head | `meta theme-color=#0e1013` |  |
| <a id="u-5af846fab7"></a>L8 | head | `title: 缘缘庄通行证 · 展示` |  |
| <a id="u-fb8b4429a0"></a>L9 | head | `link[rel=icon] ./favicon.png?v=20261229-85` |  |
| <a id="u-ae1c015da1"></a>L10 | head | `link[rel=stylesheet] ./showcase.css?v=20261229-85` |  |
| <a id="u-a74ef6cad7"></a>L11 | head | `link[rel=stylesheet] ./card-viewer.css?v=20261229-85` |  |
| <a id="u-f351fa134f"></a>L12 | 结构 | `</head>` |  |
| <a id="u-aaaa4afbf4"></a>L13 | 结构 | `<body>` |  |
| <a id="u-6c7e40d560"></a>L14–22 | 区块 | `main.showcase-shell` | 公开展示页的整页容器，撑满一屏，含品牌页眉和内容区 `#showcaseContent`。 |
| <a id="u-fa153b6da2"></a>L15–18 | 区块 | ↳ `header.showcase-brand` | 展示页页眉：左侧头像加站名、右侧「我也要抽」，都链接回 `./`。 |
| <a id="u-daa5a87c29"></a>L19–21 | 区块 | ↳ `section#showcaseContent.showcase-content` | 展示页的内容容器（`aria-live="polite"`），初始只有一行「正在读取展示…」。`showcase.js` 的 `load()` 读取查询参数 `u`，请求 `./api/public_showcase/{玩家号}` 后把它的 `innerHTML` 整体替换为 `.showcase-card`（卡名、期数、钢印号、磨损、展示号，以及 `#showcaseOpen3d` 和 `#showcaseCopyLink` 两个按钮），并在 120ms 后自动打开 3D 检视器。缺少 `u`、网络失败、接口报错或展示为空时，由 `renderError()` 换成 `.showcase-error` 提示。 |
| <a id="u-5ec505172a"></a>L23 | script | `script ./showcase.js?v=20261229-85 [type=module]` |  |
| <a id="u-024faaccd6"></a>L24 | 结构 | `</body>` |  |
| <a id="u-21ed2828ab"></a>L25 | 结构 | `</html>` |  |

### `public/_v024/minigames/pass/vendor/three.LICENSE.txt` <a id="f-fceed44257"></a>

> three.js 的 MIT 许可证，分发库文件时需要保留。

- 类型 text · 21 行 · 1,081 字节 · blob `cf78143040` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-95e7967eaf"></a>L1–21 | 文件 | `(整个文件)` | three.js 的 MIT 许可证原文，随库文件一起分发。 |

### `public/_v024/minigames/pass/vendor/three.core.min.js` <a id="f-35a5a5bf60"></a>

> three.js 0.180.0 的核心压缩文件，供 `three.module.min.js` 导入，由 `unbox.js` 间接使用。

- 类型 other · 6 行 · 381,124 字节 · blob `70c40977da` · 解析：整文件 · 索引单元 1
- 被引用：[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-bd340ef72e"></a>L1–6 | 文件 | `(整个文件)` | three.js 0.180.0 官方压缩版的核心部分，由 `three.module.min.js` 导入；取自 npm 包，未改动。 |

### `public/_v024/minigames/pass/vendor/three.module.min.js` <a id="f-dca4886b94"></a>

> three.js 0.180.0 的主模块压缩文件，由 `unbox.js` 按需导入，用于单抽的 3D 开盒。

- 类型 other · 6 行 · 338,908 字节 · blob `20d3c11276` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f)、[`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418)、[`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d)、[`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-785b21aee0"></a>L1–6 | 文件 | `(整个文件)` | three.js 0.180.0 官方压缩版的主模块，含 WebGL 渲染器，由 `unbox.js` 导入；取自 npm 包，未改动。 |

