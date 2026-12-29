# 前端页面与清单

`public/_v024/minigames/pass/` 下的 HTML、图标与 PWA 清单。带 `id` 的元素、语义化区块都有条目；元素上的 class / data-* 见 [CSS 类索引](14-css-classes.md) 与 [交叉引用](13-xref.md)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/emblem.svg`](#f-19b1035925) | 23 | 1 | 透明底的徽记，由 `design/icon/make-icon.mjs` 生成；`index.html` 预先加载，`intro.js` 和 `ui.css` 的默认头像使用。 |
| [`public/_v024/minigames/pass/farm/index.html`](#f-9b1cdd7149) | 153 | 63 | 农庄页的骨架：先定明暗主题，再放顶栏、导航、正文和弹窗容器，按顺序加载样式、数值、规则引擎和各页脚本。 |
| [`public/_v024/minigames/pass/favicon.svg`](#f-6aa6de3e21) | 23 | 1 | 站点图标：切角深色底板上的带翼通行证，由 `design/icon/make-icon.mjs` 生成。被 `index.html`、`showcase.html`、农庄页的 `… |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82) | 100 | 1 | 本目录四个字体（Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC）的版权声明与 SIL Open Font License 1.1 授权文… |
| [`public/_v024/minigames/pass/fonts/print-latin.woff2`](#f-2b6f18994a) | 51 | 1 | 盒面与界面数字用的拉丁印刷体：Outfit 的可变字重子集，在 `ui.css` 里叫 `Pass Print`。 |
| [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](#f-4dd4c61e8b) | 22 | 1 | 盒面与挂绳用的窄体英文：Bebas Neue 的子集，在 `ui.css` 里叫 `Pass Narrow`。 |
| [`public/_v024/minigames/pass/fonts/print-sc.woff2`](#f-81ecbd5067) | 125 | 1 | 盒面汉字用的黑体：Noto Sans SC 的可变字重子集，在 `ui.css` 里叫 `Pass Print SC`。 |
| [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](#f-7398ebf86a) | 5 | 1 | 品牌名、登录标题和印章用的宋体：思源宋体粗体的子集，在 `ui.css` 里叫 `YYZ Serif`。 |
| [`public/_v024/minigames/pass/index.html`](#f-25dac52eed) | 472 | 191 | 主应用的单页骨架，线上由 nginx 在 `/_v024/minigames/pass/` 以 `Cache-Control: no-store` 提供。它静态声明了全部顶层区域… |
| [`public/_v024/minigames/pass/manifest.webmanifest`](#f-496277817a) | 14 | 14 | Web App Manifest（PWA 清单），由 `index.html` 的 `<link rel="manifest" href="./manifest.webmanif… |
| [`public/_v024/minigames/pass/showcase.html`](#f-10efc68906) | 25 | 19 | 公开展示页骨架：打开 `showcase.html?u=<玩家号>` 查看某玩家的展示通行证，链接由 `app.js` 的 `copyShowcaseLink` 生成。引入 `s… |
| [`public/_v024/minigames/pass/vendor/three.LICENSE.txt`](#f-fceed44257) | 21 | 1 | three.js 的 MIT 许可证，分发库文件时需要保留。 |
| [`public/_v024/minigames/pass/vendor/three.core.min.js`](#f-35a5a5bf60) | 6 | 1 | three.js 0.180.0 的核心压缩文件，供 `three.module.min.js` 导入，由 `unbox.js` 间接使用。 |
| [`public/_v024/minigames/pass/vendor/three.module.min.js`](#f-dca4886b94) | 6 | 1 | three.js 0.180.0 的主模块压缩文件，由 `unbox.js` 按需导入，用于单抽的 3D 开盒。 |

## 逐文件索引

### `public/_v024/minigames/pass/emblem.svg` <a id="f-19b1035925"></a>

> 透明底的徽记，由 `design/icon/make-icon.mjs` 生成；`index.html` 预先加载，`intro.js` 和 `ui.css` 的默认头像使用。

- 类型 svg · 23 行 · 1,422 字节 · blob `d3b6354f38` · 解析：整文件 · 索引单元 1
- 被引用：[`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3)、[`public/_v024/minigames/pass/index.html`](#f-25dac52eed)、[`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-4577b3c16a"></a>L1–23 | 文件 | `(整个文件)` | 透明底的徽记：带翼的通行证，两侧各三片金属翼，卡心一颗琥珀色晶体。用在入场画面的角标、进游戏的过场和没有名字的头像。由 `design/icon/make-icon.mjs` 生成。 |

### `public/_v024/minigames/pass/farm/index.html` <a id="f-9b1cdd7149"></a>

> 农庄页的骨架：先定明暗主题，再放顶栏、导航、正文和弹窗容器，按顺序加载样式、数值、规则引擎和各页脚本。

- 类型 html · 153 行 · 6,802 字节 · blob `341ae5f32e` · 解析：parse5 · 索引单元 63
- 引用：[`public/_v024/minigames/pass/farm/css/base.css`](05-frontend-css.md#f-54cda42fda)、[`public/_v024/minigames/pass/farm/css/farm-compact.css`](05-frontend-css.md#f-8787db2a5a)、[`public/_v024/minigames/pass/farm/css/farm.css`](05-frontend-css.md#f-95ce087537)、[`public/_v024/minigames/pass/farm/css/friends.css`](05-frontend-css.md#f-9344542fe9)、[`public/_v024/minigames/pass/farm/css/inn.css`](05-frontend-css.md#f-8123613e2f)、[`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022)、[`public/_v024/minigames/pass/farm/css/overlays.css`](05-frontend-css.md#f-0c27bd146c)、[`public/_v024/minigames/pass/farm/css/overview.css`](05-frontend-css.md#f-69fe19e06c)、[`public/_v024/minigames/pass/farm/css/process.css`](05-frontend-css.md#f-907c28e674)、[`public/_v024/minigames/pass/farm/css/ranch.css`](05-frontend-css.md#f-61f80bc776)、[`public/_v024/minigames/pass/farm/css/responsive.css`](05-frontend-css.md#f-ea88775ab2)、[`public/_v024/minigames/pass/farm/css/ui-refresh.css`](05-frontend-css.md#f-b549fb529d)、[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd)、[`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f)、[`public/_v024/minigames/pass/farm/js/art-creatures.js`](03-frontend-js.md#f-d89bc04ea5)、[`public/_v024/minigames/pass/farm/js/art-hero.js`](03-frontend-js.md#f-e5b5065e44)、[`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90)、[`public/_v024/minigames/pass/farm/js/art-inn.js`](03-frontend-js.md#f-a4d88b093b)、[`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92)、[`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9)、[`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4)、[`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873)、[`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd)、[`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b)、[`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f)、[`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14)、[`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172)、[`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316)、[`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe)、[`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103)、[`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d)、[`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31)、[`public/_v024/minigames/pass/favicon.svg`](#f-6aa6de3e21)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-4e8e5d3a63"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-fc7ef682b4"></a>L2 | 结构 | `<html>` |  |
| <a id="u-553c444f6b"></a>L3 | 结构 | `<head>` |  |
| <a id="u-797d00fff0"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-a9916f19df"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1, viewport-fit=cover` |  |
| <a id="u-e93f10b851"></a>L6 | head | `meta color-scheme=light dark` |  |
| <a id="u-c3382fe87b"></a>L7 | head | `meta theme-color=#08130f` |  |
| <a id="u-f39858ed96"></a>L8 | head | `meta description=缘缘庄 · 农庄小记：农场、牧场、鱼塘与客栈。` |  |
| <a id="u-af0b679dc7"></a>L9 | head | `link[rel=icon] ../favicon.svg?v=20261229-83` |  |
| <a id="u-78b332c5db"></a>L10 | head | `title: 缘缘庄 · 农庄小记` |  |
| <a id="u-222cff2771"></a>L11–27 | script | `script (inline)` | 页面显示前先定好明暗主题，并在安卓 APP 里给根节点加上 in-app。 |
| <a id="u-058de83651"></a>L28 | head | `link[rel=stylesheet] css/base.css?v=20261229-83` |  |
| <a id="u-dffa2a2da0"></a>L29 | head | `link[rel=stylesheet] css/overview.css?v=20261229-83` |  |
| <a id="u-d3d7907f8b"></a>L30 | head | `link[rel=stylesheet] css/farm.css?v=20261229-83` |  |
| <a id="u-c385693d2a"></a>L31 | head | `link[rel=stylesheet] css/ranch.css?v=20261229-83` |  |
| <a id="u-fa4ec7ae34"></a>L32 | head | `link[rel=stylesheet] css/inn.css?v=20261229-83` |  |
| <a id="u-d85cba67fc"></a>L33 | head | `link[rel=stylesheet] css/overlays.css?v=20261229-83` |  |
| <a id="u-6325b035a5"></a>L34 | head | `link[rel=stylesheet] css/friends.css?v=20261229-83` |  |
| <a id="u-63729a92eb"></a>L35 | head | `link[rel=stylesheet] css/process.css?v=20261229-83` |  |
| <a id="u-43a6964ef2"></a>L36 | head | `link[rel=stylesheet] css/responsive.css?v=20261229-83` |  |
| <a id="u-878a8f1465"></a>L37 | head | `link[rel=stylesheet] css/farm-compact.css?v=20261229-83` |  |
| <a id="u-4010608a27"></a>L38 | head | `link[rel=stylesheet] css/ui-refresh.css?v=20261229-83` |  |
| <a id="u-170de3ce80"></a>L39 | head | `link[rel=stylesheet] css/light.css?v=20261229-83` |  |
| <a id="u-d2409f2242"></a>L40 | 结构 | `</head>` |  |
| <a id="u-ef3834d6b5"></a>L41 | 结构 | `<body>` |  |
| <a id="u-1c80a5e5a8"></a>L42–89 | 区块 | `header.topbar` | 顶栏：返回主站的品牌图标与站名、庄园状态与天气、缘元余额、仓库、玩法、消息、全屏、返回主站按钮和掌柜名片。 |
| <a id="u-8adc3360a5"></a>L61 | 区块 | ↳ `b#topCoin` |  |
| <a id="u-8abcdc596e"></a>L66 | 区块 | ↳ `i#topBag.top-badge` |  |
| <a id="u-6a27af2e19"></a>L75 | 区块 | ↳ `i#topInbox.top-badge` |  |
| <a id="u-ad6d461518"></a>L77–79 | 区块 | ↳ `button#fullscreenButton.fullscreen-btn` | 进入或退出全屏的按钮，由 app.js 更新按下状态和文字。 |
| <a id="u-5061475578"></a>L84–87 | 区块 | ↳ `div#topProfile.top-profile` | 掌柜名片，显示玩家名和农庄号，由 syncHeader 填写。 |
| <a id="u-94fa848a61"></a>L91–123 | 区块 | `aside.rail` | 主导航栏，桌面在左侧，手机在底部。 |
| <a id="u-96a622538b"></a>L92–117 | 区块 | ↳ `nav.rail-nav` | 总览、农场、养殖、加工台、客栈、好友六个页面按钮，用 data-nav 切换。 |
| <a id="u-bc57dfdddd"></a>L125 | 区块 | `main#workspace.workspace` | 各页面内容的容器，由 app.js 的 render 填充。 |
| <a id="u-355e29f95d"></a>L127 | 区块 | `div#modalRoot` | 仓库、收件箱和庄园手册弹窗的容器。 |
| <a id="u-b110bf8211"></a>L128 | 区块 | `div#toastRoot.toast-root` | 操作提示条的容器，读屏软件会读出新提示。 |
| <a id="u-7bec045ad7"></a>L130 | 区块 | `noscript` | 没开 JavaScript 时的提示文字。 |
| <a id="u-e7fc137083"></a>L132 | script | `script js/data.js?v=20261229-83` |  |
| <a id="u-a4794dcaa9"></a>L133 | script | `script js/engine-state.js?v=20261229-83` |  |
| <a id="u-5276706493"></a>L134 | script | `script js/engine-farm.js?v=20261229-83` |  |
| <a id="u-df4435086f"></a>L135 | script | `script js/engine-ranch.js?v=20261229-83` |  |
| <a id="u-53d37b5efc"></a>L136 | script | `script js/engine-pond.js?v=20261229-83` |  |
| <a id="u-873e171f22"></a>L137 | script | `script js/engine-inn.js?v=20261229-83` |  |
| <a id="u-26e98ab200"></a>L138 | script | `script js/art-icons.js?v=20261229-83` |  |
| <a id="u-33293d96aa"></a>L139 | script | `script js/art-creatures.js?v=20261229-83` |  |
| <a id="u-7528d7c01a"></a>L140 | script | `script js/art-assets.js?v=20261229-83` |  |
| <a id="u-2046b79504"></a>L141 | script | `script js/art-hero.js?v=20261229-83` |  |
| <a id="u-aa799f525a"></a>L142 | script | `script js/art-inn.js?v=20261229-83` |  |
| <a id="u-9bd694b752"></a>L143 | script | `script js/ui-shared.js?v=20261229-83` |  |
| <a id="u-b4c05dad37"></a>L144 | script | `script js/ui-overview.js?v=20261229-83` |  |
| <a id="u-ad062007b1"></a>L145 | script | `script js/ui-farm.js?v=20261229-83` |  |
| <a id="u-a212922e10"></a>L146 | script | `script js/ui-ranch.js?v=20261229-83` |  |
| <a id="u-ca9da05257"></a>L147 | script | `script js/ui-process.js?v=20261229-83` |  |
| <a id="u-9a212eacac"></a>L148 | script | `script js/ui-inn.js?v=20261229-83` |  |
| <a id="u-fc5bf3b648"></a>L149 | script | `script js/ui-modals.js?v=20261229-83` |  |
| <a id="u-f394ab8127"></a>L150 | script | `script js/ui-friends.js?v=20261229-83` |  |
| <a id="u-b14e2513cf"></a>L151 | script | `script js/app.js?v=20261229-83` |  |
| <a id="u-392ba2951a"></a>L152 | 结构 | `</body>` |  |
| <a id="u-92bbe91538"></a>L153 | 结构 | `</html>` |  |

**内联脚本**

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-443d883a8d"></a>L13–24 | 语句 | ↳ `window.applyFarmTheme =` | 定义切换农庄明暗主题的全局函数。 |  |
| <a id="u-7fadec9e70"></a>L13–24 | 函数 | 　↳ `window.applyFarmTheme()` | 读主站存的 ark-theme，没选过就跟随 APP 或系统；设置页面主题、状态栏颜色，并通知安卓外壳。 |  |
| <a id="u-4a09828a69"></a>L25 | 语句 | ↳ `applyFarmTheme()` | 页面加载时先套用一次主题，避免闪一下。 |  |
| <a id="u-94022e911c"></a>L26 | 语句 | ↳ `document.documentElement.classList.toggle('in-app')` | 在安卓 APP 里给根节点加 in-app，用来隐藏全屏按钮。 |  |

### `public/_v024/minigames/pass/favicon.svg` <a id="f-6aa6de3e21"></a>

> 站点图标：切角深色底板上的带翼通行证，由 `design/icon/make-icon.mjs` 生成。被 `index.html`、`showcase.html`、农庄页的 `<link rel="icon">`、页面里的品牌图标和 `manifest.webmanifest` 的 `icons[].src` 引用，既是浏览器标签页图标，也是 PWA 安装后的应用图标；nginx 以 `Cache-Control: no-store` 提供。

- 类型 svg · 23 行 · 1,836 字节 · blob `23c33c32ad` · 解析：整文件 · 索引单元 1
- 被引用：[`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3)、[`public/_v024/minigames/pass/farm/index.html`](#f-9b1cdd7149)、[`public/_v024/minigames/pass/index.html`](#f-25dac52eed)、[`public/_v024/minigames/pass/showcase.html`](#f-10efc68906)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c6e34d3b50"></a>L1–23 | 文件 | `(整个文件)` | 站点图标，画布是 512×512 的 `viewBox`：左上和右下切角的深色底板，中间是带翼的通行证，卡心一颗琥珀色晶体。由 `design/icon/make-icon.mjs` 生成，和安卓图标、`emblem.svg` 是同一份图形。 |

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
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-cba399d184"></a>L1–51 | 文件 | `(整个文件)` | Outfit 可变字重的拉丁子集，`ui.css` 以 `Pass Print` 加载，字重 500–900。用来排盒面上的大号期号与英文（`box-art.js` 的 `PRINT`），也是界面数字字体 `--display` 的首选。 |

### `public/_v024/minigames/pass/fonts/print-narrow.woff2` <a id="f-4dd4c61e8b"></a>

> 盒面与挂绳用的窄体英文：Bebas Neue 的子集，在 `ui.css` 里叫 `Pass Narrow`。

- 类型 other · 22 行 · 4,100 字节 · blob `ab9532b81f` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-b7bf184f4a"></a>L1–22 | 文件 | `(整个文件)` | Bebas Neue 的拉丁子集，`ui.css` 以 `Pass Narrow` 加载，只有一个字重。`box-art.js` 的 `NARROW` 用它排盒面和挂绳上的窄体英文，如 `RHODES ISLAND`。 |

### `public/_v024/minigames/pass/fonts/print-sc.woff2` <a id="f-81ecbd5067"></a>

> 盒面汉字用的黑体：Noto Sans SC 的可变字重子集，在 `ui.css` 里叫 `Pass Print SC`。

- 类型 other · 125 行 · 28,044 字节 · blob `d11fc5eb3a` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-3c0115bba8"></a>L1–125 | 文件 | `(整个文件)` | Noto Sans SC 可变字重的子集，只含盒面要印的汉字，`ui.css` 以 `Pass Print SC` 加载，字重 400–800。由 `box-art.js` 使用；盒面文案用了新字就要重新生成子集，否则回退到系统黑体。 |

### `public/_v024/minigames/pass/fonts/yyz-serif.woff2` <a id="f-7398ebf86a"></a>

> 品牌名、登录标题和印章用的宋体：思源宋体粗体的子集，在 `ui.css` 里叫 `YYZ Serif`。

- 类型 other · 5 行 · 2,552 字节 · blob `9303d82713` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c3f50ae5a6"></a>L1–5 | 文件 | `(整个文件)` | 品牌字用的思源宋体粗体子集，只含品牌名、登录标题和印章会用到的字，缺字时回退到系统宋体；由 `ui.css` 的 `@font-face`（`YYZ Serif`）加载。改这些文案时如果用了新字，需要重新生成子集。 |

### `public/_v024/minigames/pass/index.html` <a id="f-25dac52eed"></a>

> 主应用的单页骨架，线上由 nginx 在 `/_v024/minigames/pass/` 以 `Cache-Control: no-store` 提供。它静态声明了全部顶层区域：启动屏 `#boot`、入场画面 `#entry`（空的，内容由 `./intro.js` 放）、游戏主壳 `#game`（顶栏、导航栏、六个视图）、通用弹窗 `#modal`、抽卡确认框 `#drawConfirm`、`#toast` 和 `#themeWash`，不含内联样式；`body` 开头有一段内联脚本（先定明暗，并在主脚本下载失败时自动重载），随后内联了一份 SVG 图标库。所有动态内容由文件末尾的模块脚本 `./app.js` 通过 `refs` 表按 id 抓取节点后填充，股市视图由 `./market.js` 填充，首页卡片由 `./home.js` 填充，下载与更新入口由 `./update.js` 控制，样式依次来自 `./style.css`、`./market.css`、`./ui.css`、`./draw.css`、`./reveal.css` 和 `./card-viewer.css`；manifest、样式、脚本的 URL 都带版本戳 `?v=<版本>`，改前端时要更新，`./update.js` 靠 `app.js` 的版本戳判断页面是否有新版。

- 类型 html · 472 行 · 26,957 字节 · blob `b33fdf10fa` · 解析：parse5 · 带 BOM · 索引单元 191
- 被引用：[`app/dev.js`](02-backend.md#f-533c6ec596)、[`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)、[`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802)
- 引用：[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd)、[`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e)、[`public/_v024/minigames/pass/emblem.svg`](#f-19b1035925)、[`public/_v024/minigames/pass/favicon.svg`](#f-6aa6de3e21)、[`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b)、[`public/_v024/minigames/pass/manifest.webmanifest`](#f-496277817a)、[`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1)、[`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea)、[`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)、[`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787)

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
| <a id="u-f9900269c0"></a>L9 | head | `link[rel=icon] ./favicon.svg?v=20261229-83` |  |
| <a id="u-edbc856ae4"></a>L10 | head | `link[rel=apple-touch-icon] ./icon-180.png?v=20261229-83` |  |
| <a id="u-d89d80b33b"></a>L11 | head | `link[rel=manifest] ./manifest.webmanifest?v=20261229-83` |  |
| <a id="u-70bbdfdbe1"></a>L12 | head | `link[rel=stylesheet] ./style.css?v=20261229-83` |  |
| <a id="u-325680c4ef"></a>L13 | head | `link[rel=stylesheet] ./market.css?v=20261229-83` |  |
| <a id="u-12e68adb99"></a>L14 | head | `link[rel=stylesheet] ./ui.css?v=20261229-83` |  |
| <a id="u-7d70647e02"></a>L15 | head | `link[rel=stylesheet] ./draw.css?v=20261229-83` |  |
| <a id="u-f409fd5856"></a>L16 | head | `link[rel=stylesheet] ./warehouse.css?v=20261229-83` |  |
| <a id="u-75d81bd10f"></a>L17 | head | `link[rel=stylesheet] ./reveal.css?v=20261229-83` |  |
| <a id="u-3db95906a7"></a>L18 | head | `link[rel=stylesheet] ./card-viewer.css?v=20261229-83` |  |
| <a id="u-7fc977e8cd"></a>L19 | head | `link[rel=stylesheet] ./intro.css?v=20261229-83` |  |
| <a id="u-f30c520fa4"></a>L20 | head | `link[rel=preload] ./emblem.svg?v=20261229-83` |  |
| <a id="u-40307c74b4"></a>L21 | 结构 | `</head>` |  |
| <a id="u-e20a6be999"></a>L22 | 结构 | `<body>` |  |
| <a id="u-8724861c7b"></a>L23–54 | script | `script (inline)` | 放在 `body` 最前面的内联脚本：样式出来之前按 `ark-theme` 或系统明暗给 `body` 加上主题类，免得闪一下；并提供 `window.arkLoaded` 与 `window.arkLoadFailed`，处理主脚本没下载完整的情况。 |
| <a id="u-f171a1ff99"></a>L55–74 | 区块 | `svg.icon-sprite` | 内联的 SVG 图标库：导航栏 5 个（首页、抽卡、农庄、股市、我的），其余给「我的」页、抽卡页和登录页用（盒子、图鉴、签到、编辑、售卖、概率、明暗、邮箱、密码、退出、下载等），页面里用 `<use href="#i-…">` 引用，颜色跟随文字。 |
| <a id="u-18b68ecc06"></a>L56 | 区块 | ↳ `symbol#i-home` |  |
| <a id="u-530bf9dd7f"></a>L57 | 区块 | ↳ `symbol#i-draw` |  |
| <a id="u-5d181c0ca2"></a>L58 | 区块 | ↳ `symbol#i-farm` |  |
| <a id="u-9aecc1d873"></a>L59 | 区块 | ↳ `symbol#i-market` |  |
| <a id="u-dbb2391269"></a>L60 | 区块 | ↳ `symbol#i-me` |  |
| <a id="u-638a7fb9bd"></a>L61 | 区块 | ↳ `symbol#i-box` |  |
| <a id="u-936b40df60"></a>L62 | 区块 | ↳ `symbol#i-book` |  |
| <a id="u-0c642a27f2"></a>L63 | 区块 | ↳ `symbol#i-gift` |  |
| <a id="u-3a8f4da167"></a>L64 | 区块 | ↳ `symbol#i-edit` |  |
| <a id="u-3b168b84cf"></a>L65 | 区块 | ↳ `symbol#i-sell` |  |
| <a id="u-e4ce3ee584"></a>L66 | 区块 | ↳ `symbol#i-odds` |  |
| <a id="u-b515a592f3"></a>L67 | 区块 | ↳ `symbol#i-moon` |  |
| <a id="u-2a5556f3a2"></a>L68 | 区块 | ↳ `symbol#i-sun` |  |
| <a id="u-c8927fc705"></a>L69 | 区块 | ↳ `symbol#i-mail` |  |
| <a id="u-7cb6b228a3"></a>L70 | 区块 | ↳ `symbol#i-lock` |  |
| <a id="u-7561cde5bd"></a>L71 | 区块 | ↳ `symbol#i-exit` |  |
| <a id="u-21e1efe3d0"></a>L72 | 区块 | ↳ `symbol#i-download` |  |
| <a id="u-e7cf10eccd"></a>L73 | 区块 | ↳ `symbol#i-chevron` |  |
| <a id="u-e8f50e80cb"></a>L75–80 | 区块 | `div#boot.boot` | 启动加载屏，是页面打开时唯一可见的顶层区域（`#entry` 和 `#game` 初始都带 `hidden`），居中显示图标、「缘缘庄通行证」和「正在载入」，`aria-live="polite"`。主脚本跑起来后由 `intro.start()` 换成载入画面。主脚本反复下载失败时显示「重新加载」按钮 `#bootRetry`。 |
| <a id="u-04842761b7"></a>L79 | 区块 | ↳ `button#bootRetry.btn.primary` | 文本「重新加载」 |
| <a id="u-2616ec5065"></a>L82 | 区块 | `section#entry.entry.hidden` | 入场画面的空容器（`role="dialog"`）：里面的画布、大标题、载入条和账号面板由 `intro.js` 在被导入时放进来，`data-phase` 依次是 `load`、`title`、`auth`。会话探测未登录、接口返回 401、退出账号或注销游客后由 `showEntry()` 显示，进入游戏时由 `intro.leave()` 隐藏。 |
| <a id="u-e8efd42e96"></a>L84–424 | 区块 | `section#game.game.hidden` | 登录后的游戏主壳，初始 `hidden`，内含顶栏 `header.topbar`、导航栏 `nav.tab-bar` 和视图容器 `main.content`。`showGame()` 去掉它的 `hidden`，并给 `body` 加 `game-open`、给 `<html>` 加 `game-locked`（CSS 借此把页面变成固定 `100dvh`、禁止整页滚动的应用外壳）；`showEntry()` 再把它隐藏并移除这些类。 |
| <a id="u-d9a6a7d667"></a>L85–114 | 区块 | ↳ `header.topbar` | 游戏顶栏：左侧是品牌区（图标、「缘缘庄通行证」和 `YUANYUANZHUANG PASS`），右侧依次是余额胶囊 `#balanceWrap` 和全屏按钮 `#fullscreenButton`（安卓 APP 里隐藏）。余额由 `renderHeader()` 根据 `S.state` 更新；`body.game-open` 下顶栏的上内边距会加上 `env(safe-area-inset-top)`。 |
| <a id="u-8dfaff3078"></a>L97–106 | 区块 | 　↳ `div#balanceWrap.balance-wrap` | 余额按钮和余额浮层的定位容器（`position: relative`，浮层相对它绝对定位在右下方）。`initEvents()` 里的 `document` 级 `click` 监听用它判断点击是否落在外面：点到 `#balanceWrap` 之外就调 `closeBalancePopover()`。 |
| <a id="u-8c5bedfcdb"></a>L98–101 | 区块 | 　　↳ `button#balanceButton.balance-pill` | 顶栏的缘元余额胶囊按钮，左侧是用 CSS 画的铜钱 `.coin-mark`：`#balance` 显示 `S.state.balance` 的紧凑写法（`formatCompactAmount`，满 1 万显示为「万」、满 1 亿显示为「亿」，最多两位小数）。点击调 `toggleBalancePopover()` 开关下方浮层，同时切换自身的 `open` 类和 `aria-expanded`。 |
| <a id="u-607257ddb8"></a>L100 | 区块 | 　　　↳ `strong#balance` | 文本「0」 |
| <a id="u-2e1dcd1b9e"></a>L102–105 | 区块 | 　　↳ `div#balancePopover.balance-popover.hidden` | 余额浮层，初始 `hidden`，`#balanceExact` 显示未缩写的完整缘元整数（`formatExactAmount`，由 `renderHeader()` 写入）。由 `toggleBalancePopover()` 切换 `hidden`；点击 `#balanceWrap` 之外、按 Esc、打开主菜单、打开抽卡确认框以及 `showGame()`/`showEntry()` 都会把它关掉。 |
| <a id="u-1d1f759b3a"></a>L104 | 区块 | 　　　↳ `div#balanceExact.balance-popover-value` | 文本「0」 |
| <a id="u-103137e0e5"></a>L107–112 | 区块 | 　↳ `button#fullscreenButton.fullscreen-btn` | 全屏切换按钮，点击调 `toggleFullscreen()`：优先用 Fullscreen API（含 `webkit` 前缀）让 `<html>` 全屏，浏览器不支持或请求失败时退化为给 `<html>` 加 `immersive` 类的「沉浸模式」并弹 toast 提示。内嵌 SVG 有 `.fs-enter` 和 `.fs-exit` 两条路径，CSS 按 `aria-pressed` 只显示其一；`syncFullscreenUi()` 负责更新 `aria-pressed`、`aria-label`、`title`（进入全屏 / 退出全屏 / 退出沉浸模式）并切换 `<html>` 的 `expanded-view` 类。 |
| <a id="u-5522a9b269"></a>L116–122 | 区块 | ↳ `nav.tab-bar` | 页面导航栏，五个 `.tab-link`：首页、抽卡、农庄、股市、我的，`data-view` 对应视图名，由 `setView` 切换 `active`。手机上固定在底部，宽屏时位于顶栏中间。 |
| <a id="u-d8ee3ac0de"></a>L124–423 | 区块 | ↳ `main.content` | 六个页面视图（`#view-guide`、`#view-draw`、`#view-market`、`#view-inventory`、`#view-collection`、`#view-me`）的容器和滚动区，也是页面切换过渡作用的对象。`setView(view)` 通过切换各视图的 `hidden` 保证同一时刻只显示一个，并把 `refs.content.scrollTop` 归零；在 `body.game-open` 下它是纵向滚动的弹性区域，处于抽卡视图（`body.view-draw`）时 CSS 把它改成 `overflow: hidden`。 |
| <a id="u-550901f30a"></a>L125–183 | 区块 | 　↳ `section#view-guide.view.home-view` | 首页视图：轮播、今日（黄历、图鉴进度、签到）、行情、最近抽到、系统公告和活动六块。轮播、公告和活动由 `app.js` 的 `renderGuideView` 填充，其余由 `home.js` 填充。 |
| <a id="u-2861d6592e"></a>L126–134 | 区块 | 　　↳ `section.guide-carousel` | 首页推荐轮播：`#guideTrack` 里由 `renderGuideView()` 注入 `GUIDE_SLIDES` 的各张 `.guide-slide`，`showGuideSlide(index)` 用 `translateX(-N*100%)` 切换并更新圆点 `#guideDots` 和计数 `#guideCounter`（如 `1 / 4`）。`initEvents()` 给 `.guide-carousel-viewport` 绑了指针拖拽（位移达到 `max(42, 宽度*0.14)` 像素才翻页，拖动时加 `dragging` 类），并用 5500ms 的 `setInterval` 自动轮播；拖拽中、拖拽结束后 6500ms 内或 `#modal` 打开时暂停。点击幻灯片按钮（`data-slide-index`）时，`action` 为 `'draw'` 的跳到抽卡视图，其余用 `openGuideInfo` 弹出详情。 |
| <a id="u-7930d2e53e"></a>L128 | 区块 | 　　　↳ `div#guideTrack.guide-carousel-track` |  |
| <a id="u-9aa1e9f24e"></a>L131 | 区块 | 　　　↳ `div#guideDots.guide-dots` |  |
| <a id="u-c140d8da1e"></a>L132 | 区块 | 　　　↳ `span#guideCounter.guide-counter` |  |
| <a id="u-8743075b1f"></a>L136–146 | 区块 | 　　↳ `section.panel.home-today` | 首页「今日」卡片：北京时间日期与宜忌、可点进图鉴的进度条，以及签到和低保按钮 `#homeWelfare`，由 `home.js` 渲染。 |
| <a id="u-dc0d6f255a"></a>L138 | 区块 | 　　　↳ `strong#almanacDay` |  |
| <a id="u-8c26fcaac5"></a>L138 | 区块 | 　　　↳ `span#almanacMonth` |  |
| <a id="u-b47e834bdd"></a>L139 | 区块 | 　　　↳ `dl#almanacLines.almanac-lines` |  |
| <a id="u-32d2a7f467"></a>L142 | 区块 | 　　　↳ `b#homeCodex` |  |
| <a id="u-b686d8dfdb"></a>L143 | 区块 | 　　　↳ `i#homeCodexBar` |  |
| <a id="u-7a89104a65"></a>L145 | 区块 | 　　　↳ `div#homeWelfare.home-welfare` |  |
| <a id="u-b3fa5242cc"></a>L148–154 | 区块 | 　　↳ `section.panel.home-market` | 首页「行情」卡片：大盘走势和涨跌幅靠前的标的，点「去股市」进入股市视图；内容由 `home.js` 填进 `#homeMarket`。 |
| <a id="u-0bbf882fe8"></a>L153 | 区块 | 　　　↳ `div#homeMarket.home-market-body` |  |
| <a id="u-220962ba0d"></a>L156–162 | 区块 | 　　↳ `section.panel.home-recent` | 首页「最近抽到」卡片：横向滑动的最近 10 张卡，点「仓库」进入仓库；内容由 `home.js` 填进 `#homeRecent`。 |
| <a id="u-b028919c7a"></a>L161 | 区块 | 　　　↳ `div#homeRecent.home-recent-list` |  |
| <a id="u-6b1e9c2b48"></a>L164–172 | 区块 | 　　↳ `section.panel.notice-panel` | 首页的「系统公告」面板：`#noticeList` 由 `renderGuideView()` 按前端常量 `GUIDE_NOTICES`（当前 3 条）生成 `.notice-row` 按钮，点击某条用 `openGuideInfo` 在 `#modal` 里显示详情。右上角 `#noticeMore`（「更多」）调 `openNoticeMore()` 弹出全部公告列表。 |
| <a id="u-5ca8ada13d"></a>L169 | 区块 | 　　　↳ `button#noticeMore.link-btn` | 文本「更多」 |
| <a id="u-4a0e592d08"></a>L171 | 区块 | 　　　↳ `div#noticeList.notice-list` |  |
| <a id="u-fe2e33af31"></a>L174–182 | 区块 | 　　↳ `section.panel.event-panel` | 首页的「活动」面板：`#eventList` 由 `renderGuideView()` 按前端常量 `GUIDE_EVENTS`（当前 2 条）生成 `.event-card` 按钮，点击后用 `openGuideInfo` 显示活动时间和说明。右上角 `#eventMore`（「更多」）调 `openEventMore()` 弹出活动列表。 |
| <a id="u-1f30246154"></a>L179 | 区块 | 　　　↳ `button#eventMore.link-btn` | 文本「更多」 |
| <a id="u-518f44c342"></a>L181 | 区块 | 　　　↳ `div#eventList.event-list` |  |
| <a id="u-4748fb8952"></a>L185–222 | 区块 | 　↳ `section#view-draw.view.hidden.draw-view` | 抽通行证视图，初始 `hidden`，激活时 `setView` 会给 `body` 加 `view-draw`。从上到下是卡池按钮条 `#poolList`（按钮带 `data-series`，点击调 `selectPool`）、主区 `#hero`（说明、待机盒子、本池卡面）、次要入口 `.draw-links`、抽卡按钮 `.draw-cta-row`（`#singleBtn` / `#tenBtn` / `#manyBtn`，点击调 `openDrawConfirm`）；另有抽卡结果面板 `#drawResultsPanel`。整体由 `renderDrawView()` 渲染。 |
| <a id="u-338950659a"></a>L186 | 区块 | 　　↳ `div#poolList.draw-pools` |  |
| <a id="u-b618fcfbbb"></a>L188–199 | 区块 | 　　↳ `section#hero.draw-main` | 抽卡页主区：`.draw-info` 放卡池名 `#drawTitle`、说明 `#drawLede` 和轮换倒计时 `#drawPoolNote`（每秒刷新）；`#drawBox` 是待机盒子的容器，由 `createDrawStage` 填入平面盒面或 3D 画布；右侧是本池卡面入口 `#drawCodexBtn`。文字由 `renderDrawShowcase()` 填写。 |
| <a id="u-057444b75e"></a>L190 | 区块 | 　　　↳ `h1#drawTitle` |  |
| <a id="u-7c38eb8371"></a>L191 | 区块 | 　　　↳ `p#drawLede` |  |
| <a id="u-f851fc3ede"></a>L192 | 区块 | 　　　↳ `b#drawPoolNote` |  |
| <a id="u-346dd7d415"></a>L194 | 区块 | 　　　↳ `div#drawBox.draw-box` |  |
| <a id="u-731993155c"></a>L195–198 | 区块 | 　　　↳ `button#drawCodexBtn.draw-roster` | 本池卡面入口：`#drawShowcase` 放最多 6 张卡面，`#drawRoster` 写本池款数，`#drawRosterLit` 写已点亮数。点击后把图鉴的期数筛选切到当前卡池并打开图鉴视图。 |
| <a id="u-2c1afdd8d0"></a>L196 | 区块 | 　　　　↳ `span#drawShowcase.draw-faces` |  |
| <a id="u-59eae19eca"></a>L197 | 区块 | 　　　　↳ `b#drawRoster` |  |
| <a id="u-df5527444b"></a>L197 | 区块 | 　　　　↳ `small#drawRosterLit` |  |
| <a id="u-64df139d70"></a>L201–205 | 区块 | 　　↳ `nav.draw-links` | 抽卡页的次要入口：`#oddsBtn` 打开概率表，`#autoSellBtn` 打开自动售卖设置（文字和 `aria-pressed` 由 `renderActions` 写入开关状态），`#drawWarehouseBtn` 跳到仓库。 |
| <a id="u-b9f9f6bc6a"></a>L202 | 区块 | 　　　↳ `button#oddsBtn` | 文本「概率」 |
| <a id="u-ac9147f3cb"></a>L203 | 区块 | 　　　↳ `button#autoSellBtn` |  |
| <a id="u-1ac7b9cd43"></a>L204 | 区块 | 　　　↳ `button#drawWarehouseBtn` | 文本「仓库」 |
| <a id="u-0ff5cf6b61"></a>L207 | 区块 | 　　↳ `button#singleBtn.draw-cta` |  |
| <a id="u-7d5d90f016"></a>L208 | 区块 | 　　↳ `button#tenBtn.draw-cta.hot` |  |
| <a id="u-7aed8cdf9f"></a>L209 | 区块 | 　　↳ `button#manyBtn.draw-cta` |  |
| <a id="u-22a09e5a88"></a>L212–221 | 区块 | 　　↳ `section#drawResultsPanel.panel.draw-results-panel.hidden` | 抽卡结果浮层，初始 `hidden`，CSS 把它固定在屏幕底部居中（`position: fixed`，`z-index: 66`，内部可滚动）。`renderResults()` 在 `S.lastResults` 非空且 `S.resultsOpen` 为真时显示它：`#resultSummary` 写「抽取 N 次 · 消耗 X 缘元 · 新点亮 · 自动售卖」汇总，`#results` 里生成 `.pass-tile`，点击或按 Enter/空格打开 3D 检视器。`#drawResultsClose` 或 Esc 调 `closeDrawResults()` 关闭，切到其他视图或换卡池也会关掉。 |
| <a id="u-4acf66bba5"></a>L216 | 区块 | 　　　↳ `p#resultSummary.muted` |  |
| <a id="u-f2af33df14"></a>L218 | 区块 | 　　　↳ `button#drawResultsClose.icon-btn` | 文本「×」 |
| <a id="u-c3c88bfc96"></a>L220 | 区块 | 　　　↳ `div#results.result-grid` |  |
| <a id="u-88a9a4aeea"></a>L224–352 | 区块 | 　↳ `section#view-market.view.hidden.market-view` | 模拟股市视图，初始隐藏。依次是行情列表 `.mk-board`、报价与图表 `.mk-main`、手机和中屏底部的下单按钮、下单面板 `.mk-ticket`、持仓资讯榜单面板 `.mk-panel` 和爆仓闪光层，内容由 `market.js` 填充。宽屏三栏；中屏与手机的下单面板是抽屉；手机把列表和详情分成两级。 |
| <a id="u-e6e70eefe4"></a>L227 | 区块 | 　　↳ `button#marketBrief.mk-brief` |  |
| <a id="u-8076b48dcb"></a>L229–234 | 区块 | 　　↳ `div#marketFilters.mk-chips` | 行情列表的筛选按钮：全部、自选、期货、股票（`data-filter`）。 |
| <a id="u-50c6de9d34"></a>L236–241 | 区块 | 　　↳ `div#marketSort.mk-cols` | 行情列表的表头，名称、最新价、涨跌幅可点击排序（`data-sort`）。 |
| <a id="u-bf76ecdc18"></a>L242 | 区块 | 　　↳ `div#marketSymbols.mk-symbols` |  |
| <a id="u-ba5680b2d7"></a>L249 | 区块 | 　　↳ `h2#marketName` | 文本「模拟股市」 |
| <a id="u-2bd2e64d49"></a>L250 | 区块 | 　　↳ `span#marketCode.mk-code` |  |
| <a id="u-98b12961b5"></a>L251 | 区块 | 　　↳ `button#marketStar.mk-star` |  |
| <a id="u-5310eb57dd"></a>L254 | 区块 | 　　↳ `strong#marketPrice.mk-price` |  |
| <a id="u-e04b6436a9"></a>L254 | 区块 | 　　↳ `span#marketChange` |  |
| <a id="u-17799e1e98"></a>L255 | 区块 | 　　↳ `dl#marketStats.mk-stats` |  |
| <a id="u-2d8e87e3e3"></a>L257 | 区块 | 　　↳ `button#marketTicker.mk-ticker` |  |
| <a id="u-529a5fa2d0"></a>L259 | 区块 | 　　↳ `div#marketFrames.mk-frames` |  |
| <a id="u-60b1a3d08e"></a>L260 | 区块 | 　　↳ `div#marketIndicators.mk-indicators` |  |
| <a id="u-937bad384e"></a>L263 | 区块 | 　　↳ `div#marketLegend.mk-legend` |  |
| <a id="u-5cf461c84b"></a>L264 | 区块 | 　　↳ `canvas#marketChart.mk-chart` |  |
| <a id="u-8b19b2f83c"></a>L265 | 区块 | 　　↳ `div#marketTip.mk-tip` |  |
| <a id="u-7ebc49e109"></a>L266 | 区块 | 　　↳ `p#marketReadout.mk-readout` | 文本「正在载入行情」 |
| <a id="u-8f58418d35"></a>L268 | 区块 | 　　↳ `span#marketLong` |  |
| <a id="u-47f37bb6cf"></a>L268 | 区块 | 　　↳ `div#marketCrowdBar.mk-crowd-bar` |  |
| <a id="u-27e881dd51"></a>L268 | 区块 | 　　↳ `span#marketShort` |  |
| <a id="u-398337ed5f"></a>L269 | 区块 | 　　↳ `div#marketMine.mk-mine` |  |
| <a id="u-fc43592d24"></a>L281 | 区块 | 　　↳ `strong#marketSheetTitle` |  |
| <a id="u-84476e13d5"></a>L284–287 | 区块 | 　　↳ `div#marketModes.mk-modes` | 下单面板顶部的囤股与杠杆切换（`data-mode`）。 |
| <a id="u-7fcc59613f"></a>L288–306 | 区块 | 　　↳ `form#marketSpotForm.mk-form` | 囤股表单：买入与卖出切换、买入金额和按余额比例快填、卖出比例、预估和提交按钮。 |
| <a id="u-c1362ad31a"></a>L289–292 | 区块 | 　　　↳ `div#marketActions.mk-seg.mk-sides` | 囤股的买入与卖出切换（`data-action`）。 |
| <a id="u-dbe7b72832"></a>L293–302 | 区块 | 　　　↳ `div#marketBuyBox.mk-box` | 囤股买入区：金额输入、可用余额和按余额比例快填；切到卖出时隐藏。 |
| <a id="u-ef4d8833d5"></a>L295 | 区块 | 　　　　↳ `input#marketAmount` |  |
| <a id="u-03c9d8fcb8"></a>L303 | 区块 | 　　　↳ `div#marketSellBox.mk-box.hidden` |  |
| <a id="u-891eb765e5"></a>L304 | 区块 | 　　　↳ `dl#marketSpotEstimate.mk-estimate` |  |
| <a id="u-fbbec65bbc"></a>L305 | 区块 | 　　　↳ `button#marketBuy.mk-submit.mk-bg-up` | 文本「买入」 |
| <a id="u-a6200d3b1e"></a>L307–331 | 区块 | 　　↳ `form#marketForm.mk-form.hidden` | 杠杆下单表单，默认隐藏：方向、保证金、杠杆倍数、可展开的止盈止损、预估和提交按钮。 |
| <a id="u-addbac9e26"></a>L308–311 | 区块 | 　　　↳ `div#marketSides.mk-seg.mk-sides` | 做多、做空方向按钮，`data-side` 为 `long` 或 `short`。 |
| <a id="u-14c72a1dc8"></a>L313 | 区块 | 　　　↳ `input#marketMargin` |  |
| <a id="u-19f68428be"></a>L321 | 区块 | 　　　↳ `div#marketLeverages.mk-seg` |  |
| <a id="u-5c86c6a0c6"></a>L325 | 区块 | 　　　↳ `input#marketTp` |  |
| <a id="u-e6f576e14c"></a>L326 | 区块 | 　　　↳ `input#marketSl` |  |
| <a id="u-3d382cf271"></a>L329 | 区块 | 　　　↳ `dl#marketEstimate.mk-estimate` |  |
| <a id="u-14abbab425"></a>L330 | 区块 | 　　　↳ `button#marketSubmit.mk-submit.mk-bg-up` | 文本「做多」 |
| <a id="u-b279900697"></a>L337–342 | 区块 | 　　↳ `div#marketTabs` | 持仓、资讯、榜单标签（`data-tab`）；「行情」标签只在手机上显示，手机列表页用这组标签切换。 |
| <a id="u-e08b5a22af"></a>L343 | 区块 | 　　↳ `button#marketRules.link-btn` | 文本「规则」 |
| <a id="u-54ec194bc4"></a>L346 | 区块 | 　　↳ `div#marketAccount.mk-account` |  |
| <a id="u-ff8feaa373"></a>L347 | 区块 | 　　↳ `div#marketSubs.mk-chips` |  |
| <a id="u-4340b06b1e"></a>L348 | 区块 | 　　↳ `div#marketPanel.mk-list` |  |
| <a id="u-f47c207ebc"></a>L351 | 区块 | 　　↳ `div#marketFlash.mk-flash` |  |
| <a id="u-6fcfa5f759"></a>L354–370 | 区块 | 　↳ `section#view-inventory.view.hidden` | 通行证仓库视图，初始 `hidden`，顶部的返回按钮（`data-sub-back`）回到进来之前的页面。标题行有摘要 `#inventorySummary` 和有重复时才显示的「整理重复」按钮 `#warehouseTidy`；下面是筛选条 `#warehouseBar`、卡片格子 `#inventoryList` 和用来分页的 `#warehouseEnd`，都由 `warehouse.js` 填。 |
| <a id="u-5b98229060"></a>L362 | 区块 | 　　↳ `p#inventorySummary.muted` |  |
| <a id="u-b9943fb529"></a>L364 | 区块 | 　　↳ `button#warehouseTidy.btn.wh-open` | 文本「整理重复」 |
| <a id="u-8bafccb0f3"></a>L366 | 区块 | 　　↳ `div#warehouseBar.wh-bar` |  |
| <a id="u-f8ea8a3ea3"></a>L367 | 区块 | 　　↳ `div#inventoryList.inventory-list` |  |
| <a id="u-40cd428e7a"></a>L368 | 区块 | 　　↳ `div#warehouseEnd` |  |
| <a id="u-b316577419"></a>L372–389 | 区块 | 　↳ `section#view-collection.view.hidden` | 图鉴视图，初始 `hidden`，由 `renderCollectionView()` 渲染。包含返回按钮（`data-sub-back`）、汇总 `#collectionSummary`、按期筛选的下拉框 `#collectionIssue`（「全部来源」加各期，`change` 时重渲染）、「我的展示」面板 `#collectionShowcase`（按钮带 `data-showcase-action`：`view`、`pick`、`share`、`reset`、`draw`）和图鉴列表 `#collectionGrid`（每期一个 `details.dex-source`，其中的 `.dex-form` 按钮点击后调 `openCodexFormViewer`）。 |
| <a id="u-85579b9298"></a>L380 | 区块 | 　　↳ `p#collectionSummary.muted` |  |
| <a id="u-e8a022a87d"></a>L383 | 区块 | 　　↳ `select#collectionIssue` |  |
| <a id="u-cda44f71eb"></a>L386 | 区块 | 　　↳ `div#collectionShowcase.codex-showcase` |  |
| <a id="u-c7cfafaed2"></a>L387 | 区块 | 　　↳ `div#collectionGrid.collection-grid` |  |
| <a id="u-35d44ca05f"></a>L391–422 | 区块 | 　↳ `section#view-me.view.hidden.me-view` | 「我的」视图：账号卡（点头像和名字可编辑资料，编号与绑定状态、游客可见的绑定按钮、缘元与图鉴等三项数字）、仓库/图鉴/签到/自动售卖/概率入口、暗色模式开关、下载 APP 或检查更新一行 `#meApp`（由 `update.js` 控制），最下面的 `.me-exit` 里是退出账号按钮和游客才有的注销文字按钮。账号信息由 `renderHeader` 更新，数字由 `renderMeView` 更新。 |
| <a id="u-1b26f576ae"></a>L394 | 区块 | 　　↳ `span#meAvatar` |  |
| <a id="u-2f36591742"></a>L396 | 区块 | 　　↳ `span#meName` |  |
| <a id="u-4f4949716e"></a>L397 | 区块 | 　　↳ `span#playerLine.player-line` |  |
| <a id="u-39377a24b9"></a>L400 | 区块 | 　　↳ `button#bindButton.btn.primary.hidden` | 文本「绑定账号」 |
| <a id="u-b19bc57b10"></a>L401 | 区块 | 　　↳ `dl#meStats.me-stats` |  |
| <a id="u-266e0ea3ea"></a>L403–409 | 区块 | 　　↳ `nav.panel.me-list` | 「我的」页的入口列表：带 `data-view` 的两行进入仓库和图鉴，带 `data-action` 的三行打开签到与低保、自动售卖、抽卡概率弹窗。 |
| <a id="u-45baab35ee"></a>L404 | 区块 | 　　　↳ `span#meInventory.me-value` |  |
| <a id="u-08a996a4d0"></a>L405 | 区块 | 　　　↳ `span#meCollection.me-value` |  |
| <a id="u-769c77447a"></a>L407 | 区块 | 　　　↳ `span#meAutoSell.me-value` |  |
| <a id="u-5833a96d0f"></a>L412–414 | 区块 | 　　↳ `button#themeToggle.theme-switch` | 抽屉底部的暗色模式开关（`role="switch"`），点击调 `toggleTheme()`：先用 `animateThemeWash` 播放过渡，再由 `applyTheme` 切换 `body` 的 `theme-dark`/`theme-light` 类。`applyTheme` 同时更新它的 `aria-checked`（CSS 据此移动滑块）、把 `meta[name="theme-color"]` 改成 `#000000` 或 `#f4f7f8`，并把选择写入 `localStorage` 的 `ark-theme`。 |
| <a id="u-ef819e240b"></a>L416 | 区块 | 　　↳ `button#meApp.me-row.hidden` |  |
| <a id="u-31f5468377"></a>L419 | 区块 | 　　↳ `button#logoutButton.me-logout` | 文本「退出账号」 |
| <a id="u-226c21abc6"></a>L420 | 区块 | 　　↳ `button#deleteGuestButton.me-delete.hidden` | 文本「注销游客账号」 |
| <a id="u-ce8ba7b6f1"></a>L426–434 | 区块 | `div#modal.modal.hidden` | 全站通用弹窗，初始 `hidden`（固定全屏遮罩，`z-index: 60`），由标题 `#modalTitle`、内容区 `#modalBody` 和关闭按钮 `#modalClose` 组成。`openModal(title, html)` 写入标题和 HTML 后显示，`closeModal()` 隐藏并清空 `#modalBody`；点击遮罩空白处或按 Esc 也会关闭。找回密码、绑定账号、注销游客、自动售卖规则、概率表、公告/活动详情和自定义展示选择器都复用它。 |
| <a id="u-db2fbf2485"></a>L429 | 区块 | ↳ `h3#modalTitle` |  |
| <a id="u-85188a0233"></a>L430 | 区块 | ↳ `button#modalClose.icon-btn` | 文本「×」 |
| <a id="u-571c0d3724"></a>L432 | 区块 | ↳ `div#modalBody` |  |
| <a id="u-f1b5d6e577"></a>L436–452 | 区块 | `div#drawConfirm.draw-confirm.hidden` | 抽卡二次确认框，初始 `hidden`（全屏遮罩，`z-index: 65`，高于 `#modal`、低于 toast）。`openDrawConfirm(mode, count)` 先检查余额和混盒池剩余次数，通过后把待执行的抽卡存进 `S.pendingDraw`，并填写 `#drawConfirmTitle`、`#drawConfirmPool`、`#drawConfirmCost`、`#drawConfirmLeft`。`#drawConfirmOk` 调 `confirmPendingDraw()` 进而 `performDraw` 请求 `./api/draw`；`#drawConfirmClose`、`#drawConfirmCancel`、点击遮罩、按 Esc、安卓返回键或离开抽卡视图都调 `closeDrawConfirm()` 取消。 |
| <a id="u-1aa244bc9b"></a>L439 | 区块 | ↳ `h2#drawConfirmTitle` |  |
| <a id="u-78ad39333e"></a>L440 | 区块 | ↳ `button#drawConfirmClose.icon-btn` | 文本「×」 |
| <a id="u-a52a2593c2"></a>L443 | 区块 | ↳ `dd#drawConfirmPool` |  |
| <a id="u-6fce6ec489"></a>L444 | 区块 | ↳ `dd#drawConfirmCost` |  |
| <a id="u-0051a839cf"></a>L445 | 区块 | ↳ `dd#drawConfirmLeft` |  |
| <a id="u-0560c77186"></a>L448 | 区块 | ↳ `button#drawConfirmCancel.btn` | 文本「取消」 |
| <a id="u-92ab8a1fd1"></a>L449 | 区块 | ↳ `button#drawConfirmOk.btn.primary` | 文本「确认抽卡」 |
| <a id="u-9fdf5a9350"></a>L454 | 区块 | `div#toast.toast.hidden` | 全局轻提示条，初始 `hidden`，固定在屏幕底部居中（`z-index: 80`，`role="status"`）。`showToast(message, tone)` 写入文案并把 `className` 重设为 `toast` 加可选的 `error` 或 `success`，3800ms 后由 `toastTimer` 重新加上 `hidden`；连续调用会重置计时。 |
| <a id="u-856833a5d5"></a>L456 | 区块 | `div#themeWash.theme-wash` | 切换明暗主题时的全屏过渡蒙层（`position: fixed`，`z-index: 70`，`pointer-events: none`，平时 `opacity: 0`）。`animateThemeWash(targetTheme)` 按目标主题给它设置一条渐变背景并加上 `active` 类，触发 `theme-wash` 和 `theme-pan` 两个 0.92s 的关键帧动画，980ms 后由 `themeWashTimer` 移除 `active`。 |
| <a id="u-95aafcbea8"></a>L458 | script | `script ./app.js?v=20261229-83 [type=module]` |  |
| <a id="u-3cb00e106c"></a>L459 | 结构 | `</body>` |  |
| <a id="u-4bed69e0fc"></a>L460 | 结构 | `</html>` |  |

**内联脚本**

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6db10886f0"></a>L25–53 | 语句 | ↳ `(IIFE)()` | 启动前的内联脚本本体：先定明暗并写到 `body` 的类名上，再挂好 `window.arkLoaded` 和 `window.arkLoadFailed`。 |  |
| <a id="u-28e0565b08"></a>L25–53 | 回调 | 　↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-034c0b5bf3"></a>L36–38 | 函数 | 　　↳ `window.arkLoaded()` | 主脚本加载完成时调用（`script` 的 `onload`）：清掉自动重来的次数。 | ← [`window.arkLoadFailed`](#u-6d9ec0d5a7) |
| <a id="u-6d9ec0d5a7"></a>L39–52 | 函数 | 　　↳ `window.arkLoadFailed()` | 主脚本或它依赖的任一模块下载失败时调用（`script` 的 `onerror`）：自动刷新页面，最多三次，间隔逐次加长，次数记在 `sessionStorage`；还不行就在启动屏提示并显示「重新加载」按钮。 | → [`window.arkLoaded`](#u-034c0b5bf3) |
| <a id="u-c508b5a081"></a>L46 | 回调 | 　　　↳ `setTimeout(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/manifest.webmanifest` <a id="f-496277817a"></a>

> Web App Manifest（PWA 清单），由 `index.html` 的 `<link rel="manifest" href="./manifest.webmanifest?v=<版本>">` 引用，让浏览器把主应用添加到主屏幕后以 `standalone` 方式运行。内容只有应用名称、`start_url`、显示模式、两个颜色和四个图标（一个 SVG、三个 PNG，其中一个给系统裁形状），是纯静态文件，仓库内没有任何代码读取它。项目没有配套的 service worker，`app.js` 的 `cleanupLegacyWorkers()` 反而会在启动时注销本路径下遗留的 SW。

- 类型 json · 14 行 · 569 字节 · blob `cefba2aa79` · 解析：JSON.parse + 结构推断 · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/index.html`](#f-25dac52eed)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-29688895da"></a>L1–14 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-11f76f430a"></a>`$` | object | 1 | 7 个键 | 清单根对象，共 7 个顶层字段：`name`、`short_name`、`start_url`、`display`、`background_color`、`theme_color`、`icons`。由浏览器在解析 `index.html` 的 `<link rel="manifest">` 时读取，仓库内的前后端代码都不读写它。 |
| <a id="u-9d6c179715"></a>`$.name` | string | 1 | `缘缘庄通行证`×1 | 应用全称，取值 `缘缘庄通行证`，与 `index.html` 的 `<title>` 一致。浏览器在安装提示、启动画面和任务切换器里显示它。 |
| <a id="u-3bff7bbe23"></a>`$.short_name` | string | 1 | `缘缘庄`×1 | 应用短名称，取值 `缘缘庄`，用于主屏幕图标下方等空间有限的位置。 |
| <a id="u-47cf2741b1"></a>`$.start_url` | string | 1 | `./`×1 | 从主屏幕启动时打开的地址，取值 `./`，相对清单自身的 URL 解析，即 `/_v024/minigames/pass/`。nginx 对这个路径直接返回 `index.html` 并带 `Cache-Control: no-store`。 |
| <a id="u-893abcd777"></a>`$.display` | string | 1 | `standalone`×1 | 显示模式，取值 `standalone`：安装后像独立应用一样打开，不显示浏览器地址栏和标签栏。页面内另有 `#fullscreenButton` 负责真正的全屏/沉浸模式，与此无关。 |
| <a id="u-208f77bf67"></a>`$.background_color` | string | 1 | `#0e1013`×1 | 启动画面的背景色，取值 `#0e1013`，与 `style.css` 中 `:root` 的 `--bg`（启动页、登录页的底色）一致，避免启动时闪色。 |
| <a id="u-a076a77a51"></a>`$.theme_color` | string | 1 | `#0e1013`×1 | 系统界面（状态栏、标题栏）的主题色，取值 `#0e1013`，即页面深色底。它只是清单里的初始值；页面内的状态栏颜色由 `index.html` 的 `<meta name="theme-color">` 决定，运行时 `setSystemBars()` 会按主题改成 `#16191e` 或 `#ffffff`。 |
| <a id="u-57b3860721"></a>`$.icons` | array | 1 | 长度 4 | 应用图标列表，共 4 项：矢量的 `favicon.svg`，180 和 512 两个尺寸的 PNG，以及给系统裁形状用的 `icon-mask-512.png`。 |
| <a id="u-5d6441fc9a"></a>`$.icons[]` | object | 4 | 3–4 个键 | 单个图标条目，含 `src`、`sizes`、`type` 三个字段，描述 `favicon.svg` 这一个矢量图标。 |
| <a id="u-f4e735b66f"></a>`$.icons[].src` | string | 4 | `./favicon.svg?v=20261229-83`×1 `./icon-180.png?v=20261229-83`×1 `./icon-512.png?v=20261229-83`×1 `./icon-mask-512.png?v=20261229-83`×1 | 图标文件地址，相对清单 URL，带版本号，分别是 `./favicon.svg`、`./icon-180.png`、`./icon-512.png` 和 `./icon-mask-512.png`。 |
| <a id="u-eb058a77e0"></a>`$.icons[].sizes` | string | 4 | `any`×1 `180x180`×1 `512x512`×2 | 图标尺寸声明：矢量图为 `any`，两张 PNG 为 `180x180` 和 `512x512`。 |
| <a id="u-c1a1264921"></a>`$.icons[].type` | string | 4 | `image/svg+xml`×1 `image/png`×3 | 图标的 MIME 类型：`image/svg+xml` 或 `image/png`，与 `src` 指向的文件对应。 |
| <a id="u-10dfc0c5df"></a>`$.icons[].purpose` | string | 1 | `maskable`×1 | 图标用途，只有 `icon-mask-512.png` 写了 `maskable`，它的底色铺满、图案缩在安全区里，系统可以按自己的形状裁切。 |

### `public/_v024/minigames/pass/showcase.html` <a id="f-10efc68906"></a>

> 公开展示页骨架：打开 `showcase.html?u=<玩家号>` 查看某玩家的展示通行证，链接由 `app.js` 的 `copyShowcaseLink` 生成。引入 `showcase.css`、`card-viewer.css` 和模块脚本 `showcase.js`。

- 类型 html · 25 行 · 1,115 字节 · blob `f3416a4388` · 解析：parse5 · 带 BOM · 索引单元 19
- 被引用：[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)
- 引用：[`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd)、[`public/_v024/minigames/pass/favicon.svg`](#f-6aa6de3e21)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84)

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
| <a id="u-36cf2228f5"></a>L9 | head | `link[rel=icon] ./favicon.svg?v=20261229-83` |  |
| <a id="u-a4d15c721f"></a>L10 | head | `link[rel=stylesheet] ./showcase.css?v=20261229-83` |  |
| <a id="u-b8183466a6"></a>L11 | head | `link[rel=stylesheet] ./card-viewer.css?v=20261229-83` |  |
| <a id="u-f351fa134f"></a>L12 | 结构 | `</head>` |  |
| <a id="u-aaaa4afbf4"></a>L13 | 结构 | `<body>` |  |
| <a id="u-6c7e40d560"></a>L14–22 | 区块 | `main.showcase-shell` | 公开展示页的整页容器，撑满一屏，含品牌页眉和内容区 `#showcaseContent`。 |
| <a id="u-fa153b6da2"></a>L15–18 | 区块 | ↳ `header.showcase-brand` | 展示页页眉：左侧图标加站名、右侧「我也要抽」，都链接回 `./`。 |
| <a id="u-daa5a87c29"></a>L19–21 | 区块 | ↳ `section#showcaseContent.showcase-content` | 展示页的内容容器（`aria-live="polite"`），初始只有一行「正在读取展示…」。`showcase.js` 的 `load()` 读取查询参数 `u`，请求 `./api/public_showcase/{玩家号}` 后把它的 `innerHTML` 整体替换为 `.showcase-card`（卡名、期数、钢印号、磨损、展示号，以及 `#showcaseOpen3d` 和 `#showcaseCopyLink` 两个按钮），并在 120ms 后自动打开 3D 检视器。缺少 `u`、网络失败、接口报错或展示为空时，由 `renderError()` 换成 `.showcase-error` 提示。 |
| <a id="u-10b2e426fe"></a>L23 | script | `script ./showcase.js?v=20261229-83 [type=module]` |  |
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
- 被引用：[`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f)、[`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418)、[`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d)、[`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-785b21aee0"></a>L1–6 | 文件 | `(整个文件)` | three.js 0.180.0 官方压缩版的主模块，含 WebGL 渲染器，由 `unbox.js` 导入；取自 npm 包，未改动。 |

