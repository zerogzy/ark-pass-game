# 前端页面与清单

`public/_v024/minigames/pass/` 下的 HTML、图标与 PWA 清单。带 `id` 的元素、语义化区块都有条目；元素上的 class / data-* 见 [CSS 类索引](14-css-classes.md) 与 [交叉引用](13-xref.md)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/coin.svg`](#f-837682bcdb) | 12 | 1 | 缘元图标，圆形方孔的金币，主页和农庄共用。 |
| [`public/_v024/minigames/pass/farm/index.html`](#f-9b1cdd7149) | 149 | 66 | 农庄页的骨架：先定明暗主题，再放顶栏、正文、导航和弹层容器，按顺序加载样式、数值、规则引擎和各页脚本。 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82) | 100 | 1 | 本目录四个字体（Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC）的版权声明与 SIL Open Font License 1.1 授权文… |
| [`public/_v024/minigames/pass/fonts/print-latin.woff2`](#f-2b6f18994a) | 51 | 1 | 盒面与界面数字用的拉丁印刷体：Outfit 的可变字重子集，在 `ui.css` 里叫 `Pass Print`。 |
| [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](#f-4dd4c61e8b) | 22 | 1 | 盒面与挂绳用的窄体英文：Bebas Neue 的子集，在 `ui.css` 里叫 `Pass Narrow`。 |
| [`public/_v024/minigames/pass/fonts/print-sc.woff2`](#f-81ecbd5067) | 125 | 1 | 盒面汉字用的黑体：Noto Sans SC 的可变字重子集，在 `ui.css` 里叫 `Pass Print SC`。 |
| [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](#f-7398ebf86a) | 5 | 1 | 品牌名、登录标题和印章用的宋体：思源宋体粗体的子集，在 `ui.css` 里叫 `YYZ Serif`。 |
| [`public/_v024/minigames/pass/index.html`](#f-25dac52eed) | 468 | 193 | 主应用的单页骨架，线上由 nginx 在 `/_v024/minigames/pass/` 以 `Cache-Control: no-store` 提供。它静态声明了全部顶层区域… |
| [`public/_v024/minigames/pass/manifest.webmanifest`](#f-496277817a) | 13 | 14 | Web App Manifest（PWA 清单），由 `index.html` 的 `<link rel="manifest" href="./manifest.webmanif… |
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

### `public/_v024/minigames/pass/farm/index.html` <a id="f-9b1cdd7149"></a>

> 农庄页的骨架：先定明暗主题，再放顶栏、正文、导航和弹层容器，按顺序加载样式、数值、规则引擎和各页脚本。

- 类型 html · 149 行 · 8,204 字节 · blob `06495bace1` · 解析：parse5 · 索引单元 66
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

> 本目录四个字体（Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC）的版权声明与 SIL Open Font License 1.1 授权文本。

- 类型 text · 100 行 · 4,819 字节 · blob `8e6b56fbbb` · 解析：整文件 · 索引单元 1
- 引用：[`public/_v024/minigames/pass/fonts/print-latin.woff2`](#f-2b6f18994a)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](#f-4dd4c61e8b)、[`public/_v024/minigames/pass/fonts/print-sc.woff2`](#f-81ecbd5067)、[`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](#f-7398ebf86a)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-5614f7aa82"></a>L1–100 | 文件 | `(整个文件)` | 本目录四个字体的版权与授权文本（SIL Open Font License 1.1）：开头逐个列出 Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC 的版权声明，后面是许可证全文，随字体文件一起分发。 |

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

> 主应用的单页骨架，线上由 nginx 在 `/_v024/minigames/pass/` 以 `Cache-Control: no-store` 提供。它静态声明了全部顶层区域：入场画面 `#entry`（载入的第一帧写在页面里，其余由 `./intro.js` 补上）、游戏主壳 `#game`（顶栏、导航栏、六个视图）、通用弹窗 `#modal`、抽卡确认框 `#drawConfirm`、`#toast` 和 `#themeWash`，不含内联样式；`body` 开头有一段内联脚本（先定明暗，并在主脚本下载失败时自动重载），随后内联了一份 SVG 图标库。所有动态内容由文件末尾的模块脚本 `./app.js` 通过 `refs` 表按 id 抓取节点后填充，股市视图由 `./market.js` 填充，首页卡片由 `./home.js` 填充，下载与更新入口由 `./update.js` 控制，样式依次来自 `./theme.css`、`./style.css`、`./market.css`、`./ui.css`、`./draw.css`、`./warehouse.css`、`./reveal.css`、`./card-viewer.css`、`./intro.css` 和 `./update.css`；manifest、样式、脚本的 URL 都带版本戳 `?v=<版本>`，改前端时要更新，`./update.js` 靠 `app.js` 的版本戳判断页面是否有新版。

- 类型 html · 468 行 · 27,478 字节 · blob `a849cede39` · 解析：parse5 · 带 BOM · 索引单元 193
- 被引用：[`app/dev.js`](02-backend.md#f-533c6ec596)、[`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c)、[`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd)、[`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](#f-4dd4c61e8b)、[`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b)、[`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658)、[`public/_v024/minigames/pass/manifest.webmanifest`](#f-496277817a)、[`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1)、[`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea)、[`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)、[`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741)、[`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787)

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
| <a id="u-c1c7779f97"></a>L16 | head | `link[rel=stylesheet] ./draw.css?v=20261229-85` |  |
| <a id="u-8d2d6f96a6"></a>L17 | head | `link[rel=stylesheet] ./warehouse.css?v=20261229-85` |  |
| <a id="u-74cc52e5d0"></a>L18 | head | `link[rel=stylesheet] ./reveal.css?v=20261229-85` |  |
| <a id="u-b8fc36343b"></a>L19 | head | `link[rel=stylesheet] ./card-viewer.css?v=20261229-85` |  |
| <a id="u-ac3b0cb624"></a>L20 | head | `link[rel=stylesheet] ./intro.css?v=20261229-85` |  |
| <a id="u-3c48b3211a"></a>L21 | head | `link[rel=stylesheet] ./update.css?v=20261229-85` |  |
| <a id="u-82e5804344"></a>L22 | head | `link[rel=preload] ./fonts/print-narrow.woff2?v=20261229-85` |  |
| <a id="u-d88a43bf6a"></a>L23 | 结构 | `</head>` |  |
| <a id="u-2d99c2dde7"></a>L24 | 结构 | `<body>` |  |
| <a id="u-06b30991da"></a>L25–57 | script | `script (inline)` | 放在 `body` 最前面的内联脚本：样式出来之前按 `ark-theme` 或系统明暗给 `body` 加上主题类，免得闪一下；并提供 `window.arkLoaded` 与 `window.arkLoadFailed`，处理主脚本没下载完整的情况。 |
| <a id="u-290170f19a"></a>L58–77 | 区块 | `svg.icon-sprite` | 内联的 SVG 图标库：导航栏 5 个（首页、抽卡、农庄、股市、我的），其余给「我的」页、抽卡页和登录页用（盒子、图鉴、签到、编辑、售卖、概率、明暗、邮箱、密码、退出、下载等），页面里用 `<use href="#i-…">` 引用，颜色跟随文字。 |
| <a id="u-9f49a9f136"></a>L59 | 区块 | ↳ `symbol#i-home` |  |
| <a id="u-d41603a0f9"></a>L60 | 区块 | ↳ `symbol#i-draw` |  |
| <a id="u-f98b702e5f"></a>L61 | 区块 | ↳ `symbol#i-farm` |  |
| <a id="u-d5a097ba4d"></a>L62 | 区块 | ↳ `symbol#i-market` |  |
| <a id="u-60e589f788"></a>L63 | 区块 | ↳ `symbol#i-me` |  |
| <a id="u-2a8ec20281"></a>L64 | 区块 | ↳ `symbol#i-box` |  |
| <a id="u-75ccfc8bf4"></a>L65 | 区块 | ↳ `symbol#i-book` |  |
| <a id="u-c3520ec6f3"></a>L66 | 区块 | ↳ `symbol#i-gift` |  |
| <a id="u-909da13d23"></a>L67 | 区块 | ↳ `symbol#i-edit` |  |
| <a id="u-cb68121a9d"></a>L68 | 区块 | ↳ `symbol#i-sell` |  |
| <a id="u-d356d233b6"></a>L69 | 区块 | ↳ `symbol#i-odds` |  |
| <a id="u-ea2badd13c"></a>L70 | 区块 | ↳ `symbol#i-moon` |  |
| <a id="u-03cee672c4"></a>L71 | 区块 | ↳ `symbol#i-sun` |  |
| <a id="u-8c41380f95"></a>L72 | 区块 | ↳ `symbol#i-mail` |  |
| <a id="u-6be7121041"></a>L73 | 区块 | ↳ `symbol#i-lock` |  |
| <a id="u-c58f684b45"></a>L74 | 区块 | ↳ `symbol#i-exit` |  |
| <a id="u-fee5fece6f"></a>L75 | 区块 | ↳ `symbol#i-download` |  |
| <a id="u-29ed5a519d"></a>L76 | 区块 | ↳ `symbol#i-chevron` |  |
| <a id="u-e1977216f6"></a>L78 | 注释 | `载入动画的第一帧直接写在页面里，脚本还没到就能看见；其余部分由 intro.js 补上` |  |
| <a id="u-77706ed321"></a>L79–90 | 区块 | `section#entry.entry` | 入场画面 `#entry`：载入阶段的第一帧直接写在页面里（画布、百分数、进度条、提示和「点击屏幕跳过」），脚本还没到就能看见；大标题、角标和账号面板由 `intro.js` 补上。`#bootRetry` 是多次没加载成功时才显示的「重新加载」按钮。 |
| <a id="u-2178d0ef1a"></a>L87 | 区块 | ↳ `button#bootRetry.in-retry` | 文本「重新加载」 |
| <a id="u-8a7de9839c"></a>L92–432 | 区块 | `section#game.game.hidden` | 登录后的游戏主壳，初始 `hidden`，内含顶栏 `header.topbar`、导航栏 `nav.tab-bar` 和视图容器 `main.content`。`showGame()` 去掉它的 `hidden`，并给 `body` 加 `game-open`、给 `<html>` 加 `game-locked`（CSS 借此把页面变成固定 `100dvh`、禁止整页滚动的应用外壳）；`showEntry()` 再把它隐藏并移除这些类。 |
| <a id="u-52132c4ff1"></a>L93–122 | 区块 | ↳ `header.topbar` | 游戏顶栏：左侧是品牌区（头像 `face.webp`、「缘缘庄通行证」和 `YUANYUANZHUANG PASS`），右侧依次是余额胶囊 `#balanceWrap` 和全屏按钮 `#fullscreenButton`（安卓 APP 里隐藏）。余额由 `renderHeader()` 根据 `S.state` 更新；`body.game-open` 下顶栏的上内边距会加上 `env(safe-area-inset-top)`。 |
| <a id="u-adbd194379"></a>L105–114 | 区块 | 　↳ `div#balanceWrap.balance-wrap` | 余额按钮和余额浮层的定位容器（`position: relative`，浮层相对它绝对定位在右下方）。`initEvents()` 里的 `document` 级 `click` 监听用它判断点击是否落在外面：点到 `#balanceWrap` 之外就调 `closeBalancePopover()`。 |
| <a id="u-e54e58b198"></a>L106–109 | 区块 | 　　↳ `button#balanceButton.balance-pill` | 顶栏的缘元余额胶囊按钮，左侧是用 CSS 画的铜钱 `.coin-mark`：`#balance` 显示 `S.state.balance` 的紧凑写法（`formatCompactAmount`，满 1 万显示为「万」、满 1 亿显示为「亿」，最多两位小数）。点击调 `toggleBalancePopover()` 开关下方浮层，同时切换自身的 `open` 类和 `aria-expanded`。 |
| <a id="u-15ebffc15e"></a>L108 | 区块 | 　　　↳ `strong#balance` | 文本「0」 |
| <a id="u-70d09ee359"></a>L110–113 | 区块 | 　　↳ `div#balancePopover.balance-popover.hidden` | 余额浮层，初始 `hidden`，`#balanceExact` 显示未缩写的完整缘元整数（`formatExactAmount`，由 `renderHeader()` 写入）。由 `toggleBalancePopover()` 切换 `hidden`；点击 `#balanceWrap` 之外、按 Esc、打开主菜单、打开抽卡确认框以及 `showGame()`/`showEntry()` 都会把它关掉。 |
| <a id="u-16c1382dc4"></a>L112 | 区块 | 　　　↳ `div#balanceExact.balance-popover-value` | 文本「0」 |
| <a id="u-201d307685"></a>L115–120 | 区块 | 　↳ `button#fullscreenButton.fullscreen-btn` | 全屏切换按钮，点击调 `toggleFullscreen()`：优先用 Fullscreen API（含 `webkit` 前缀）让 `<html>` 全屏，浏览器不支持或请求失败时退化为给 `<html>` 加 `immersive` 类的「沉浸模式」并弹 toast 提示。内嵌 SVG 有 `.fs-enter` 和 `.fs-exit` 两条路径，CSS 按 `aria-pressed` 只显示其一；`syncFullscreenUi()` 负责更新 `aria-pressed`、`aria-label`、`title`（进入全屏 / 退出全屏 / 退出沉浸模式）并切换 `<html>` 的 `expanded-view` 类。 |
| <a id="u-e7087b7d3d"></a>L124–130 | 区块 | ↳ `nav.tab-bar` | 页面导航栏，五个 `.tab-link`：首页、抽卡、农庄、股市、我的，`data-view` 对应视图名，由 `setView` 切换 `active`。手机上固定在底部，宽屏时位于顶栏中间。 |
| <a id="u-f853ad3d6b"></a>L132–431 | 区块 | ↳ `main.content` | 六个页面视图（`#view-guide`、`#view-draw`、`#view-market`、`#view-inventory`、`#view-collection`、`#view-me`）的容器和滚动区，也是页面切换过渡作用的对象。`setView(view)` 通过切换各视图的 `hidden` 保证同一时刻只显示一个，并把 `refs.content.scrollTop` 归零；在 `body.game-open` 下它是纵向滚动的弹性区域，处于抽卡视图（`body.view-draw`）时 CSS 把它改成 `overflow: hidden`。 |
| <a id="u-4c195e94bf"></a>L133–191 | 区块 | 　↳ `section#view-guide.view.home-view` | 首页视图：轮播、今日（黄历、图鉴进度、签到）、行情、最近抽到、系统公告和活动六块。轮播、公告和活动由 `app.js` 的 `renderGuideView` 填充，其余由 `home.js` 填充。 |
| <a id="u-47a3d5fd99"></a>L134–142 | 区块 | 　　↳ `section.guide-carousel` | 首页推荐轮播：`#guideTrack` 里由 `renderGuideView()` 注入 `GUIDE_SLIDES` 的各张 `.guide-slide`，`showGuideSlide(index)` 用 `translateX(-N*100%)` 切换并更新圆点 `#guideDots` 和计数 `#guideCounter`（如 `1 / 4`）。`initEvents()` 给 `.guide-carousel-viewport` 绑了指针拖拽（位移达到 `max(42, 宽度*0.14)` 像素才翻页，拖动时加 `dragging` 类），并用 5500ms 的 `setInterval` 自动轮播；拖拽中、拖拽结束后 6500ms 内或 `#modal` 打开时暂停。点击幻灯片按钮（`data-slide-index`）时，`action` 为 `'draw'` 的跳到抽卡视图，其余用 `openGuideInfo` 弹出详情。 |
| <a id="u-95a450f365"></a>L136 | 区块 | 　　　↳ `div#guideTrack.guide-carousel-track` |  |
| <a id="u-197bebff87"></a>L139 | 区块 | 　　　↳ `div#guideDots.guide-dots` |  |
| <a id="u-d13f6c0c07"></a>L140 | 区块 | 　　　↳ `span#guideCounter.guide-counter` |  |
| <a id="u-9433007cbf"></a>L144–154 | 区块 | 　　↳ `section.panel.home-today` | 首页「今日」卡片：北京时间日期与宜忌、可点进图鉴的进度条，以及签到和低保按钮 `#homeWelfare`，由 `home.js` 渲染。 |
| <a id="u-e5604001b3"></a>L146 | 区块 | 　　　↳ `strong#almanacDay` |  |
| <a id="u-e1c42a4792"></a>L146 | 区块 | 　　　↳ `span#almanacMonth` |  |
| <a id="u-774a30147f"></a>L147 | 区块 | 　　　↳ `dl#almanacLines.almanac-lines` |  |
| <a id="u-85e53cea93"></a>L150 | 区块 | 　　　↳ `b#homeCodex` |  |
| <a id="u-9ea10110c3"></a>L151 | 区块 | 　　　↳ `i#homeCodexBar` |  |
| <a id="u-204e7dd396"></a>L153 | 区块 | 　　　↳ `div#homeWelfare.home-welfare` |  |
| <a id="u-31d2f7f0b7"></a>L156–162 | 区块 | 　　↳ `section.panel.home-market` | 首页「行情」卡片：大盘走势和涨跌幅靠前的标的，点「去股市」进入股市视图；内容由 `home.js` 填进 `#homeMarket`。 |
| <a id="u-bf87be95f5"></a>L161 | 区块 | 　　　↳ `div#homeMarket.home-market-body` |  |
| <a id="u-656a0ec86b"></a>L164–170 | 区块 | 　　↳ `section.panel.home-recent` | 首页「最近抽到」卡片：横向滑动的最近 10 张卡，点「仓库」进入仓库；内容由 `home.js` 填进 `#homeRecent`。 |
| <a id="u-fabe18bdc2"></a>L169 | 区块 | 　　　↳ `div#homeRecent.home-recent-list` |  |
| <a id="u-c89d16c044"></a>L172–180 | 区块 | 　　↳ `section.panel.notice-panel` | 首页的「系统公告」面板：`#noticeList` 由 `renderGuideView()` 按前端常量 `GUIDE_NOTICES`（当前 3 条）生成 `.notice-row` 按钮，点击某条用 `openGuideInfo` 在 `#modal` 里显示详情。右上角 `#noticeMore`（「更多」）调 `openNoticeMore()` 弹出全部公告列表。 |
| <a id="u-2da1e26c85"></a>L177 | 区块 | 　　　↳ `button#noticeMore.link-btn` | 文本「更多」 |
| <a id="u-8bce1cd000"></a>L179 | 区块 | 　　　↳ `div#noticeList.notice-list` |  |
| <a id="u-b9996008c3"></a>L182–190 | 区块 | 　　↳ `section.panel.event-panel` | 首页的「活动」面板：`#eventList` 由 `renderGuideView()` 按前端常量 `GUIDE_EVENTS`（当前 2 条）生成 `.event-card` 按钮，点击后用 `openGuideInfo` 显示活动时间和说明。右上角 `#eventMore`（「更多」）调 `openEventMore()` 弹出活动列表。 |
| <a id="u-fa337ddb77"></a>L187 | 区块 | 　　　↳ `button#eventMore.link-btn` | 文本「更多」 |
| <a id="u-40a0e86423"></a>L189 | 区块 | 　　　↳ `div#eventList.event-list` |  |
| <a id="u-5fdc8c1018"></a>L193–230 | 区块 | 　↳ `section#view-draw.view.hidden.draw-view` | 抽通行证视图，初始 `hidden`，激活时 `setView` 会给 `body` 加 `view-draw`。从上到下是卡池按钮条 `#poolList`（按钮带 `data-series`，点击调 `selectPool`）、主区 `#hero`（说明、待机盒子、本池卡面）、次要入口 `.draw-links`、抽卡按钮 `.draw-cta-row`（`#singleBtn` / `#tenBtn` / `#manyBtn`，点击调 `openDrawConfirm`）；另有抽卡结果面板 `#drawResultsPanel`。整体由 `renderDrawView()` 渲染。 |
| <a id="u-a6dcef2141"></a>L194 | 区块 | 　　↳ `div#poolList.draw-pools` |  |
| <a id="u-5247c87b83"></a>L196–207 | 区块 | 　　↳ `section#hero.draw-main` | 抽卡页主区：`.draw-info` 放卡池名 `#drawTitle`、说明 `#drawLede` 和轮换倒计时 `#drawPoolNote`（每秒刷新）；`#drawBox` 是待机盒子的容器，由 `createDrawStage` 填入平面盒面或 3D 画布；右侧是本池卡面入口 `#drawCodexBtn`。文字由 `renderDrawShowcase()` 填写。 |
| <a id="u-5bc32881f4"></a>L198 | 区块 | 　　　↳ `h1#drawTitle` |  |
| <a id="u-00df7f96c0"></a>L199 | 区块 | 　　　↳ `p#drawLede` |  |
| <a id="u-446037daa1"></a>L200 | 区块 | 　　　↳ `b#drawPoolNote` |  |
| <a id="u-12fb1ca269"></a>L202 | 区块 | 　　　↳ `div#drawBox.draw-box` |  |
| <a id="u-a1c18369b2"></a>L203–206 | 区块 | 　　　↳ `button#drawCodexBtn.draw-roster` | 本池卡面入口：`#drawShowcase` 放最多 6 张卡面，`#drawRoster` 写本池款数，`#drawRosterLit` 写已点亮数。点击后把图鉴的期数筛选切到当前卡池并打开图鉴视图。 |
| <a id="u-1e534b8295"></a>L204 | 区块 | 　　　　↳ `span#drawShowcase.draw-faces` |  |
| <a id="u-3afe3d6bc7"></a>L205 | 区块 | 　　　　↳ `b#drawRoster` |  |
| <a id="u-78b5fc9d34"></a>L205 | 区块 | 　　　　↳ `small#drawRosterLit` |  |
| <a id="u-c777d8560f"></a>L209–213 | 区块 | 　　↳ `nav.draw-links` | 抽卡页的次要入口：`#oddsBtn` 打开概率表，`#autoSellBtn` 打开自动售卖设置（文字和 `aria-pressed` 由 `renderActions` 写入开关状态），`#drawWarehouseBtn` 跳到仓库。 |
| <a id="u-eef4be1f55"></a>L210 | 区块 | 　　　↳ `button#oddsBtn` | 文本「概率」 |
| <a id="u-839dddc78a"></a>L211 | 区块 | 　　　↳ `button#autoSellBtn` |  |
| <a id="u-39ee1ff353"></a>L212 | 区块 | 　　　↳ `button#drawWarehouseBtn` | 文本「仓库」 |
| <a id="u-715151466b"></a>L215 | 区块 | 　　↳ `button#singleBtn.draw-cta` |  |
| <a id="u-3a0cd49348"></a>L216 | 区块 | 　　↳ `button#tenBtn.draw-cta.hot` |  |
| <a id="u-68bbf11106"></a>L217 | 区块 | 　　↳ `button#manyBtn.draw-cta` |  |
| <a id="u-aa40cebf4e"></a>L220–229 | 区块 | 　　↳ `section#drawResultsPanel.panel.draw-results-panel.hidden` | 抽卡结果浮层，初始 `hidden`，CSS 把它固定在屏幕底部居中（`position: fixed`，`z-index: 66`，内部可滚动）。`renderResults()` 在 `S.lastResults` 非空且 `S.resultsOpen` 为真时显示它：`#resultSummary` 写「抽取 N 次 · 消耗 X 缘元 · 新点亮 · 自动售卖」汇总，`#results` 里生成 `.pass-tile`，点击或按 Enter/空格打开 3D 检视器。`#drawResultsClose` 或 Esc 调 `closeDrawResults()` 关闭，切到其他视图或换卡池也会关掉。 |
| <a id="u-7aabbdd673"></a>L224 | 区块 | 　　　↳ `p#resultSummary.muted` |  |
| <a id="u-745ec9d5ca"></a>L226 | 区块 | 　　　↳ `button#drawResultsClose.icon-btn` | 文本「×」 |
| <a id="u-0ab2f5319c"></a>L228 | 区块 | 　　　↳ `div#results.result-grid` |  |
| <a id="u-9d55c5a0d9"></a>L232–360 | 区块 | 　↳ `section#view-market.view.hidden.market-view` | 模拟股市视图，初始隐藏。依次是行情列表 `.mk-board`、报价与图表 `.mk-main`、手机和中屏底部的下单按钮、下单面板 `.mk-ticket`、持仓资讯榜单面板 `.mk-panel` 和爆仓闪光层，内容由 `market.js` 填充。宽屏三栏；中屏与手机的下单面板是抽屉；手机把列表和详情分成两级。 |
| <a id="u-92cda7cc64"></a>L235 | 区块 | 　　↳ `button#marketBrief.mk-brief` |  |
| <a id="u-73a837bb23"></a>L237–242 | 区块 | 　　↳ `div#marketFilters.mk-chips` | 行情列表的筛选按钮：全部、自选、期货、股票（`data-filter`）。 |
| <a id="u-8f1265c22a"></a>L244–249 | 区块 | 　　↳ `div#marketSort.mk-cols` | 行情列表的表头，名称、最新价、涨跌幅可点击排序（`data-sort`）。 |
| <a id="u-00d2ea3553"></a>L250 | 区块 | 　　↳ `div#marketSymbols.mk-symbols` |  |
| <a id="u-4d2c2b98b6"></a>L257 | 区块 | 　　↳ `h2#marketName` | 文本「模拟股市」 |
| <a id="u-5159eeb301"></a>L258 | 区块 | 　　↳ `span#marketCode.mk-code` |  |
| <a id="u-50479f9210"></a>L259 | 区块 | 　　↳ `button#marketStar.mk-star` |  |
| <a id="u-a000599875"></a>L262 | 区块 | 　　↳ `strong#marketPrice.mk-price` |  |
| <a id="u-fe38c7fe52"></a>L262 | 区块 | 　　↳ `span#marketChange` |  |
| <a id="u-b21f4ff059"></a>L263 | 区块 | 　　↳ `dl#marketStats.mk-stats` |  |
| <a id="u-377acd966e"></a>L265 | 区块 | 　　↳ `button#marketTicker.mk-ticker` |  |
| <a id="u-5c2b1a3000"></a>L267 | 区块 | 　　↳ `div#marketFrames.mk-frames` |  |
| <a id="u-bb07a6ffe3"></a>L268 | 区块 | 　　↳ `div#marketIndicators.mk-indicators` |  |
| <a id="u-2c40546768"></a>L271 | 区块 | 　　↳ `div#marketLegend.mk-legend` |  |
| <a id="u-e96c7c2020"></a>L272 | 区块 | 　　↳ `canvas#marketChart.mk-chart` |  |
| <a id="u-fbc1e0e809"></a>L273 | 区块 | 　　↳ `div#marketTip.mk-tip` |  |
| <a id="u-0f2a5cd6c0"></a>L274 | 区块 | 　　↳ `p#marketReadout.mk-readout` | 文本「正在载入行情」 |
| <a id="u-a3e6e269c7"></a>L276 | 区块 | 　　↳ `span#marketLong` |  |
| <a id="u-939bd1883f"></a>L276 | 区块 | 　　↳ `div#marketCrowdBar.mk-crowd-bar` |  |
| <a id="u-a9e8187fc5"></a>L276 | 区块 | 　　↳ `span#marketShort` |  |
| <a id="u-b7eb4cb050"></a>L277 | 区块 | 　　↳ `div#marketMine.mk-mine` |  |
| <a id="u-3a0bdccc59"></a>L289 | 区块 | 　　↳ `strong#marketSheetTitle` |  |
| <a id="u-8ed482c2fc"></a>L292–295 | 区块 | 　　↳ `div#marketModes.mk-modes` | 下单面板顶部的囤股与杠杆切换（`data-mode`）。 |
| <a id="u-eee34692df"></a>L296–314 | 区块 | 　　↳ `form#marketSpotForm.mk-form` | 囤股表单：买入与卖出切换、买入金额和按余额比例快填、卖出比例、预估和提交按钮。 |
| <a id="u-f1329feac0"></a>L297–300 | 区块 | 　　　↳ `div#marketActions.mk-seg.mk-sides` | 囤股的买入与卖出切换（`data-action`）。 |
| <a id="u-d825cdc006"></a>L301–310 | 区块 | 　　　↳ `div#marketBuyBox.mk-box` | 囤股买入区：金额输入、可用余额和按余额比例快填；切到卖出时隐藏。 |
| <a id="u-3436216c51"></a>L303 | 区块 | 　　　　↳ `input#marketAmount` |  |
| <a id="u-69f97e6981"></a>L311 | 区块 | 　　　↳ `div#marketSellBox.mk-box.hidden` |  |
| <a id="u-d4f94a622e"></a>L312 | 区块 | 　　　↳ `dl#marketSpotEstimate.mk-estimate` |  |
| <a id="u-e87e970916"></a>L313 | 区块 | 　　　↳ `button#marketBuy.mk-submit.mk-bg-up` | 文本「买入」 |
| <a id="u-4b82abd8a3"></a>L315–339 | 区块 | 　　↳ `form#marketForm.mk-form.hidden` | 杠杆下单表单，默认隐藏：方向、保证金、杠杆倍数、可展开的止盈止损、预估和提交按钮。 |
| <a id="u-343b070fba"></a>L316–319 | 区块 | 　　　↳ `div#marketSides.mk-seg.mk-sides` | 做多、做空方向按钮，`data-side` 为 `long` 或 `short`。 |
| <a id="u-0721d8e81b"></a>L321 | 区块 | 　　　↳ `input#marketMargin` |  |
| <a id="u-f9299dd235"></a>L329 | 区块 | 　　　↳ `div#marketLeverages.mk-seg` |  |
| <a id="u-1d8ccf3a2e"></a>L333 | 区块 | 　　　↳ `input#marketTp` |  |
| <a id="u-42f47f0cd0"></a>L334 | 区块 | 　　　↳ `input#marketSl` |  |
| <a id="u-cf9ea141cc"></a>L337 | 区块 | 　　　↳ `dl#marketEstimate.mk-estimate` |  |
| <a id="u-fe9bbe7840"></a>L338 | 区块 | 　　　↳ `button#marketSubmit.mk-submit.mk-bg-up` | 文本「做多」 |
| <a id="u-d40726e7e2"></a>L345–350 | 区块 | 　　↳ `div#marketTabs` | 持仓、资讯、榜单标签（`data-tab`）；「行情」标签只在手机上显示，手机列表页用这组标签切换。 |
| <a id="u-e729286716"></a>L351 | 区块 | 　　↳ `button#marketRules.link-btn` | 文本「规则」 |
| <a id="u-3b6b22206c"></a>L354 | 区块 | 　　↳ `div#marketAccount.mk-account` |  |
| <a id="u-8ed7acaa96"></a>L355 | 区块 | 　　↳ `div#marketSubs.mk-chips` |  |
| <a id="u-3b59400f88"></a>L356 | 区块 | 　　↳ `div#marketPanel.mk-list` |  |
| <a id="u-c9a71e4aaf"></a>L359 | 区块 | 　　↳ `div#marketFlash.mk-flash` |  |
| <a id="u-c37bb129dc"></a>L362–377 | 区块 | 　↳ `section#view-inventory.view.hidden` | 通行证仓库视图，初始 `hidden`，顶部的返回按钮（`data-sub-back`）回到进来之前的页面。标题行有摘要 `#inventorySummary` 和有重复时才显示的「整理重复」按钮 `#warehouseTidy`；下面是筛选条 `#warehouseBar`、和卡片格子 `#inventoryList`，都由 `warehouse.js` 填。 |
| <a id="u-ecda8dc3e4"></a>L370 | 区块 | 　　↳ `p#inventorySummary.muted` |  |
| <a id="u-ab4d8a678d"></a>L372 | 区块 | 　　↳ `button#warehouseTidy.btn.wh-open` | 文本「整理重复」 |
| <a id="u-2b5aea9a93"></a>L374 | 区块 | 　　↳ `div#warehouseBar.wh-bar` |  |
| <a id="u-6ff13e8f47"></a>L375 | 区块 | 　　↳ `div#inventoryList.inventory-list` |  |
| <a id="u-573fe04ffe"></a>L379–396 | 区块 | 　↳ `section#view-collection.view.hidden` | 图鉴视图，初始 `hidden`，由 `renderCollectionView()` 渲染。包含返回按钮（`data-sub-back`）、汇总 `#collectionSummary`、按期筛选的下拉框 `#collectionIssue`（「全部来源」加各期，`change` 时重渲染）、「我的展示」面板 `#collectionShowcase`（按钮带 `data-showcase-action`：`view`、`pick`、`share`、`reset`、`draw`）和图鉴列表 `#collectionGrid`（每期一个 `details.dex-source`，其中的 `.dex-form` 按钮点击后调 `openCodexFormViewer`）。 |
| <a id="u-ee7095ae94"></a>L387 | 区块 | 　　↳ `p#collectionSummary.muted` |  |
| <a id="u-8b930cd95b"></a>L390 | 区块 | 　　↳ `select#collectionIssue` |  |
| <a id="u-b94cfc645c"></a>L393 | 区块 | 　　↳ `div#collectionShowcase.codex-showcase` |  |
| <a id="u-c2bfcee825"></a>L394 | 区块 | 　　↳ `div#collectionGrid.collection-grid` |  |
| <a id="u-c9617dcf2c"></a>L398–430 | 区块 | 　↳ `section#view-me.view.hidden.me-view` | 「我的」视图：账号卡（点头像和名字可编辑资料，编号与绑定状态、游客可见的绑定按钮、缘元与图鉴等三项数字）、仓库/图鉴/签到/自动售卖/概率入口、卡片画质 `#meQuality`（内容由 `quality.js` 画）、暗色模式开关、下载 APP 或检查更新一行 `#meApp`（由 `update.js` 控制），最下面的 `.me-exit` 里是退出账号按钮和游客才有的注销文字按钮。账号信息由 `renderHeader` 更新，数字由 `renderMeView` 更新。 |
| <a id="u-a98e510162"></a>L401 | 区块 | 　　↳ `span#meAvatar` |  |
| <a id="u-1dcfb93b3e"></a>L403 | 区块 | 　　↳ `span#meName` |  |
| <a id="u-7e917c6451"></a>L404 | 区块 | 　　↳ `span#playerLine.player-line` |  |
| <a id="u-f64717e77d"></a>L407 | 区块 | 　　↳ `button#bindButton.btn.primary.hidden` | 文本「绑定账号」 |
| <a id="u-5f9f8cb719"></a>L408 | 区块 | 　　↳ `dl#meStats.me-stats` |  |
| <a id="u-a9c4c18db4"></a>L410–416 | 区块 | 　　↳ `nav.panel.me-list` | 「我的」页的入口列表：带 `data-view` 的两行进入仓库和图鉴，带 `data-action` 的三行打开签到与低保、自动售卖、抽卡概率弹窗。 |
| <a id="u-7f1f8bb03e"></a>L411 | 区块 | 　　　↳ `span#meInventory.me-value` |  |
| <a id="u-8a1d5b6787"></a>L412 | 区块 | 　　　↳ `span#meCollection.me-value` |  |
| <a id="u-90889ad6d3"></a>L414 | 区块 | 　　　↳ `span#meAutoSell.me-value` |  |
| <a id="u-8baa875a35"></a>L418 | 区块 | 　　↳ `button#meQuality.me-row` |  |
| <a id="u-d082e0cfac"></a>L420–422 | 区块 | 　　↳ `button#themeToggle.theme-switch` | 抽屉底部的暗色模式开关（`role="switch"`），点击调 `toggleTheme()`：先用 `animateThemeWash` 播放过渡，再由 `applyTheme` 切换 `body` 的 `theme-dark`/`theme-light` 类。`applyTheme` 同时更新它的 `aria-checked`（CSS 据此移动滑块）、把 `meta[name="theme-color"]` 改成 `#000000` 或 `#f4f7f8`，并把选择写入 `localStorage` 的 `ark-theme`。 |
| <a id="u-0f0f19f39b"></a>L424 | 区块 | 　　↳ `button#meApp.me-row.hidden` |  |
| <a id="u-bf535238cc"></a>L427 | 区块 | 　　↳ `button#logoutButton.me-logout` | 文本「退出账号」 |
| <a id="u-c6d27047ec"></a>L428 | 区块 | 　　↳ `button#deleteGuestButton.me-delete.hidden` | 文本「注销游客账号」 |
| <a id="u-ba00e20efc"></a>L434–442 | 区块 | `div#modal.modal.hidden` | 全站通用弹窗，初始 `hidden`（固定全屏遮罩，`z-index: 60`），由标题 `#modalTitle`、内容区 `#modalBody` 和关闭按钮 `#modalClose` 组成。`openModal(title, html)` 写入标题和 HTML 后显示，`closeModal()` 隐藏并清空 `#modalBody`；点击遮罩空白处或按 Esc 也会关闭。找回密码、绑定账号、注销游客、自动售卖规则、概率表、公告/活动详情和自定义展示选择器都复用它。 |
| <a id="u-48dc87c83c"></a>L437 | 区块 | ↳ `h3#modalTitle` |  |
| <a id="u-0a50e3b856"></a>L438 | 区块 | ↳ `button#modalClose.icon-btn` | 文本「×」 |
| <a id="u-5405ae45aa"></a>L440 | 区块 | ↳ `div#modalBody` |  |
| <a id="u-054c6f5c7c"></a>L444–460 | 区块 | `div#drawConfirm.draw-confirm.hidden` | 抽卡二次确认框，初始 `hidden`（全屏遮罩，`z-index: 65`，高于 `#modal`、低于 toast）。`openDrawConfirm(mode, count)` 先检查余额和混盒池剩余次数，通过后把待执行的抽卡存进 `S.pendingDraw`，并填写 `#drawConfirmTitle`、`#drawConfirmPool`、`#drawConfirmCost`、`#drawConfirmLeft`。`#drawConfirmOk` 调 `confirmPendingDraw()` 进而 `performDraw` 请求 `./api/draw`；`#drawConfirmClose`、`#drawConfirmCancel`、点击遮罩、按 Esc、安卓返回键或离开抽卡视图都调 `closeDrawConfirm()` 取消。 |
| <a id="u-17a7c6f011"></a>L447 | 区块 | ↳ `h2#drawConfirmTitle` |  |
| <a id="u-a1dca9a209"></a>L448 | 区块 | ↳ `button#drawConfirmClose.icon-btn` | 文本「×」 |
| <a id="u-149271b43f"></a>L451 | 区块 | ↳ `dd#drawConfirmPool` |  |
| <a id="u-17a94c79d2"></a>L452 | 区块 | ↳ `dd#drawConfirmCost` |  |
| <a id="u-f7cdfe0db8"></a>L453 | 区块 | ↳ `dd#drawConfirmLeft` |  |
| <a id="u-e88f5b4134"></a>L456 | 区块 | ↳ `button#drawConfirmCancel.btn` | 文本「取消」 |
| <a id="u-179e17e97b"></a>L457 | 区块 | ↳ `button#drawConfirmOk.btn.primary` | 文本「确认抽卡」 |
| <a id="u-5ffa39b297"></a>L462 | 区块 | `div#toast.toast.hidden` | 全局轻提示条，初始 `hidden`，固定在屏幕底部居中（`z-index: 80`，`role="status"`）。`showToast(message, tone)` 写入文案并把 `className` 重设为 `toast` 加可选的 `error` 或 `success`，3800ms 后由 `toastTimer` 重新加上 `hidden`；连续调用会重置计时。 |
| <a id="u-4664f86f31"></a>L464 | 区块 | `div#themeWash.theme-wash` | 切换明暗主题时的全屏过渡蒙层（`position: fixed`，`z-index: 70`，`pointer-events: none`，平时 `opacity: 0`）。`animateThemeWash(targetTheme)` 按目标主题给它设置一条渐变背景并加上 `active` 类，触发 `theme-wash` 和 `theme-pan` 两个 0.92s 的关键帧动画，980ms 后由 `themeWashTimer` 移除 `active`。 |
| <a id="u-4e2dcc2393"></a>L466 | script | `script ./app.js?v=20261229-85 [type=module]` |  |
| <a id="u-f359d4b58e"></a>L467 | 结构 | `</body>` |  |
| <a id="u-2cbccc9ee9"></a>L468 | 结构 | `</html>` |  |

**内联脚本**

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e0a99bf315"></a>L27–56 | 语句 | ↳ `(IIFE)()` | 启动前的内联脚本本体：先定明暗并写到 `body` 的类名上，再挂好 `window.arkLoaded` 和 `window.arkLoadFailed`。 |  |
| <a id="u-0ec5d93306"></a>L27–56 | 回调 | 　↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-236b3878c8"></a>L38–40 | 函数 | 　　↳ `window.arkLoaded()` | 主脚本加载完成时调用（`script` 的 `onload`）：清掉自动重来的次数。 | ← [`window.arkLoadFailed`](#u-a6fb850d59) |
| <a id="u-a6fb850d59"></a>L41–55 | 函数 | 　　↳ `window.arkLoadFailed()` | 主脚本或它依赖的任一模块下载失败时调用（`script` 的 `onerror`）：自动刷新页面，最多三次，间隔逐次加长，次数记在 `sessionStorage`；还不行就在载入画面的提示处写明，藏起「点击屏幕跳过」，显示「重新加载」按钮。 | → [`window.arkLoaded`](#u-236b3878c8) |
| <a id="u-3c48dcbc34"></a>L48 | 回调 | 　　　↳ `setTimeout(fn) callback()` | （内联小回调） |  |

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

### `public/_v024/minigames/pass/showcase.html` <a id="f-10efc68906"></a>

> 公开展示页骨架：打开 `showcase.html?u=<玩家号>` 查看某玩家的展示通行证，链接由 `app.js` 的 `copyShowcaseLink` 生成。引入 `showcase.css`、`card-viewer.css` 和模块脚本 `showcase.js`。

- 类型 html · 25 行 · 1,109 字节 · blob `a9e9695cdb` · 解析：parse5 · 带 BOM · 索引单元 19
- 被引用：[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)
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

