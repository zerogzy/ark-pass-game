# 设计脚本与原型页（design/）

3D 卡面检视原型、784 张卡面的生成 / 渲染脚本及其页面与样式。不参与线上运行。表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`design/bust/align.py`](#f-4353120e3e) | 100 | 25 | 对位工具：把官方小队卡的半身像对到我们的立绘上，再在半身像里找脸，给 `make-bust.py` 定裁切框用，一般不单独运行。 |
| [`design/bust/make-bust.py`](#f-a962737481) | 170 | 34 | 给全体干员生成 384×512 的半身像，存到 `media/bust/`，对弈棋子和远征手牌都用它。先用 `align.py` 对位，再按脸的位置和大小统一构图，从高清立绘直接… |
| [`design/card3d-all/build-cards.mjs`](#f-9302ab176e) | 22 | 15 | v6.1 全卡面导出流水线的第一步（一次性 Node ESM 脚本，顶层 await）。从运行中的通行证服务端 `${ARK_PASS_API_BASE}/api/catalog… |
| [`design/card3d-all/crop-print-sheets.py`](#f-464fe36cd2) | 22 | 9 | Python（Pillow）后处理脚本：把 `render-print-sheets.mjs` 截出的整期长图 `sheets/issue-NN.png` 按同名 `issue-… |
| [`design/card3d-all/download-print-art.mjs`](#f-c276006639) | 32 | 23 | 把 `cards-resolved-print.json` 里引用的远程立绘批量下载到本地 `art-print/` 的一次性脚本：按 `art` URL 去重后用 32 个并发… |
| [`design/card3d-all/gallery.css`](#f-f86a247b9a) | 70 | 27 | 预览画廊页 `gallery.html` 的全部样式：深色主题变量、页头与筛选控件、自适应列数的卡面缩略图网格（1:2 比例图、hover 上浮描金边）、空状态，以及 `max-… |
| [`design/card3d-all/gallery.html`](#f-e963d66534) | 37 | 20 | 「通行证 v6 · 全卡面预览」页面骨架：页头（标题、计数行 `#countLabel`、搜索框 `#search` 与 `#issue`/`#stage`/`#rarity` … |
| [`design/card3d-all/gallery.js`](#f-c7e09e310e) | 64 | 24 | 本地全卡面预览页 `gallery.html` 的脚本（普通 `<script>`，无导出）。从 `window.CARDS` 读取 784 张卡的数据，动态填充期数下拉，按搜索… |
| [`design/card3d-all/make-cards.py`](#f-3f3bcfa378) | 235 | 34 | 做卡的总入口：自动下载模型并按顺序调用 `make-cutout.py`、`make-figure.py`、`make-depth.py`、`make-people.py`、`m… |
| [`design/card3d-all/make-cutout.py`](#f-c17ab7df34) | 186 | 27 | 离线脚本：精一只有成品卡面，用它求出共用底图（存成 `e1-ground.png`），把人物抠成透明立绘写到 `media/card-art/`。人物识别用 anime-seg，… |
| [`design/card3d-all/make-depth.py`](#f-2c3ea336fb) | 96 | 19 | 离线脚本：用 Depth Anything V2 Small 给稀有及以上的卡面生成 196×392 的深度图，写到 `media/card-depth/`，文件名与立绘相同，可… |
| [`design/card3d-all/make-figure.py`](#f-c82105049c) | 126 | 25 | 离线脚本：下载官方的精一全身立绘，按特征点对到成品卡面上人物的位置，换掉 `make-cutout.py` 抠出来的、没有腿脚的 `media/card-art/<id>_1.w… |
| [`design/card3d-all/make-hd.py`](#f-1390dad634) | 94 | 21 | 用 Real-ESRGAN 把立绘放大两倍，给「AI 超分」画质用。要显卡；做出来的图在 `media/card-hd/`，随仓库提交，已有的会跳过。 |
| [`design/card3d-all/make-people.py`](#f-7deb328357) | 137 | 18 | 离线脚本：用 SAM 2.1 按手工指定的点，重新抠 39 名 `make-stars.py` 自动认不准的干员，结果放进临时目录，要在 `make-stars.py` 之前运行… |
| [`design/card3d-all/make-stars.py`](#f-65bb56b07f) | 334 | 40 | 离线脚本：把精一和精二成品卡面上的品质标换成官方星级的 1–6 颗星；再给每名 `core` 干员从精二卡面做出红色背景（人物从头到脚保持原色）和白色棱彩两种大隐藏，并更新两份 … |
| [`design/card3d-all/render-cards-fast.mjs`](#f-1567f6a653) | 73 | 32 | `render-cards.mjs` 的并发「快速」变体：同样用 Playwright 逐期打开 `render.html?issue=N` 并把 `.render-card` … |
| [`design/card3d-all/render-cards-print.mjs`](#f-6456f9a6ca) | 46 | 31 | v6.1 印刷版（1:2 print 素材、人物居中修复）卡面的并发导出脚本：读取 `cards-resolved-print.json`，按期打开 `render-print.… |
| [`design/card3d-all/render-cards-skip.mjs`](#f-8ab3360f2f) | 49 | 34 | v6 卡面批量导出的「断点续跑」版：读取 `cards-resolved.json`（784 张，full/portrait 素材），按 `fileName` 逐张检查 `car… |
| [`design/card3d-all/render-cards.mjs`](#f-7ce67e8e54) | 93 | 37 | 「标准」全量卡面导出脚本（README 里的 `node render-cards.mjs`）：用 Playwright 无头 Chromium 按期顺序串行打开 `file:/… |
| [`design/card3d-all/render-local.html`](#f-c2a2bda315) | 15 | 15 | 「本地缓存渲染」变体导出页，结构与 `render.html` 相同，唯一区别是数据脚本换成 `./cards-render-local.js`。该数据文件在仓库中不存在，直接打… |
| [`design/card3d-all/render-print-sheet.html`](#f-957bb1a459) | 18 | 18 | v6.1「单行批量渲染」导出页：在 `render-print.html` 的基础上多一段内联样式把 `.render-grid` 改为 `flex-wrap: nowrap`，… |
| [`design/card3d-all/render-print-sheets.mjs`](#f-d590e967f6) | 26 | 20 | 印刷版卡面的「整期拼版」导出脚本：对 `cards-resolved-print.json` 中的每一期打开 `render-print-sheet.html?issue=N`（… |
| [`design/card3d-all/render-print.html`](#f-b1acc66935) | 15 | 15 | v6.1「居中修复」卡面导出页，结构与 `render.html` 相同，但数据脚本改为 `cards-resolved-print.js`：主图用源站 1:2 print 卡面… |
| [`design/card3d-all/render.css`](#f-dc122beb8d) | 66 | 14 | 叠加在 `viewer.css`（v6 3D 查看器卡面样式）之上的平面导出覆盖样式，被四个 `render*.html` 页面引用。它解除查看器的全屏与溢出隐藏，把每张卡固定为… |
| [`design/card3d-all/render.html`](#f-7783149c18) | 15 | 15 | 基础卡面导出页（标题「通行证 v6 · 全部卡面」）：`body.card-render` 内只有一个空的 `main#grid.render-grid`，加载 `viewer.… |
| [`design/card3d-all/render.js`](#f-105e9c53ee) | 83 | 18 | 卡面导出渲染页的共享脚本，被 `render.html`、`render-local.html`、`render-print.html`、`render-print-sheet.… |
| [`design/card3d-all/resolve-art.mjs`](#f-4a03fda990) | 56 | 19 | 流水线第二步（README 称为“历史数据”）：读 `cards.json`，对每张卡用 HEAD 请求探测源站 `https://ark.rainfall.asia` 上的 f… |
| [`design/card3d-all/resolve-print.mjs`](#f-2fdc0e1480) | 44 | 18 | 流水线第三步、v6.1“居中/全身修复”的核心：读 `cards-resolved.json`，把每张卡的主图换成源站 1:2 卡面印刷图 `print/<id>_<stage>… |
| [`design/card3d-all/viewer.css`](#f-5f1175c25a) | 1,021 | 268 | 3D 检视原型的全部样式（与 `design/card3d/viewer.css` 内容完全相同，是从那里复制来的 v6 卡面 CSS 源）：定义配色变量、虚化背景、顶栏、3D … |
| [`design/card3d/index.html`](#f-2820f42f84) | 169 | 29 | 「通行证 3D 检视」v6 视觉提案的静态原型页，只引用同目录 `./viewer.css` 和 `./assets/` 下的样例图（`backdrop-desktop.png`… |
| [`design/card3d/viewer.css`](#f-2e05c654fb) | 1,021 | 268 | （与 `design/card3d-all/viewer.css` 内容完全相同的副本。）3D 检视原型的全部样式（与 `design/card3d/viewer.css` 内容… |
| [`design/cards/bake.py`](#f-1c90ae9fe1) | 170 | 26 |  |
| [`design/cards/check.mjs`](#f-fb8923e108) | 38 | 23 |  |
| [`design/cards/effects.py`](#f-d7d8ab7da6) | 260 | 32 |  |
| [`design/cards/fetch.mjs`](#f-60314b0d9b) | 73 | 24 |  |
| [`design/cards/pieces.py`](#f-827593ec4f) | 176 | 21 |  |
| [`design/farm/cut-art.py`](#f-123440f382) | 75 | 16 | 给 `draw-art.py` 画的农庄图抠底、裁切、统一大小，存成 WebP。 |
| [`design/farm/draw-art.py`](#f-fcc787861c) | 143 | 18 | 用 Z-Image-Turbo 画农庄的作物、植株、产物、动物和鱼，所有描述都在这里。 |
| [`design/icon/make-face.py`](#f-cf0edae3f3) | 65 | 17 | 做图标用的人像：从德克萨斯的精二立绘裁出头和肩膀，放大 4 倍再抠掉背景，写成 `texas.webp`。只在换人像时手动运行，需要另下两个 ONNX 模型。 |
| [`design/icon/make-icon.mjs`](#f-2cafe55db3) | 107 | 28 | 图标的唯一定义：德克萨斯的面部特写，浅底加琥珀色斜带，带黑边的大字直接压在人物身上。运行一次就重新生成网页的 `favicon.png`、`face.webp`、三张 PNG 图… |
| [`design/icon/make-title.py`](#f-228b098c1a) | 45 | 13 | 把入场画面的大标题转成矢量轮廓，写进 `intro-title.js`；需要 fonttools 和思源黑体的可变字体。 |
| [`design/icons/bake.py`](#f-941d577f67) | 111 | 17 |  |
| [`design/icons/chips.py`](#f-d392585357) | 137 | 25 |  |
| [`design/icons/touch.py`](#f-8ffb0a09e5) | 32 | 7 |  |
| [`design/play/make-font.py`](#f-48e7ccd540) | 46 | 15 | 裁出残响远征标题字体的脚本：收集会用到的字，从思源黑体里裁出粗体子集。 |
| [`design/play/make-posters.py`](#f-bdd6eae0b6) | 63 | 21 | 从 `media/card-hd` 的精一立绘裁出首页两张海报的人物和轮播用的两人同框图，按首页露出的范围和屏幕倍率各存一张到 `media/play/home/`，另存远征大厅… |
| [`design/props/bake.py`](#f-4b0f279e09) | 65 | 13 |  |
| [`design/props/furniture.js`](#f-5f802f1cd2) | 310 | 47 |  |
| [`design/props/gear.js`](#f-6fa7152dff) | 244 | 28 |  |
| [`design/props/keepsakes.js`](#f-689a888eaa) | 259 | 38 |  |
| [`design/props/kit.js`](#f-2687ab19b3) | 136 | 32 |  |
| [`design/props/page.html`](#f-130ff5724a) | 11 | 11 |  |
| [`design/props/page.js`](#f-eba893d339) | 73 | 28 |  |
| [`design/props/render.mjs`](#f-54f8fbfdf4) | 56 | 17 |  |
| [`design/props/rooms-a.js`](#f-c56615c310) | 225 | 38 |  |
| [`design/props/rooms-b.js`](#f-a2f8e5b5f8) | 345 | 69 |  |
| [`design/props/rooms-c.js`](#f-1d591464a8) | 96 | 15 |  |
| [`design/props/shadow.py`](#f-52a2cccf63) | 54 | 11 |  |
| [`design/props/sheet.py`](#f-9c23037375) | 17 | 11 |  |
| [`design/props/trinkets.js`](#f-f34c8c6b53) | 295 | 39 |  |
| [`design/scenes/bake.py`](#f-d67dc63686) | 86 | 17 |  |
| [`design/scenes/boss.py`](#f-e5188f1d80) | 66 | 13 |  |
| [`design/scenes/field.py`](#f-191dedd559) | 65 | 13 |  |
| [`design/units/bake.mjs`](#f-56f39c379c) | 97 | 29 |  |
| [`design/units/bytes.mjs`](#f-59b02179b5) | 53 | 10 |  |
| [`design/units/encode.mjs`](#f-aa39d868f6) | 272 | 56 |  |
| [`design/units/face.py`](#f-8fbac5b4bc) | 48 | 12 |  |
| [`design/units/fetch.mjs`](#f-e0a7b5257b) | 77 | 25 |  |
| [`design/units/moves.mjs`](#f-3645087bd9) | 30 | 11 |  |
| [`design/units/roster.mjs`](#f-e81525df9f) | 12 | 5 |  |
| [`design/units/sample.mjs`](#f-5f89cc4c25) | 116 | 17 |  |
| [`design/units/seen.mjs`](#f-862ab9fcaa) | 86 | 20 |  |
| [`design/units/spine.mjs`](#f-0666531aca) | 31 | 10 |  |
| [`design/units/still.html`](#f-baf09d3b49) | 83 | 28 |  |
| [`design/units/still.mjs`](#f-778af1707a) | 56 | 17 |  |
| [`design/units/texture.py`](#f-6128f99536) | 151 | 22 |  |

## 逐文件索引

### `design/bust/align.py` <a id="f-4353120e3e"></a>

> 对位工具：把官方小队卡的半身像对到我们的立绘上，再在半身像里找脸，给 `make-bust.py` 定裁切框用，一般不单独运行。

- 类型 python · 100 行 · 4,659 字节 · blob `dec3f25f7e` · 解析：python ast · 索引单元 25
- 被引用：[`design/bust/make-bust.py`](#f-a962737481)
- 引用：[`design/bust/make-bust.py`](#f-a962737481)、[`design/card3d-all/make-figure.py`](#f-c82105049c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b410224393"></a>L1–5 | 语句 | `"""把官方半身像对到我们的立绘上，再在半身像里找脸。make-bust.py 用它定裁切框，一般不用单独跑。 官方小队卡的半身像（180×` | 文件说明：为什么用官方半身像定裁切框，以及两套坐标各按什么算。 |  |
| <a id="u-d60270edca"></a>L6 | import | `import os` | （仅为副作用导入） |  |
| <a id="u-5c9dbd244d"></a>L7 | import | `import urllib.parse` | （仅为副作用导入） |  |
| <a id="u-9186f451fe"></a>L8 | import | `import urllib.request` | （仅为副作用导入） |  |
| <a id="u-97023e3b71"></a>L9 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-ae32cc7b01"></a>L11 | import | `import cv2` | （仅为副作用导入） |  |
| <a id="u-f899737fde"></a>L12 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-b85251415c"></a>L13 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-fb00e2a055"></a>L15 | 赋值 | `ART` | 精一、精二立绘的目录 `media/card-art`，要在仓库根目录运行。 |  |
| <a id="u-d2a4988ddb"></a>L16 | 赋值 | `SOURCE` | 下载的官方半身像放在 `.tools/bust-portrait`，不进仓库。 |  |
| <a id="u-14a950f243"></a>L17 | 赋值 | `CASCADE` | 找动漫脸用的分类器文件，下载后放在 `.tools/`。 |  |
| <a id="u-428b6fb45c"></a>L19 | 赋值 | `HOST` | 官方半身像的下载网址，连不上时用环境变量 `ARK_PORTRAIT_HOST` 换成镜像。 |  |
| <a id="u-efab4fc434"></a>L20 | 赋值 | `SKIN` | 官方全身原图的下载网址，由 `HOST` 换掉末尾的目录名得到。 |  |
| <a id="u-566a200535"></a>L21 | 赋值 | `CASCADE_URL` | 动漫脸分类器的下载网址。 |  |
| <a id="u-f633d4d853"></a>L22 | 赋值 | `WIDE` | 立绘坐标统一按宽 700 算。 |  |
| <a id="u-535f4bc0fd"></a>L23 | 赋值 | `LOOK` | 对位时立绘缩小到的比例，和半身像差不多大时特征最容易对上。 |  |
| <a id="u-eeca11c417"></a>L24 | 赋值 | `HEART` | 半身像里脸通常在的位置，算平移时以它为准。 |  |
| <a id="u-de9da4210a"></a>L25 | 赋值 | `GROUND` | 灰度化之前垫在透明处的深蓝底色。 |  |
| <a id="u-760b9ca9ff"></a>L28–36 | 函数 | `download` | 下载一个文件到指定位置，已有的跳过；先写临时文件再改名，断在半路不会留下坏文件。 | ← [`fetch`](#u-cd213d80ad) [`whole`](#u-a0b6e985b9) |
| <a id="u-cd213d80ad"></a>L39–42 | 函数 | `fetch` | 下载一张官方半身像，网址可以用环境变量换成镜像。 | → [`download`](#u-760b9ca9ff) |
| <a id="u-a0b6e985b9"></a>L45–49 | 函数 | `whole` | 下载并打开官方的全身原图，用来补立绘画布以外的部分。 | → [`download`](#u-760b9ca9ff) |
| <a id="u-366fbc2d05"></a>L52–56 | 函数 | `gray` | 把带透明的图垫上底色后转成灰度图。 | ← [`place`](#u-492244bf11) [`find_face`](#u-6b97c662d1) |
| <a id="u-492244bf11"></a>L59–80 | 函数 | `place` | 用 SIFT 特征匹配算出半身像在立绘上的缩放和平移，匹配太少或对不上时返回 `None`。 | → [`gray`](#u-366fbc2d05)<br>← [`locate`](#u-c292f79f69) |
| <a id="u-6b97c662d1"></a>L83–91 | 函数 | `find_face` | 用分类器在半身像里找脸，返回中心和宽度；只认上半截靠中间的，找不到返回 `None`。 | → [`gray`](#u-366fbc2d05)<br>← [`locate`](#u-c292f79f69) |
| <a id="u-c292f79f69"></a>L94–100 | 函数 | `locate` | 对一张半身像做完对位和找脸，返回记进 `spots.json` 的内容。 | → [`find_face`](#u-6b97c662d1) [`place`](#u-492244bf11) |

### `design/bust/make-bust.py` <a id="f-a962737481"></a>

> 给全体干员生成 384×512 的半身像，存到 `media/bust/`，对弈棋子和远征手牌都用它。先用 `align.py` 对位，再按脸的位置和大小统一构图，从高清立绘直接裁；对位结果记在 `spots.json`，手动修正写在 `fixes.json`。

- 类型 python · 170 行 · 8,155 字节 · blob `576e823821` · 解析：python ast · 索引单元 34
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`design/bust/align.py`](#f-4353120e3e)
- 引用：[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`design/bust/align.py`](#f-4353120e3e)、[`design/bust/fixes.json`](07-design-data.md#f-67c89ccf13)、[`design/bust/requirements.txt`](07-design-data.md#f-4eebe9715b)、[`design/bust/spots.json`](07-design-data.md#f-93ba20fbbc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ee5c840463"></a>L1–13 | 语句 | `"""给全体干员做半身像，写到 media/bust/<干员id>_<阶段>.webp，384×512。对弈的棋子和远征的手牌都用它。 精一` | 文件说明：半身像的用途、运行方法，以及 `spots.json`、`fixes.json` 各字段的含义。 |  |
| <a id="u-146b8a3a25"></a>L14 | import | `import argparse` | （仅为副作用导入） |  |
| <a id="u-1121c1edd7"></a>L15 | import | `import io` | （仅为副作用导入） |  |
| <a id="u-a4edbea6af"></a>L16 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-472e788d5d"></a>L17 | import | `from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor` | （仅为副作用导入） |  |
| <a id="u-2657cb740a"></a>L18 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-e2de696102"></a>L20 | import | `from PIL import Image, ImageDraw, ImageFilter, ImageFont` | （仅为副作用导入） |  |
| <a id="u-9f17aa17fa"></a>L22 | import | `from align import CASCADE, CASCADE_URL, WIDE, download, fetch, locate,` | （仅为副作用导入） |  |
| <a id="u-8a50976ebb"></a>L24 | 赋值 | `HERE` | 脚本所在目录，对位结果和修正文件都放这里。 |  |
| <a id="u-8799d54a19"></a>L25 | 赋值 | `MEDIA` | 素材根目录 `public/_v024/minigames/pass/media`，要在仓库根目录运行。 |  |
| <a id="u-5df92ea635"></a>L26 | 赋值 | `SPOTS` | 记录对位结果的 `spots.json`。 |  |
| <a id="u-aead343fe1"></a>L27 | 赋值 | `GROUND` | 精二垫底用的成品卡深蓝底图。 |  |
| <a id="u-3edbb50981"></a>L28 | 赋值 | `FIXES` | 手动修正文件 `fixes.json`。 |  |
| <a id="u-0d4a594ac6"></a>L29 | 赋值 | `SIZE` | 成品半身像的像素尺寸 384×512。 |  |
| <a id="u-00c1e60ea7"></a>L30 | 赋值 | `RATIO` | 成品的高宽比。 |  |
| <a id="u-2e3ad1496b"></a>L31 | 赋值 | `FACE` | 脸占画面宽的比例，用来定裁切框多宽。 |  |
| <a id="u-3d4d9503ca"></a>L32 | 赋值 | `SPAN` | 裁切框最窄和最宽的限制，脸认得偏大偏小时兜住。 |  |
| <a id="u-53637294c4"></a>L33 | 赋值 | `EYE` | 脸的中心落在画面高的什么位置。 |  |
| <a id="u-b244bbfbf3"></a>L34 | 赋值 | `CROWN` | 裁切框上沿的下限，免得切掉耳朵和角。 |  |
| <a id="u-71cc4e9e4a"></a>L35 | 赋值 | `USUAL_FACE` | 找不到脸时用的位置和宽度，取全体的中位数。 |  |
| <a id="u-6017818659"></a>L36 | 赋值 | `QUALITY` | WebP 质量从高往低试的几档。 |  |
| <a id="u-067c5b4343"></a>L37 | 赋值 | `HEAVY` | 单张半身像的体积上限 45KB。 |  |
| <a id="u-2ab9113d41"></a>L38 | 赋值 | `WORKERS` | 并行裁图的进程数。 |  |
| <a id="u-9bc2eb9cc4"></a>L39 | 赋值 | `PAGE` | 总览图每页放多少张。 |  |
| <a id="u-f2515eaa66"></a>L42–46 | 函数 | `roster` | 从 `data/catalog.json` 列出要做的全部半身像和干员名字，每个阶段一张。 | ← [`main`](#u-b08435d792) |
| <a id="u-bd7d3f42fe"></a>L49–51 | 函数 | `read` | 读 JSON 文件，不存在时当成空的。 | ← [`main`](#u-b08435d792) |
| <a id="u-60bd7e4ef0"></a>L54–65 | 函数 | `survey` | 把没有记录的半身像下载、对位，结果写回 `spots.json`，已有记录的跳过。 | ← [`main`](#u-b08435d792) |
| <a id="u-cc176441df"></a>L68–85 | 函数 | `frame` | 算出一张图在立绘上的裁切框：手动给的优先，否则按脸的位置和大小算；精二不伸到画外，对不上时返回 `None`。 | ← [`main`](#u-b08435d792) |
| <a id="u-b0fa75fbfb"></a>L88–92 | 函数 | `ground` | 做精二的深蓝底：取成品卡底图上面一截缩好再模糊掉纹理。 | ← [`cut`](#u-18fa40f16e) |
| <a id="u-64bcd440b9"></a>L95–107 | 函数 | `extend` | 把官方全身原图垫在裁好的半身像下面，补出立绘画布以外的那一截。 | ← [`cut`](#u-18fa40f16e) |
| <a id="u-18fa40f16e"></a>L110–130 | 函数 | `cut` | 按裁切框从高清立绘裁一张，需要时补上画外部分、精二垫底，再从高到低试质量压到体积上限以内存成 WebP。 | → [`extend`](#u-64bcd440b9) [`ground`](#u-b0fa75fbfb) |
| <a id="u-4c3fbb8495"></a>L133–143 | 函数 | `sheet` | 把一页成品拼成带名字的总览图，给人检查用。 |  |
| <a id="u-b08435d792"></a>L146–166 | 函数 | `main` | 命令行入口：不给名字只补缺的，给了就重做那几张；对位、裁图后报告对不上的，加 `--sheet` 时另出总览图。 | → [`frame`](#u-cc176441df) [`read`](#u-bd7d3f42fe) [`roster`](#u-f2515eaa66) [`survey`](#u-60bd7e4ef0)<br>← [`if __name__ == '__main__': main()`](#u-72b67b5961) |
| <a id="u-72b67b5961"></a>L169–170 | 语句 | `if __name__ == '__main__': main()` | 直接运行脚本时执行 `main`。 | → [`main`](#u-b08435d792) |

### `design/card3d-all/build-cards.mjs` <a id="f-9302ab176e"></a>

> v6.1 全卡面导出流水线的第一步（一次性 Node ESM 脚本，顶层 await）。从运行中的通行证服务端 `${ARK_PASS_API_BASE}/api/catalog` 拉取图鉴，按 `issues` 的期号顺序把卡片展开、去重，并附加 `issue` / `issueTint` 字段后写出同目录的 `cards.json`（当前为 56 期 784 张）。不导出任何符号，手动 `node build-cards.mjs` 运行，产物是 `resolve-art.mjs` 的输入。

- 类型 js · 22 行 · 931 字节 · blob `7ef86d75c7` · 解析：acorn (module) · 索引单元 15
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)
- 引用：[`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a6d12c2543"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-b1f1b974a0"></a>L2 | `node:path` | `path` | 外部模块 |
| <a id="u-894f03ecd3"></a>L3 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ada07357c1"></a>L5 | const | `root` | 脚本所在目录（`design/card3d-all`）的绝对路径，由 `import.meta.url` 经 `fileURLToPath` + `path.dirname` 得到；只用来定位输出文件 `cards.json`。 |  |
| <a id="u-443f213b7e"></a>L6 | const | `apiBase` | 通行证服务端的基地址：取环境变量 `ARK_PASS_API_BASE`，缺省 `http://127.0.0.1:3010`，并用 `/\/+$/` 去掉末尾斜杠；仅用于拼出 `${apiBase}/api/catalog`。 |  |
| <a id="u-9397e82dd6"></a>L7 | const | `response` | 顶层 `await fetch` 对 `${apiBase}/api/catalog` 发 GET 得到的响应对象；该接口在 `app/server.js` 注册、返回 `getCatalogPayload()`（`tiers` / `issues` / `cards`），不需要登录。服务端未启动时 `fetch` 直接抛网络错误使脚本退出。 |  |
| <a id="u-b99ba370a2"></a>L8 | 语句 | `if (!response.ok)` | 响应状态非 2xx 时抛出 `Error("catalog <status>")`，脚本以未捕获异常终止，不会写出 `cards.json`。 |  |
| <a id="u-4cc2717334"></a>L9 | const | `catalog` | 解析后的图鉴 JSON。脚本用到 `catalog.cards`（卡片元数据数组，含 `key`、`id`、`name`、`title`、`number`、`stage`、`rarity`、`core`、`stars`、`profession`、`team`、`tint` 等）和 `catalog.issues`（每期 `{ number, tint, cards: [卡片 key…] }`）。 |  |
| <a id="u-93d883690b"></a>L10 | const | `byKey` | `card.key`（形如 `char_002_amiya:1`，即 `干员id:精英阶段`）到卡片对象的 `Map`，供按期遍历 `issue.cards` 时按键查卡。 |  |
| <a id="u-abc93fbb35"></a>L10 | 回调 | ↳ `catalog.cards.map(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8306a36a89"></a>L11 | const | `ordered` | 最终要写出的卡片数组：按 `catalog.issues` 的期顺序、期内 `issue.cards` 的顺序排列，每项是卡片原字段再加 `issue`（期号）与 `issueTint`（该期主题色）。当前数据下为 784 项（56 期 × 14 张）。 |  |
| <a id="u-e7b8f1ca5a"></a>L12 | const | `seen` | 已处理过的卡片 `key` 的 `Set`，保证同一张卡即使被多期引用也只按首次出现的那一期收录一次。 |  |
| <a id="u-890bc07d96"></a>L13–20 | 语句 | `for (… of catalog.issues)` | 双层循环遍历 `catalog.issues` 及其 `issue.cards`：键已在 `seen` 中则跳过，否则先加入 `seen` 再从 `byKey` 取卡，取到时把 `{ ...card, issue: issue.number, issueTint: issue.tint }` 推入 `ordered`。`byKey` 中查不到的键被静默丢弃（不报错）。 |  |
| <a id="u-c6526ca8d1"></a>L21 | 语句 | `fs.writeFileSync(path.join(root, "cards.json"))` | 把 `ordered` 以 2 空格缩进的 JSON 同步写入脚本同目录的 `cards.json`（整文件覆盖）；该文件随后被 `resolve-art.mjs` 读取。 |  |
| <a id="u-f59f6c5431"></a>L22 | 语句 | `console.log({ issues: catalog.issues.length, cards:…)` | 向控制台打印 `{ issues, cards }`：图鉴期数与实际写出的卡片数，用于人工核对（预期 56 / 784）。 |  |

### `design/card3d-all/crop-print-sheets.py` <a id="f-464fe36cd2"></a>

> Python（Pillow）后处理脚本：把 `render-print-sheets.mjs` 截出的整期长图 `sheets/issue-NN.png` 按同名 `issue-NN.json` 里记录的卡片矩形（CSS 像素，×2 换算为设备像素）裁成单张 700×1400 卡面，按 `manifest.json` 中同期各行的 `filename` 存到 `cards-print/`（JPEG `quality=90`）。属于 print 卡面“整期截图再裁切”的快速导出路径，需在 `sheets/` 生成之后手动运行；`sheets/` 与 `cards-print/` 目录都不在仓库中。

- 类型 python · 22 行 · 1,087 字节 · blob `33a460535b` · 解析：python ast · 带 BOM · 仓库内换行：crlf · 索引单元 9
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7de1883b07"></a>L1 | import | `import json, os` | （仅为副作用导入） |  |
| <a id="u-84fd11a447"></a>L2 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-21c5dfc470"></a>L3 | 赋值 | `root` | 脚本所在目录的绝对路径（`os.path.dirname(os.path.abspath(__file__))`），`manifest.json`、`sheets/`、`cards-print/` 都相对它定位，因此与运行时的当前目录无关。 |  |
| <a id="u-aa974e458e"></a>L4 | 赋值 | `manifest` | 以 UTF-8 读入同目录 `manifest.json` 得到的卡面清单数组（仓库中由 `render-cards.mjs` 写出，784 行）。每行含 `serial`、`issue`（两位字符串如 `"01"`）、`filename`（如 `0001_issue-01_amiya_e1.jpg`）、`art`、`art_kind` 等，本脚本只用 `issue` 和 `filename`。 |  |
| <a id="u-2c014fb9f8"></a>L5 | 赋值 | `by_issue` | 期号（`int`）到该期 manifest 行列表的字典，行保持 manifest 中的原始先后顺序，后面据此与裁切矩形按位置配对。 |  |
| <a id="u-662faa3549"></a>L6–7 | 语句 | `for row in manifest: by_issue.setdefault(int(row["issue"]),[]).append(` | 遍历 `manifest`，把每行按 `int(row["issue"])`（将 `"01"` 转成 `1`）用 `setdefault` 归组追加进 `by_issue`。 |  |
| <a id="u-5db1e7b4da"></a>L8 | 赋值 | `out` | 输出目录 `cards-print/` 的绝对路径（位于脚本目录下），裁出的单卡 JPEG 都写到这里；与 `render-cards-print.mjs` 的输出目录是同一个。 |  |
| <a id="u-a58096062b"></a>L8 | 语句 | `os.makedirs(out,exist_ok=True)` | 以 `exist_ok=True` 创建 `cards-print/` 目录，目录已存在时不报错（与 `out` 赋值写在同一行）。 |  |
| <a id="u-9653acb1f2"></a>L9–22 | 语句 | `for issue in sorted(by_issue): suffix=f"{issue:02d}" sheet=Image.open(` | 主循环：按期号升序打开 `sheets/issue-NN.png`（转 `RGB`）和同名 `issue-NN.json`（`render-print-sheets.mjs` 以 `deviceScaleFactor: 2` 截图时记录的各 `.render-card` 的 `left/top/width/height` CSS 像素矩形），把坐标 ×2 并 `round` 成像素框后 `crop`，以 `quality=90` 保存为 `cards-print/<row["filename"]>`。行数与矩形数不一致时只打印 `mismatch` 并按 `zip` 的较短长度继续；裁出尺寸不是 `(700,1400)` 时打印 `size` 警告但仍保存；每期结束打印 `issue N done <张数>`。缺少某期的 png/json 会直接抛 `FileNotFoundError`。 |  |

### `design/card3d-all/download-print-art.mjs` <a id="f-c276006639"></a>

> 把 `cards-resolved-print.json` 里引用的远程立绘批量下载到本地 `art-print/` 的一次性脚本：按 `art` URL 去重后用 32 个并发 worker 下载（120 秒超时、小于 1000 字节视为失败、本地已有且大于 1000 字节的文件跳过）。下载完后把已落盘图片对应卡片的 `art` 改写成 `./art-print/<文件名>`，并原地覆盖 `cards-resolved-print.json` 与 `cards-resolved-print.js`，使 `render-print.html` / `render-print-sheet.html`（`render.js` 把 `card.art` 用作 `<img src>`）改用本地图渲染；`gallery.html` 虽也加载该 JS，但 `gallery.js` 只显示 `./cards/<文件名>` 成品图、不读 `art`，不受影响。`new URL(art)` 不接受相对路径，对已本地化的数据重跑会抛 `Invalid URL`；仓库现存的 `cards-resolved-print.json` 仍全是远程 URL，且 `art-print/` 目录不在仓库中。

- 类型 js · 32 行 · 1,899 字节 · blob `9f82e6b90c` · 解析：acorn (module) · 带 BOM · 仓库内换行：crlf · 索引单元 23
- 被引用：[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84)、[`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-7712738a9f"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-7e3df6cfb2"></a>L2 | `node:path` | `path` | 外部模块 |
| <a id="u-37594c102a"></a>L3 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-aa0e79b50b"></a>L4 | const | `root` | 脚本所在目录（`design/card3d-all`）的绝对路径，用于定位 `cards-resolved-print.json`、`cards-resolved-print.js` 和下载目录 `art-print/`。 |  |
| <a id="u-b96feb75ee"></a>L5 | const | `cards` | 同步读入并解析 `cards-resolved-print.json`（`resolve-print.mjs` 的输出，784 条，每条带 `art` 立绘 URL 与 `artKind`）。脚本末尾会用本地化后的结果覆盖回这个文件，所以它既是输入也是输出。 |  |
| <a id="u-8e104902fc"></a>L6 | const | `urls` | 去重后的待下载立绘 URL 列表，按卡片顺序中首次出现的次序排列；当前数据下 784 张卡对应 536 个不同 URL（精一回退卡与精二卡共用同一张图）。 |  |
| <a id="u-10000dc641"></a>L6 | const | `seen` | 已收录的 `c.art` 值的 `Set`，只在构建 `urls` 时用来去重（与 `urls` 声明在同一行）。 |  |
| <a id="u-5ee05a8b9e"></a>L7 | 语句 | `for (… of cards)` | 遍历 `cards`，把尚未出现过的 `c.art` 加入 `seen` 并推入 `urls`，得到唯一 URL 列表。 |  |
| <a id="u-e9a601d795"></a>L8 | 语句 | `console.log({cards:cards.length, uniqueArt:urls.len…)` | 下载前打印概要 `{ cards, uniqueArt }`：卡片总数与去重后的图片数。 |  |
| <a id="u-159a86778f"></a>L9 | const | `dir` | 本地立绘目录 `art-print/` 的绝对路径；下载的文件以 URL 路径最后一段命名（如 `char_002_amiya_1.webp`），改写后的 `art` 也指向 `./art-print/<文件名>`。 |  |
| <a id="u-63f26a4c48"></a>L9 | 语句 | `fs.mkdirSync(dir)` | 以 `{ recursive: true }` 创建 `art-print/` 目录，已存在不报错（与 `dir` 声明在同一行）。 |  |
| <a id="u-2ac2bf3108"></a>L10 | let | `next` | 所有 `worker` 共享的任务游标：下一个待取的 `urls` 下标，靠单线程事件循环里的 `next++` 实现无锁分发。 |  |
| <a id="u-13b93548ac"></a>L10 | let | `done` | 已处理的 URL 计数，本地已有而跳过、下载成功、下载失败都会加一；用于每满 50 个打印一次进度以及最终汇总。 |  |
| <a id="u-7e3af292dc"></a>L10 | let | `failures` | 下载失败记录数组，元素为 `{ url, error }`，`error` 是异常的字符串形式（如 `Error: 404`、`Error: empty` 或超时错误）；失败不会中断其他下载，最终只打印总数和前 5 条样本。 |  |
| <a id="u-ae982db99c"></a>L10 | const | `start` | 开始下载时的 `Date.now()` 毫秒时间戳，用来在进度和汇总日志里计算已耗时秒数 `sec`。 |  |
| <a id="u-0809bf5097"></a>L11–26 | 函数 | `async worker()` | 下载协程：循环取 `urls[next++]`，目标文件为 `art-print/<URL 路径末段>`；本地文件已存在且大于 1000 字节则直接计数跳过，否则以 `AbortSignal.timeout(120000)` 发起 `fetch`，响应非 2xx 抛状态码、内容小于 1000 字节抛 `empty`，成功则 `fs.writeFileSync` 落盘，异常记入 `failures`。每处理满 50 个打印一行 JSON 进度。注意 `new URL(url)` 在 `try` 之外：若 `art` 已被改写成 `./art-print/...` 相对路径（即对已本地化的数据重跑），会抛 `Invalid URL` 使整个脚本失败。 | ← [`Promise.all(Array.from({length:32},()=>worker()))`](#u-09bfeccd14) |
| <a id="u-09bfeccd14"></a>L27 | 语句 | `Promise.all(Array.from({length:32},()=>worker()))` | 并发启动 32 个 `worker()` 并用顶层 `await Promise.all` 等全部下载循环结束。 | → [`worker`](#u-0809bf5097) |
| <a id="u-02c098ecf8"></a>L27 | 回调 | ↳ `Array.from({length:32}) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-40d78ae2d2"></a>L28 | 语句 | `console.log(JSON.stringify({done,total:urls.length,…)` | 打印最终汇总的一行 JSON：`done`、`total`（唯一 URL 数）、耗时 `sec`、失败数 `failures` 以及前 5 条失败记录 `failuresSample`。 |  |
| <a id="u-fd8b505c49"></a>L30 | const | `local` | 本地化后的卡片数组：对每张卡，若 `art-print/` 下存在以 `c.art` URL 末段命名的文件，就返回把 `art` 改成相对路径 `./art-print/<文件名>` 的副本，否则原样保留（仍为远程 URL）。这里只判断文件是否存在，不再检查大小。 |  |
| <a id="u-bb78f203e5"></a>L30 | 回调 | ↳ `cards.map(fn) callback(c)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1960854099"></a>L31 | 语句 | `fs.writeFileSync(path.join(root,"cards-resolved-print.js…)` | 把 `local` 以 2 空格缩进的 JSON 覆盖写回 `cards-resolved-print.json`，即原地改写自己的输入文件（之后 `render-cards-print.mjs`、`render-print-sheets.mjs` 读到的就是本地路径）。 |  |
| <a id="u-d5aa2b8acb"></a>L32 | 语句 | `fs.writeFileSync(path.join(root,"cards-resolved-print.js…)` | 把 `local` 写成 `cards-resolved-print.js`，内容为单行 `window.CARDS = [...];`，供 `gallery.html`、`render-print.html`、`render-print-sheet.html` 通过 `<script>` 加载。 |  |

### `design/card3d-all/gallery.css` <a id="f-f86a247b9a"></a>

> 预览画廊页 `gallery.html` 的全部样式：深色主题变量、页头与筛选控件、自适应列数的卡面缩略图网格（1:2 比例图、hover 上浮描金边）、空状态，以及 `max-width: 700px` 的移动端断点。只被 `gallery.html` 引用。

- 类型 css · 70 行 · 2,398 字节 · blob `b2874e0723` · 解析：postcss · 索引单元 27
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/gallery.html`](#f-e963d66534)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

#### <a id="u-30d0a82599"></a>L1–70 · (文件开头)

画廊页的全部样式。`:root` 定义深色主题变量（`--bg: #05070c`、`--gold: #f2c84b`、`--paper`、`--muted`、`--line` 等）；`.gallery-head` 是底部对齐、两端分布的 flex 页头，`.filters` 里的 `input`/`select` 统一为 38px 高的深色圆角控件，`.gallery-grid` 用 `repeat(auto-fill, minmax(170px, 1fr))` 自适应列数。`.card-tile img` 以 `aspect-ratio: .5` 保持 1:2 卡面比例并在 hover 时上移 3px、边框变金色，`.meta strong` 单行省略，`.empty` 跨满整行作空状态；`@media (max-width: 700px)` 下页头改为块级堆叠、搜索框占满一行、网格最小列宽降到 130px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0aac857ed4"></a>L1–9 | `:root` |  | 7 |
| <a id="u-30b68a4b3f"></a>L10 | `*` |  | 1 |
| <a id="u-fe8d9dee50"></a>L11 | `html, body` |  | 3 |
| <a id="u-77b0cdd214"></a>L12 | `body` |  | 1 |
| <a id="u-d8125be025"></a>L13–21 | `.gallery-head` |  | 7 |
| <a id="u-ddeddebe9f"></a>L22 | `.eyebrow` |  | 4 |
| <a id="u-7db355cbea"></a>L23 | `h1` |  | 3 |
| <a id="u-8bf7193c99"></a>L24 | `.sub` |  | 3 |
| <a id="u-02354d2635"></a>L25 | `.filters` |  | 4 |
| <a id="u-5f230a4f46"></a>L26–35 | `input, select` |  | 8 |
| <a id="u-f773f7c650"></a>L36 | `input[type="search"]` |  | 1 |
| <a id="u-af12d9cb82"></a>L37 | `select` |  | 1 |
| <a id="u-513521d792"></a>L38–42 | `.gallery-grid` |  | 3 |
| <a id="u-76aef1d678"></a>L43–48 | `.card-tile` |  | 4 |
| <a id="u-c352aeca15"></a>L49–58 | `.card-tile img` |  | 8 |
| <a id="u-bc0dbd2201"></a>L59 | `.card-tile:hover img` |  | 2 |
| <a id="u-d88e7d4431"></a>L60 | `.meta` |  | 1 |
| <a id="u-fcaf999b53"></a>L61 | `.meta strong` |  | 7 |
| <a id="u-f9c01f41dd"></a>L62 | `.meta span` |  | 5 |
| <a id="u-03918dd616"></a>L63 | `.empty` |  | 4 |
| <a id="u-a0b6d25820"></a>L64–70 | `@media (max-width: 700px)` |  | 5 条子规则 |
| <a id="u-232cf321d8"></a>L65 | `body` | `@media (max-width: 700px)` | 1 |
| <a id="u-a4a9e4f71d"></a>L66 | `.gallery-head` | `@media (max-width: 700px)` | 1 |
| <a id="u-98bced4b9e"></a>L67 | `.filters` | `@media (max-width: 700px)` | 2 |
| <a id="u-b6adebd412"></a>L68 | `input[type="search"]` | `@media (max-width: 700px)` | 2 |
| <a id="u-fcaed7a256"></a>L69 | `.gallery-grid` | `@media (max-width: 700px)` | 2 |

### `design/card3d-all/gallery.html` <a id="f-e963d66534"></a>

> 「通行证 v6 · 全卡面预览」页面骨架：页头（标题、计数行 `#countLabel`、搜索框 `#search` 与 `#issue`/`#stage`/`#rarity` 三个筛选下拉）加一个空的 `main#grid.gallery-grid`。依次加载 `gallery.css`、数据脚本 `cards-resolved-print.js`（定义 `window.CARDS`）和 `gallery.js`。随预览 ZIP 分发，在文件管理器里直接用浏览器打开。

- 类型 html · 37 行 · 1,302 字节 · blob `a00097fec1` · 解析：parse5 · 索引单元 20
- 被引用：[`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3)、[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)
- 引用：[`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84)、[`design/card3d-all/gallery.css`](#f-f86a247b9a)、[`design/card3d-all/gallery.js`](#f-c7e09e310e)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-f76ad938a9"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-09bc1db61b"></a>L2 | 结构 | `<html>` |  |
| <a id="u-8916846135"></a>L3 | 结构 | `<head>` |  |
| <a id="u-78552dbd03"></a>L4 | head | `meta charset=UTF-8` |  |
| <a id="u-9ae0a5c664"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1` |  |
| <a id="u-b93a5b0db8"></a>L6 | head | `title: 通行证 v6 · 全卡面预览` |  |
| <a id="u-6baba88875"></a>L7 | head | `link[rel=stylesheet] ./gallery.css` |  |
| <a id="u-ba46cf6b6e"></a>L8 | 结构 | `</head>` |  |
| <a id="u-b29c9cbd5a"></a>L9 | 结构 | `<body>` |  |
| <a id="u-3fbad9d55b"></a>L10–32 | 区块 | `header.gallery-head` | 画廊页页头：左侧是眉标 `ARK PASS ARCHIVE / FAN MADE`、标题「通行证全卡面预览」和计数行 `#countLabel`，右侧 `.filters` 放搜索框 `#search` 与 `#issue`、`#stage`、`#rarity` 三个下拉。`gallery.js` 读取这些控件的值做筛选，写入 `#countLabel` 文本，并向初始为空的 `#issue` 追加期数选项。 |
| <a id="u-2a6bb78e50"></a>L14 | 区块 | ↳ `p#countLabel.sub` |  |
| <a id="u-e3b285b25a"></a>L17 | 区块 | ↳ `input#search` |  |
| <a id="u-41e9fc8336"></a>L18 | 区块 | ↳ `select#issue` |  |
| <a id="u-f51aebf5bc"></a>L19–23 | 区块 | ↳ `select#stage` | 阶段筛选下拉，静态选项为空值（全部阶段）、`1`（精英一 E1）、`2`（精英二 E2）。`gallery.js` 通过 `stageSelect` 监听其 `change`，把选中值与 `String(card.stage)` 做全等比较。 |
| <a id="u-68f59a9395"></a>L24–30 | 区块 | ↳ `select#rarity` | 品质筛选下拉，静态选项为空值（全部品质）以及 `common`/`rare`/`epic`/`legendary`（普通/稀有/史诗/传说）。`gallery.js` 通过 `raritySelect` 监听其 `change`，按 `card.rarity` 全等过滤。 |
| <a id="u-5dcdc38a6d"></a>L33 | 区块 | `main#grid.gallery-grid` | 卡面缩略图网格容器，HTML 中为空。`gallery.js` 的 `render()` 每次筛选后整体覆写它的 `innerHTML`（一组 `a.card-tile`，或无结果时的 `.empty` 提示），排版由 `gallery.css` 的 `.gallery-grid` 控制。 |
| <a id="u-185ef2f040"></a>L34 | script | `script ./cards-resolved-print.js` |  |
| <a id="u-2f6a784cc2"></a>L35 | script | `script ./gallery.js` |  |
| <a id="u-01ff35a3d6"></a>L36 | 结构 | `</body>` |  |
| <a id="u-711d9d9222"></a>L37 | 结构 | `</html>` |  |

### `design/card3d-all/gallery.js` <a id="f-c7e09e310e"></a>

> 本地全卡面预览页 `gallery.html` 的脚本（普通 `<script>`，无导出）。从 `window.CARDS` 读取 784 张卡的数据，动态填充期数下拉，按搜索词/期数/阶段/品质筛选后把缩略图链接整体渲染进 `#grid`，图片地址是 `./cards/` 下按 `fileName` 规则命名的导出 JPEG。仓库内没有 `cards/` 目录，需先跑导出脚本或解压预览 ZIP 才能看到图；它只用于离线预览，与线上 `server/ui` 无关。

- 类型 js · 64 行 · 2,715 字节 · blob `0192a96529` · 解析：acorn (module) · 索引单元 24
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/gallery.html`](#f-e963d66534)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1943207457"></a>L1–3 | 函数 | `pad(value, length)` | 把值转成字符串并用 `0` 左补到 `length` 位。用于期数（2 位）和序号（4 位）在文件名与界面文字里的格式化。 | ← [`fileName`](#u-4bfb64bcf0) [`for (… of [...new Set(cards.map((card) => card.is…)`](#u-e9953cf4e7) [`render`](#u-8a95ef11e0) |
| <a id="u-a94d6a14cd"></a>L4–6 | 函数 | `esc(value)` | HTML 转义：`null`/`undefined` 当作空串，把 `&`、`<`、`>`、双引号、单引号替换成对应实体。`render()` 在把 `card.title` 写进 `title`/`alt` 属性和标题文本前调用。 | ← [`render`](#u-8a95ef11e0) |
| <a id="u-29e30553b0"></a>L5 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | （内联小回调） |  |
| <a id="u-4bfb64bcf0"></a>L7–16 | 函数 | `fileName(card)` | 根据卡数据算出导出图片文件名 `{serial 补4位}_issue-{issue 补2位}_{slug}_e{stage}.jpg`（如 `0003_issue-01_w_e1.jpg`）。`slug` 由 `card.title` 经 NFKD 分解去变音符、去掉撇号、把 `[a-zA-Z0-9]` 以外的字符连成 `_`、去首尾 `_` 并转小写得到；因为只保留 ASCII 字母数字，西里尔文标题（现有数据里 28 张，如 `Роса`）的 slug 为空，文件名形如 `0029_issue-03__e1.jpg`，`Młynar` 则变成 `m_ynar`。规则与 `render-cards.mjs`、`render-cards-print.mjs` 等导出脚本里的同名函数一致，画廊靠它定位 `./cards/` 下的图片。 | → [`pad`](#u-1943207457)<br>← [`render`](#u-8a95ef11e0) |
| <a id="u-4eee628e6e"></a>L18 | const | `cards` | `window.CARDS` 的浅拷贝数组，是画廊筛选和计数的全量数据源。`window.CARDS` 由 `gallery.html` 先加载的 `cards-resolved-print.js` 定义，当前为 784 张卡、56 期，用到的字段是 `title`、`key`、`issue`、`stage`、`rarity`、`serial`。 |  |
| <a id="u-e7f5d8e224"></a>L19 | const | `RARITY_LABEL` 键：`common` `rare` `epic` `legendary` | 品质英文键到中文标签的映射：`common`→普通、`rare`→稀有、`epic`→史诗、`legendary`→传说。只被 `rarityLabel` 查表使用。 |  |
| <a id="u-030b4d5fc9"></a>L20 | 函数 | `rarityLabel(value)` | 返回品质的中文标签，`RARITY_LABEL` 中查不到时原样返回入参。用于每张缩略图 `.meta` 副行的品质文字。 | ← [`render`](#u-8a95ef11e0) |
| <a id="u-00edf7d4af"></a>L21 | const | `grid` | 网格容器 `#grid` 的 DOM 引用，`render()` 向它的 `innerHTML` 写入筛选结果。 |  |
| <a id="u-d0987063ec"></a>L22 | const | `search` | 搜索框 `#search` 的 DOM 引用。`render()` 读取其 `value`（去首尾空白并转小写）作为搜索词，并监听它的 `input` 事件实时重绘。 |  |
| <a id="u-4ae4cdaf4d"></a>L23 | const | `issueSelect` | 期数下拉 `#issue` 的 DOM 引用。HTML 里它没有任何选项，由模块级 `for` 循环填入各期；`render()` 读取其 `value` 按期过滤。 |  |
| <a id="u-f89868850c"></a>L24 | const | `stageSelect` | 阶段下拉 `#stage` 的 DOM 引用，`render()` 读取其 `value`（空值、`1` 或 `2`）按阶段过滤。 |  |
| <a id="u-965adfd3e7"></a>L25 | const | `raritySelect` | 品质下拉 `#rarity` 的 DOM 引用，`render()` 读取其 `value`（空值或 `common`/`rare`/`epic`/`legendary`）按品质过滤。 |  |
| <a id="u-96ba21bb0e"></a>L26 | const | `countLabel` | 页头计数行 `#countLabel` 的 DOM 引用，`render()` 每次把它的 `textContent` 设为 `共 {总数} 张卡面 · 当前显示 {命中数} 张`。 |  |
| <a id="u-e9953cf4e7"></a>L28–33 | 语句 | `for (… of [...new Set(cards.map((card) => card.is…)` | 取 `cards` 中去重后的 `issue` 升序排列，为每一期创建 `<option>`（`value` 为期数字符串，文本为 `第 NN 期`）并追加到 `#issue`。注意这里和 HTML 里都没有「全部期数」的空选项，所以下拉默认选中最小的一期，页面初始只显示该期的卡，无法一次看全部期数。 | → [`pad`](#u-1943207457) |
| <a id="u-2b6ab5f062"></a>L28 | 回调 | ↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-2f31a24384"></a>L28 | 回调 | ↳ `[...new Set(cards.map((card) => card.issue))].sort(fn) call…(a, b)` | （内联小回调） |  |
| <a id="u-8a95ef11e0"></a>L35–58 | 函数 | `render()` | 画廊的重绘函数：读取搜索词和三个下拉的当前值过滤 `cards`，更新 `#countLabel` 计数文字，并整体重写 `#grid.innerHTML`；没有命中时输出 `<div class="empty">没有匹配的卡面。</div>`。无入参无返回值，绑定在搜索框 `input` 和三个下拉的 `change` 上，并在脚本末尾立即执行一次。 | → [`fileName`](#u-4bfb64bcf0) [`esc`](#u-a94d6a14cd) [`pad`](#u-1943207457) [`rarityLabel`](#u-030b4d5fc9)<br>← [`render()`](#u-035a105539) |
| <a id="u-59fcd48a25"></a>L40–46 | 回调 | ↳ `cards.filter(fn) callback(card)` | 筛选谓词：依次按期数（`String(card.issue)`）、阶段（`String(card.stage)`）、品质（`card.rarity`）与下拉值做全等比较，下拉值为空表示不限。搜索词则在 `card.title` 与 `card.key` 用空格拼接后的小写串里做子串包含匹配，四项都通过才返回 `true`。 |  |
| <a id="u-592b7ea44f"></a>L49–56 | 回调 | ↳ `filtered.map(fn) callback(card)` | ⚠️（代码已改，这段说明待核对）生成单张卡的缩略图 HTML：`a.card-tile` 链接到 `./cards/{fileName(card)}` 并在新标签页打开原图，内含 `loading="lazy"` 的 `<img>` 和 `.meta`（标题加一行 `ISSUE NN · E1/E2 · 品质中文`）。标题经 `esc` 转义；`card.stage === 1` 显示 `E1`，其余一律显示 `E2`。 |  |
| <a id="u-265ee783c2"></a>L60 | 语句 | `search.addEventListener('input')` | 给搜索框 `#search` 绑定 `input` 事件，每次输入都调用 `render()` 即时筛选（无防抖）。 |  |
| <a id="u-dc0281ba01"></a>L61 | 语句 | `issueSelect.addEventListener('change')` | 给期数下拉 `#issue` 绑定 `change` 事件，切换期数后调用 `render()` 重绘。 |  |
| <a id="u-8110d1d148"></a>L62 | 语句 | `stageSelect.addEventListener('change')` | 给阶段下拉 `#stage` 绑定 `change` 事件，切换阶段后调用 `render()` 重绘。 |  |
| <a id="u-7ce4bc3c4d"></a>L63 | 语句 | `raritySelect.addEventListener('change')` | 给品质下拉 `#rarity` 绑定 `change` 事件，切换品质后调用 `render()` 重绘。 |  |
| <a id="u-035a105539"></a>L64 | 语句 | `render()` | 脚本加载完成时的首次渲染调用：按控件初始值（期数为下拉默认选中的第一期，其余不限）画出网格和计数。 | → [`render`](#u-8a95ef11e0) |

### `design/card3d-all/make-cards.py` <a id="f-3f3bcfa378"></a>

> 做卡的总入口：自动下载模型并按顺序调用 `make-cutout.py`、`make-figure.py`、`make-depth.py`、`make-people.py`、`make-stars.py`，最后用 `tools/make-thumbs.mjs` 画小图。默认只补缺的素材，`--add` 登记新干员，`--all` 在整套换卡面后全部重做。不能从头画精一和精二的卡面。

- 类型 python · 235 行 · 11,442 字节 · blob `a3328fd7f4` · 解析：python ast · 索引单元 34
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`design/card3d-all/make-cutout.py`](#f-c17ab7df34)、[`design/card3d-all/make-figure.py`](#f-c82105049c)、[`design/card3d-all/make-stars.py`](#f-65bb56b07f)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`data/card-assets.json`](08-data.md#f-38644af639)、[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6)、[`design/card3d-all/make-cutout.py`](#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](#f-2c3ea336fb)、[`design/card3d-all/make-figure.py`](#f-c82105049c)、[`design/card3d-all/make-people.py`](#f-7deb328357)、[`design/card3d-all/make-stars.py`](#f-65bb56b07f)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)、[`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d59b12107d"></a>L1–10 | 语句 | `"""一条命令做卡：下载模型，按顺序调用 make-cutout.py、make-figure.py、make-depth.py、make-` | 文件头说明：一条命令做卡，依次调用哪五个脚本，最后用 `tools/make-thumbs.mjs` 画小图（要 Node 22 和 Edge 或 Chrome）；三种用法（补缺的、`--add` 登记新干员、`--all` 全部重做），以及模型下载到哪里、连不上时用 `HF_ENDPOINT` 换镜像。 |  |
| <a id="u-e9839f1dc9"></a>L11 | import | `import argparse` | （仅为副作用导入） |  |
| <a id="u-bb8850cadd"></a>L12 | import | `import hashlib` | （仅为副作用导入） |  |
| <a id="u-6d327b990a"></a>L13 | import | `import importlib` | （仅为副作用导入） |  |
| <a id="u-5d9b750157"></a>L14 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-63d59ce420"></a>L15 | import | `import os` | （仅为副作用导入） |  |
| <a id="u-c3d6ebb369"></a>L16 | import | `import re` | （仅为副作用导入） |  |
| <a id="u-d63b22f291"></a>L17 | import | `import shutil` | （仅为副作用导入） |  |
| <a id="u-b9c639c85d"></a>L18 | import | `import subprocess` | （仅为副作用导入） |  |
| <a id="u-28c18703dc"></a>L19 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-d622f620aa"></a>L20 | import | `import urllib.error` | （仅为副作用导入） |  |
| <a id="u-df2acbe9e6"></a>L21 | import | `import urllib.request` | （仅为副作用导入） |  |
| <a id="u-c04308c2cd"></a>L22 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-3e1d06c1b3"></a>L24 | 赋值 | `HERE` | 脚本所在的目录，用来找同目录的其他脚本和仓库根目录。 |  |
| <a id="u-72d1a2fc8f"></a>L25 | 赋值 | `MODELS, WORK` | 模型目录和临时目录，都在不进仓库的 `.tools/` 下；临时目录存人物蒙版和 SAM 编码，删掉会重新认。 |  |
| <a id="u-1db570ec2b"></a>L26 | 赋值 | `MEDIA` | 素材根目录 `public/_v024/minigames/pass/media`，要在仓库根目录运行。 |  |
| <a id="u-0e79183b75"></a>L27 | 赋值 | `LISTS` | 两份内容相同的卡面资源表，读第一份，改动时一起写。 |  |
| <a id="u-37a84a4b42"></a>L28 | 赋值 | `SAM` | SAM 2.1 模型所在的仓库名，`SOURCES` 里四个文件共用。 |  |
| <a id="u-8d449b363e"></a>L30–39 | 赋值 | `SOURCES` | 三组模型的下载清单：`people` 认人物、`depth` 估深度、`sam` 按点抠人物。每个文件记着来源、存放名、大小和 SHA-256。 |  |
| <a id="u-4899c14690"></a>L42–71 | 函数 | `download` | 下载一个模型文件，已有就跳过。先写到 `.part`，断了从已有的位置接着下，最多试 8 次；大小和 SHA-256 都对才改成正式名字，校验不对就删掉并退出。 | ← [`fetch`](#u-76afaabd86) |
| <a id="u-76afaabd86"></a>L74–76 | 函数 | `fetch` | 下载一组模型的全部文件。 | → [`download`](#u-4899c14690)<br>← [`fill`](#u-db4f3df830) [`remake`](#u-15c70b5a87) |
| <a id="u-a568b0cb16"></a>L79–82 | 函数 | `run` | 用当前的 Python 运行同目录的一个脚本，出错就停下并提示可以再运行。 | ← [`fill`](#u-db4f3df830) [`remake`](#u-15c70b5a87) |
| <a id="u-fa78b0a339"></a>L85–87 | 函数 | `load` | 读取目录和卡面资源表，返回（期号, 干员）列表和资源表。 | ← [`add`](#u-0324af684a) [`fill`](#u-db4f3df830) [`remake`](#u-15c70b5a87) |
| <a id="u-724289ad2b"></a>L90–91 | 函数 | `stages` | 这位干员有哪几个阶段的 2–5 星卡，规则与 `app/catalog.js` 相同（`editions` 限制在 1–2）。 | ← [`add`](#u-0324af684a) [`fill`](#u-db4f3df830) |
| <a id="u-5e9f313c2d"></a>L94–95 | 函数 | `face` | 资源记录对应的成品卡面在磁盘上的路径。 | ← [`add`](#u-0324af684a) [`fill`](#u-db4f3df830) [`remake`](#u-15c70b5a87) |
| <a id="u-0324af684a"></a>L98–147 | 函数 | `add` | 登记新干员：找出目录里有、资源表里没有的卡，先检查素材是否齐全、卡面是否 700×1400，有问题就全部列出并退出，什么都不写。然后接着现有总数编号，在卡面上印编号和星星，存进 `media/card-faces/`，复制精二立绘，最后更新两份资源表。 | → [`face`](#u-5e9f313c2d) [`find`](#u-69eb54db61) [`load`](#u-fa78b0a339) [`save`](#u-ac1be9efbf) [`stages`](#u-724289ad2b)<br>← [`main`](#u-474cbbed07) |
| <a id="u-322c4e4775"></a>L100 | import | ↳ `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-69eb54db61"></a>L106–112 | 函数 | ↳ `find` | 在素材文件夹里按几种扩展名找文件，缺少或尺寸不对就记进 `problems`。 | ← [`add`](#u-0324af684a) |
| <a id="u-8ae8ca9e40"></a>L123 | import | ↳ `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-ac1be9efbf"></a>L150–152 | 函数 | `save` | 把资源表写进两份 `card-assets.json`，格式和 `make-stars.py` 写的一致。 | ← [`add`](#u-0324af684a) |
| <a id="u-db4f3df830"></a>L155–186 | 函数 | `fill` | 检查缺什么素材，只下载并运行用得到的：缺精一立绘跑 `make-cutout.py --only-new`，其中新抠的再用 `make-figure.py` 换成官方全身立绘，缺深度图跑 `make-depth.py`，缺大隐藏卡面（`core` 的干员，以及以前做过、现在已停发的）先给 `SPOTS` 里的干员跑 `make-people.py`，再跑 `make-stars.py --only-ultimate`；最后总会跑一次 `node tools/make-thumbs.mjs --only-new` 补小图。有卡还没登记就退出并提示用 `--add`。 | → [`face`](#u-5e9f313c2d) [`fetch`](#u-76afaabd86) [`load`](#u-fa78b0a339) [`run`](#u-a568b0cb16) [`stages`](#u-724289ad2b)<br>← [`main`](#u-474cbbed07) |
| <a id="u-15c70b5a87"></a>L189–210 | 函数 | `remake` | 全部重做：先下好全部模型，再清空临时目录、删掉旧的深度图和大隐藏卡面，分三份同时认人物，然后依次完整运行五个脚本（`make-figure.py` 排在 `make-cutout.py` 之后、`make-depth.py` 之前），最后用 `tools/make-thumbs.mjs` 重画全部小图，编号不变。结束时提醒检查 `people.png` 并把 `ART_VERSION` 加 1。 | → [`face`](#u-5e9f313c2d) [`fetch`](#u-76afaabd86) [`load`](#u-fa78b0a339) [`run`](#u-a568b0cb16)<br>← [`main`](#u-474cbbed07) |
| <a id="u-474cbbed07"></a>L213–231 | 函数 | `main` | 入口：解析参数，切到仓库根目录（在哪里运行都行），检查依赖是否装好；有 `--add` 先登记，最后全部重做或补做缺的。 | → [`add`](#u-0324af684a) [`fill`](#u-db4f3df830) [`remake`](#u-15c70b5a87)<br>← [`if __name__ == '__main__': main()`](#u-2b8da2cef6) |
| <a id="u-2b8da2cef6"></a>L234–235 | 语句 | `if __name__ == '__main__': main()` | 直接运行脚本时执行 `main`。 | → [`main`](#u-474cbbed07) |

### `design/card3d-all/make-cutout.py` <a id="f-c17ab7df34"></a>

> 离线脚本：精一只有成品卡面，用它求出共用底图（存成 `e1-ground.png`），把人物抠成透明立绘写到 `media/card-art/`。人物识别用 anime-seg，可分几份同时跑；`--only-new` 只补缺的。抠出来的精一立绘没有腿脚，随后由 `make-figure.py` 换成官方全身立绘。一般由 `make-cards.py` 调用。

- 类型 python · 186 行 · 10,357 字节 · blob `4bd798532b` · 解析：python ast · 索引单元 27
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`design/card3d-all/make-cards.py`](#f-3f3bcfa378)、[`design/card3d-all/make-figure.py`](#f-c82105049c)、[`design/card3d-all/make-stars.py`](#f-65bb56b07f)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`data/card-assets.json`](08-data.md#f-38644af639)、[`design/card3d-all/make-cards.py`](#f-3f3bcfa378)、[`design/card3d-all/make-depth.py`](#f-2c3ea336fb)、[`design/card3d-all/make-figure.py`](#f-c82105049c)、[`design/card3d-all/make-stars.py`](#f-65bb56b07f)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)、[`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8cec5b7fba"></a>L1–15 | 语句 | `"""精一卡面共用一张底图。把人物从成品卡面里抠出来，做成没印字、带透明的立绘。 3D 检视要把人物和底分开才能前后错开（box-art.j` | 文件头说明：精一卡面共用一张底图，把人物抠成没印字、带透明的立绘；依赖、模型来源、分几份同时跑的命令，`--only-new` 只补还没有立绘的，以及输入输出的目录。 |  |
| <a id="u-724933a77d"></a>L16 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-dc3aa8739a"></a>L17 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-3128c5c632"></a>L18 | import | `from concurrent.futures import ThreadPoolExecutor` | （仅为副作用导入） |  |
| <a id="u-c2a3ec0975"></a>L19 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-95dbadc8e0"></a>L21 | import | `import cv2` | （仅为副作用导入） |  |
| <a id="u-2656ab372b"></a>L22 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-6d534d7c6e"></a>L23 | import | `import onnxruntime as ort` | （仅为副作用导入） |  |
| <a id="u-6548813228"></a>L24 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-9df73842d6"></a>L26 | 赋值 | `MEDIA` | 素材根目录 `public/_v024/minigames/pass/media`，要在仓库根目录运行。 |  |
| <a id="u-37de6ee868"></a>L27 | 赋值 | `WIDE, TALL` | 卡面的宽和高：700×1400。 |  |
| <a id="u-6290d12e17"></a>L29 | 赋值 | `TYPE` | 卡面上印着字的四块区域（左上小字、右上期号、左侧竖字、品质标），抠图时把字去掉；卡面版式变了要改。 |  |
| <a id="u-961b9c0e70"></a>L30 | 赋值 | `EDGE` | 卡面四周边框和旁边压缩噪点占的宽度（像素），这一圈的画面改用里侧的往外延。 |  |
| <a id="u-605de11cbd"></a>L31 | 赋值 | `GROUND` | 推算好的精一共用底图，透明通道记着哪些像素可信；完整运行时重新生成，`--only-new` 时直接读取，新增几张卡就不用再认全部人物。 |  |
| <a id="u-914df89cbc"></a>L32 | 赋值 | `PANEL` | 底部文字栏开始压暗和完全盖住的纵坐标，立绘在这之间渐渐变透明。 |  |
| <a id="u-e486951831"></a>L35–38 | 函数 | `cards` | 读 `data/card-assets.json`，列出精一和精二每张卡的干员 id、阶段和卡面文件路径；大隐藏不在内，由 `make-stars.py` 管。 | ← [`picture`](#u-ba87d5c061) [`main`](#u-9b7b62f72f) |
| <a id="u-7408502cec"></a>L41–42 | 函数 | `read` | 把一张图读成 RGB 数组。 | ← [`picture`](#u-ba87d5c061) [`find_people`](#u-1b815b97d3) [`main`](#u-9b7b62f72f) [`make`](#u-5ea18b8917) |
| <a id="u-ba87d5c061"></a>L45–49 | 函数 | `picture` | 取一张精二卡面对应的整幅画面（700×1400，从头到卡底都没有字），用的是 `media/card-art/` 里的精二立绘；立绘不是 1:2、和卡面对不上的，退回卡面上文字栏以上的一段。`make-stars.py` 和 `make-people.py` 认人物时用，蒙版才能一直到卡底。 | → [`cards`](#u-e486951831) [`read`](#u-7408502cec) |
| <a id="u-1b815b97d3"></a>L52–70 | 函数 | `find_people` | 用 anime-seg 认出每张卡面里的人物，存成灰度 PNG 到临时目录；`look` 决定看哪一幅画面：不给就是卡面上文字栏以上的一段（精一抠图用），给 `picture` 就从头认到卡底（大隐藏用），蒙版和画面一样高。已经认过的跳过，全部认过就不加载模型。 | → [`read`](#u-7408502cec)<br>← [`main`](#u-9b7b62f72f) |
| <a id="u-81f6865d25"></a>L73–75 | 函数 | `person` | 读一张卡面的人物灰度图，转成 0–1，并把文字栏那一段补成 0。 | ← [`ground`](#u-c8bb1a71e9) [`main`](#u-9b7b62f72f) [`make`](#u-5ea18b8917) |
| <a id="u-c8bb1a71e9"></a>L78–108 | 函数 | `ground` | 求所有精一卡面共用的底图：每个像素只看没有人物的那些卡面，取最常见的颜色；样本不到 6 张的地方不可信，用四周的颜色由近及远补平。返回底图和哪里可信。 | → [`person`](#u-81f6865d25)<br>← [`main`](#u-9b7b62f72f) |
| <a id="u-c3cb3fb706"></a>L84–95 | 函数 | ↳ `strip` | 算底图的一条（50 行高）：按亮度统计没有人物的卡面，取最密集的一档求平均颜色，并返回这一档有多少张。 |  |
| <a id="u-7c92633534"></a>L111–116 | 函数 | `spots` | 画出 `TYPE` 四块印字区域的遮罩。 | ← [`cutout`](#u-d83a50525e) |
| <a id="u-d83a50525e"></a>L119–156 | 函数 | `cutout` | 把一张精一卡面抠成带透明的立绘：和底图的差别决定透明度，和底一样深的衣服靠识别出的人物补实；底图不可信的地方只信识别结果，右边缘的渐变有深浅两种，放宽几个色阶。随后去掉零星噪点、补上人物身上的小洞、修补印字盖住的地方、把边框底下用里侧画面延出去，文字栏处渐隐。 | → [`spots`](#u-7c92633534)<br>← [`main`](#u-9b7b62f72f) [`make`](#u-5ea18b8917) |
| <a id="u-9b7b62f72f"></a>L159–182 | 函数 | `main` | 入口：带份数时只认人物。不带时认完剩下的，求出底图并存成 `GROUND`，再用 8 个线程生成全部精一立绘。只处理精一；带 `--only-new` 时只处理缺立绘的卡，底图直接读存好的。 | → [`cards`](#u-e486951831) [`cutout`](#u-d83a50525e) [`find_people`](#u-1b815b97d3) [`ground`](#u-c8bb1a71e9) [`person`](#u-81f6865d25) [`read`](#u-7408502cec)<br>← [`if __name__ == '__main__': main()`](#u-7d30d02df0) |
| <a id="u-5ea18b8917"></a>L177–179 | 函数 | ↳ `make` | 处理一张精一卡：抠出立绘，存为带透明的 WebP。 | → [`cutout`](#u-d83a50525e) [`person`](#u-81f6865d25) [`read`](#u-7408502cec) |
| <a id="u-7d30d02df0"></a>L185–186 | 语句 | `if __name__ == '__main__': main()` | 直接运行脚本时执行 `main`。 | → [`main`](#u-9b7b62f72f) |

### `design/card3d-all/make-depth.py` <a id="f-2c3ea336fb"></a>

> 离线脚本：用 Depth Anything V2 Small 给稀有及以上的卡面生成 196×392 的深度图，写到 `media/card-depth/`，文件名与立绘相同，可分几份同时跑；人物保持高度、旁边的背景缓降，侧看时边缘才不会扯开。网页的 `passLayers` 读取这些图；换了立绘要删掉旧图重新生成。

- 类型 python · 96 行 · 4,928 字节 · blob `2fde76e9d5` · 解析：python ast · 索引单元 19
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`design/card3d-all/make-cards.py`](#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](#f-c17ab7df34)、[`design/card3d-all/make-figure.py`](#f-c82105049c)、[`design/card3d-all/make-stars.py`](#f-65bb56b07f)、[`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`data/card-assets.json`](08-data.md#f-38644af639)、[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)、[`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c8179cd34d"></a>L1–10 | 语句 | `"""给有特效的卡面（稀有及以上）生成深度图，3D 检视按它决定画面各处浮起多高。 深度由 Depth Anything V2 Small（` | 文件说明：给稀有及以上的卡面生成深度图，写明所用模型（Depth Anything V2 Small，Apache-2.0）、依赖、下载地址、运行方法和可选的分份参数；已有的输出会跳过，重做要先删掉旧图，并把 `app/catalog.js` 的 `ART_VERSION` 加 1。 |  |
| <a id="u-ab6ccae34c"></a>L11 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-414b0477ca"></a>L12 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-2b90bebaa9"></a>L13 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-9a4fb212d4"></a>L15 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-4c2971f86c"></a>L16 | import | `import onnxruntime as ort` | （仅为副作用导入） |  |
| <a id="u-a6efe7f2d1"></a>L17 | import | `from PIL import Image, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-ad546201a6"></a>L19 | 赋值 | `ROOT` | 前端静态目录，读立绘与卡面、写深度图都以它为根。 |  |
| <a id="u-ee175bbd5b"></a>L20 | 赋值 | `OUT` | 深度图的输出目录 `media/card-depth/`。 |  |
| <a id="u-ba7e577bf6"></a>L21 | 赋值 | `SIZE` | 深度图尺寸，宽 196、高 392，与卡面同为 1:2；`box-art.js` 的 `passLayers` 按同样大小使用。 |  |
| <a id="u-a4f96ba272"></a>L23 | 赋值 | `STILL` | 画面里始终不动的那一层深度（0.35），要和 `pass-model.js` 着色器里的一致；`ease_down` 用它限制边框旁边的错开量。 |  |
| <a id="u-0059efd79d"></a>L24 | 赋值 | `REACH` | 歪到底时画面最前和最后错开多少个深度图像素（0.12 个卡宽，竖向减半后像素数相同），要和 `pass-model.js` 着色器里的一致。 |  |
| <a id="u-18e6859e43"></a>L26 | 赋值 | `SLOPE` | 深度图相邻像素最多差多少，由 `REACH` 算出，留了四分之一的余量；差到 `1 / REACH` 时两处画面会抢同一个像素，侧看边缘会扯开。 |  |
| <a id="u-c5aef46e22"></a>L29–37 | 函数 | `sources` | 逐张列出要算深度的卡面（精二和核心干员，即稀有及以上），给出立绘文件名、立绘路径和成品卡面路径；精一借用精二立绘时文件名相同，由 `main` 去重。 | ← [`main`](#u-64d2e57bfc) |
| <a id="u-1608947139"></a>L40–47 | 函数 | `flatten` | 把立绘铺在深蓝底上，返回图片和看得见的范围；立绘比例不是 1:2 时改用成品卡面，和网页的处理一致。 | ← [`main`](#u-64d2e57bfc) |
| <a id="u-ef0ee94e4b"></a>L50–62 | 函数 | `depth_of` | 用模型估算一张图的深度，越亮越靠前。远近只按上面八成里看得见的部分归一化（底部两成是腿脚和地面，算进来会把上半身的起伏压扁），透明处记为 0；最后把前景外扩一点，交给 `ease_down` 处理旁边的背景。 | → [`ease_down`](#u-e1315356cb)<br>← [`main`](#u-64d2e57bfc) |
| <a id="u-e1315356cb"></a>L65–80 | 函数 | `ease_down` | 让人物保持原来的高度，旁边的背景从轮廓往外按 `SLOPE` 的坡降下去，这样既不扯开也不损失立体感；左右和上边挨着边框的地方限制错开量，免得露出画面外面，最后轻微柔化。返回灰度图。 | ← [`depth_of`](#u-ef0ee94e4b) |
| <a id="u-64d2e57bfc"></a>L83–93 | 函数 | `main` | 入口：按命令行给的模型路径和「第几份/共几份」处理自己那一份，跳过已有的，存成无损 WebP（有损压缩会带进起伏，坡度又会超限）。 | → [`depth_of`](#u-ef0ee94e4b) [`flatten`](#u-1608947139) [`sources`](#u-c5aef46e22)<br>← [`main()`](#u-e41a264cf8) |
| <a id="u-e41a264cf8"></a>L96 | 语句 | `main()` | 直接运行时执行 `main`。 | → [`main`](#u-64d2e57bfc) |

### `design/card3d-all/make-figure.py` <a id="f-c82105049c"></a>

> 离线脚本：下载官方的精一全身立绘，按特征点对到成品卡面上人物的位置，换掉 `make-cutout.py` 抠出来的、没有腿脚的 `media/card-art/<id>_1.webp`，这样画面才能铺到卡底。也可以给出 `干员id:2` 修立绘不是 1:2 的精二。官方没有或对不上的保留原来的。一般由 `make-cards.py` 调用。

- 类型 python · 126 行 · 6,367 字节 · blob `c6c84058a5` · 解析：python ast · 索引单元 25
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`design/bust/align.py`](#f-4353120e3e)、[`design/card3d-all/make-cards.py`](#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](#f-c17ab7df34)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`data/card-assets.json`](08-data.md#f-38644af639)、[`design/card3d-all/make-cards.py`](#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](#f-2c3ea336fb)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6b78fa4bf4"></a>L1–11 | 语句 | `"""用官方的全身立绘换掉从卡面里抠的精一立绘，人物从头到脚都有，画面才能一直铺到卡底。 成品卡面的下面两成是文字栏，make-cutout` | 文件头说明：为什么要用官方的全身立绘换掉抠出来的精一立绘，怎么按特征点对到卡面上，排在哪个脚本之后，运行命令，原图下载到 `.tools/card-source/`，对不上时怎么办，以及换了立绘要重做深度图并把 `ART_VERSION` 加 1。 |  |
| <a id="u-105372c44d"></a>L12 | import | `import io` | （仅为副作用导入） |  |
| <a id="u-eb3f7be96b"></a>L13 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-af60e66bf4"></a>L14 | import | `import os` | （仅为副作用导入） |  |
| <a id="u-7467f9a90f"></a>L15 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-ff7a612f75"></a>L16 | import | `import urllib.error` | （仅为副作用导入） |  |
| <a id="u-c0c3de9ba0"></a>L17 | import | `import urllib.parse` | （仅为副作用导入） |  |
| <a id="u-c859db21ed"></a>L18 | import | `import urllib.request` | （仅为副作用导入） |  |
| <a id="u-30a349b5ba"></a>L19 | import | `from concurrent.futures import ThreadPoolExecutor` | （仅为副作用导入） |  |
| <a id="u-d966d110de"></a>L20 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-2a013fafee"></a>L22 | import | `import cv2` | （仅为副作用导入） |  |
| <a id="u-c3a2a6777a"></a>L23 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-2693534660"></a>L24 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-cf006ca810"></a>L26 | 赋值 | `MEDIA` | 素材根目录 `public/_v024/minigames/pass/media`，要在仓库根目录运行。 |  |
| <a id="u-dd1d6403a5"></a>L27 | 赋值 | `SOURCE` | 官方原图下载到的目录 `.tools/card-source`，不进仓库，下过的不再下。 |  |
| <a id="u-b515091e1d"></a>L29 | 赋值 | `HOST` | 官方立绘的下载地址前缀（GitHub 上的游戏资源仓库）；连不上时用环境变量 `ARK_ART_HOST` 换成镜像。 |  |
| <a id="u-65b9502ce5"></a>L30 | 赋值 | `WIDE, TALL` | 卡面的宽和高：700×1400。 |  |
| <a id="u-b977475516"></a>L31 | 赋值 | `SEEN` | 成品卡面从上往下到 1050 像素为止都是画面，再往下渐渐变成文字栏；对位置时只用上面这一段。 |  |
| <a id="u-db6a7b9af2"></a>L32 | 赋值 | `GROUND` | 精一卡面底色的大概颜色，找特征点之前垫在官方立绘透明的地方。 |  |
| <a id="u-d25f05e521"></a>L35–54 | 函数 | `fetch` | 取一位干员某阶段的官方立绘，返回本地路径：已经下过的直接用；先试高清的 `<id>_<阶段>b.png`，再试 `<id>_<阶段>.png`，各最多三次，下完用 PIL 核对是不是完整的图；官方没有（404）时返回 `None`。 | ← [`main`](#u-a9458c0947) |
| <a id="u-2e521e154e"></a>L57–80 | 函数 | `place` | 算出官方立绘在成品卡面上的缩放和平移 `(scale, x, y)`：用 SIFT 特征点配对，`estimateAffinePartial2D` 剔除配错的，再按最小二乘只算等比缩放和平移。对得上的点不到 40 个、算出来带旋转、或误差中位数超过 0.8 像素时返回 `None`。 | ← [`main`](#u-a9458c0947) [`make`](#u-50492850eb) |
| <a id="u-07bfbc05a4"></a>L83–98 | 函数 | `lay` | 把官方立绘按缩放和平移摆到 700×1400 的透明画布上，返回 RGBA 图。先乘上透明度再缩放，边上不会带进底色；缩小时用面积平均，剩下的零头和平移交给 `warpAffine`。 | ← [`main`](#u-a9458c0947) [`make`](#u-50492850eb) |
| <a id="u-a9458c0947"></a>L101–122 | 函数 | `main` | 入口：读 `data/card-assets.json`，命令行给了 `干员id:阶段` 就只做这些，不给就做全部精一；先并行下载，再逐张调用 `make`，最后打印换了几张、哪些保留原来的。 | → [`fetch`](#u-d25f05e521) [`lay`](#u-07bfbc05a4) [`place`](#u-2e521e154e)<br>← [`if __name__ == '__main__': main()`](#u-1267e6f724) |
| <a id="u-50492850eb"></a>L110–118 | 函数 | ↳ `make` | `main` 里处理一张卡：下载到的官方立绘用 `place` 对到成品卡面上，`lay` 摆好，存成 `media/card-art/<id>_<阶段>.webp`；没有原图或对不上时返回说明文字、不动原来的图。 | → [`lay`](#u-07bfbc05a4) [`place`](#u-2e521e154e) |
| <a id="u-1267e6f724"></a>L125–126 | 语句 | `if __name__ == '__main__': main()` | 直接运行脚本时执行 `main`。 | → [`main`](#u-a9458c0947) |

### `design/card3d-all/make-hd.py` <a id="f-1390dad634"></a>

> 用 Real-ESRGAN 把立绘放大两倍，给「AI 超分」画质用。要显卡；做出来的图在 `media/card-hd/`，随仓库提交，已有的会跳过。

- 类型 python · 94 行 · 4,454 字节 · blob `6200e1d81d` · 解析：python ast · 索引单元 21
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-606379ac7a"></a>L1–8 | 语句 | `"""「我的 → 卡片画质 → AI 超分」用的高清立绘：把 media/card-art/ 每张立绘用 Real-ESRGAN 的动漫模型` | 文件开头的说明：做什么用、装哪些包、模型去哪下载、怎么运行。 |  |
| <a id="u-c5bc40f3d8"></a>L9 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-303395b4ef"></a>L10 | import | `import time` | （仅为副作用导入） |  |
| <a id="u-b96fc164fb"></a>L11 | import | `from concurrent.futures import ThreadPoolExecutor` | （仅为副作用导入） |  |
| <a id="u-21cf1df6e9"></a>L12 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-305542deee"></a>L14 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-890007582e"></a>L15 | import | `import torch` | （仅为副作用导入） |  |
| <a id="u-912b1d6eb6"></a>L16 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-3595578276"></a>L17 | import | `from spandrel import ModelLoader` | （仅为副作用导入） |  |
| <a id="u-ef1edeac00"></a>L18 | import | `from torch.nn import functional as F` | （仅为副作用导入） |  |
| <a id="u-745270b6fd"></a>L20 | 赋值 | `MEDIA` | 素材根目录 `public/_v024/minigames/pass/media`，要在仓库根目录运行。 |  |
| <a id="u-9daf3a3b45"></a>L21 | 赋值 | `WIDE, HIGH` | 成品的宽和高，卡面的两倍：1400×2800。 |  |
| <a id="u-d83bb27e3f"></a>L22 | 赋值 | `TILE, EDGE` | 一次放大 256 像素见方的一块，四周多带 16 像素，拼起来看不出接缝。 |  |
| <a id="u-1ff9a3c967"></a>L23 | 赋值 | `DEVICE` | 有显卡就用 `cuda`，没有用处理器。 |  |
| <a id="u-76c1132c6e"></a>L24 | 赋值 | `KIND` | 计算精度：显卡上用半精度，快一倍；处理器用单精度。 |  |
| <a id="u-cc905530fb"></a>L27–41 | 函数 | `enlarge` | 把一张图分块放大 4 倍，再缩到 `WIDE`×`HIGH`；整块一个颜色的（透明处）直接填，不用算。 | ← [`fine`](#u-6697486292) |
| <a id="u-5b9e67ec12"></a>L44–54 | 函数 | `fill` | 给透明的地方补颜色：把旁边的颜色一层层铺过去，放大后边上不会渗黑线。 | ← [`fine`](#u-6697486292) |
| <a id="u-6697486292"></a>L57–65 | 函数 | `fine` | 做一张立绘：不透明的直接放大；有透明的先补色再放大，透明度另外放大一遍，拼成带透明的图。 | → [`enlarge`](#u-cc905530fb) [`fill`](#u-5b9e67ec12)<br>← [`main`](#u-05117b7b76) |
| <a id="u-49d07a0dc6"></a>L68–72 | 函数 | `save` | 存成 WebP，先写临时文件再改名，中途停掉不会留下半张图。 |  |
| <a id="u-05117b7b76"></a>L75–90 | 函数 | `main` | 主流程：找出 `media/card-art/` 里还没做的（可以只做某些文件名开头的），逐张放大，存图交给几个线程，每 16 张报一次进度。 | → [`fine`](#u-6697486292)<br>← [`if __name__ == '__main__': main(*sys.argv[1:])`](#u-61dd9b1b08) |
| <a id="u-61dd9b1b08"></a>L93–94 | 语句 | `if __name__ == '__main__': main(*sys.argv[1:])` | 命令行入口，参数是模型路径和可选的文件名开头。 | → [`main`](#u-05117b7b76) |

### `design/card3d-all/make-people.py` <a id="f-7deb328357"></a>

> 离线脚本：用 SAM 2.1 按手工指定的点，重新抠 39 名 `make-stars.py` 自动认不准的干员，结果放进临时目录，要在 `make-stars.py` 之前运行。卡面位置和尺寸复用 `make-cutout.py`，网站运行时用不到。

- 类型 python · 137 行 · 12,080 字节 · blob `9cf75492ad` · 解析：python ast · 索引单元 18
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`design/card3d-all/make-cards.py`](#f-3f3bcfa378)、[`design/card3d-all/make-stars.py`](#f-65bb56b07f)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`data/card-assets.json`](08-data.md#f-38644af639)、[`design/card3d-all/make-stars.py`](#f-65bb56b07f)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-863885c638"></a>L1–10 | 语句 | `"""make-stars.py 用 anime-seg 自动认人物，少数画面会认错：深色的人物没认全，或者背景里的烟火、建筑也当成人物。这` | 文件头说明：什么情况要用它（自动认人物时深色的没认全，或把背景里的烟火、建筑也算进去），依赖、模型来源、运行命令，以及结果和总览图存在哪里。 |  |
| <a id="u-2c257b039b"></a>L11 | import | `import importlib` | （仅为副作用导入） |  |
| <a id="u-c0a51de5d3"></a>L12 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-9fedf20874"></a>L13 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-b8a9f7c2b3"></a>L14 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-37a2441b28"></a>L16 | import | `import cv2` | （仅为副作用导入） |  |
| <a id="u-1fd31ac570"></a>L17 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-7c7b14288a"></a>L18 | import | `import onnxruntime as ort` | （仅为副作用导入） |  |
| <a id="u-99cff8c87c"></a>L19 | import | `from PIL import Image, ImageDraw` | （仅为副作用导入） |  |
| <a id="u-03b08a2ae0"></a>L21 | 赋值 | `cut` | 导入同目录的 `make-cutout.py`（文件名带短横线，只能用 `importlib`），复用它的尺寸常量、读图和人物识别。 |  |
| <a id="u-0a27b41e8a"></a>L22 | 赋值 | `WIDE, HIGH, SIZE` | 三个尺寸：`WIDE`、`HIGH` 是整张卡面的宽和高（取自 `make-cutout.py`），人物从头抠到卡底；`SIZE` 是送进模型的正方形边长 1024。 |  |
| <a id="u-fb5cac8d06"></a>L24–64 | 赋值 | `SPOTS` | 要重新抠的 39 名干员：每名对应两组点，前一组在人物身上，后一组在背景上，坐标单位是卡面上的一百像素。`main` 不指定干员时全部处理。 |  |
| <a id="u-7825fd6308"></a>L67–72 | 函数 | `smooth` | 导向滤波：按画面明暗修整蒙版，让边缘贴着画面里的轮廓。`reach` 是取样半径，`slack` 越大边越柔。 | ← [`main`](#u-19cc85899c) |
| <a id="u-634ee4606f"></a>L75–82 | 函数 | `tidy` | 清理蒙版：先把小于 `least` 像素的零碎块去掉，再把同样小的洞补上。直接改传入的数组并返回它。 | ← [`main`](#u-19cc85899c) |
| <a id="u-27b5add09c"></a>L85–95 | 函数 | `encode` | 取一张画面的模型编码。`target` 这个 npz 已经有就直接读，没有才缩放到 1024×1024、归一化后运行编码模型并存下来；`model` 是空列表时才加载编码模型，放进去供后面的画面共用。 | ← [`main`](#u-19cc85899c) |
| <a id="u-2bb21edc13"></a>L98–108 | 函数 | `pick` | 把人物点和背景点交给解码模型，从返回的几张蒙版里取把握最大的一张，放大到 `WIDE`×`HIGH` 并换算成 0–1。 | ← [`main`](#u-19cc85899c) |
| <a id="u-19cc85899c"></a>L111–133 | 函数 | `main` | 入口：参数是模型目录、临时目录和可选的干员 id。逐个用 `cut.picture` 取整幅精二画面，抠出人物、清理并贴边，存成与卡面同名的灰度图给 `make-stars.py` 直接使用；最后把全部结果拼成 `people.png` 供人工检查，绿点是要的，红点是不要的。 | → [`encode`](#u-27b5add09c) [`pick`](#u-2bb21edc13) [`smooth`](#u-7825fd6308) [`tidy`](#u-634ee4606f)<br>← [`if __name__ == '__main__': main()`](#u-686d2c21c5) |
| <a id="u-686d2c21c5"></a>L136–137 | 语句 | `if __name__ == '__main__': main()` | 直接运行脚本时执行 `main`。 | → [`main`](#u-19cc85899c) |

### `design/card3d-all/make-stars.py` <a id="f-65bb56b07f"></a>

> 离线脚本：把精一和精二成品卡面上的品质标换成官方星级的 1–6 颗星；再给每名 `core` 干员从精二卡面做出红色背景（人物从头到脚保持原色）和白色棱彩两种大隐藏，并更新两份 `card-assets.json`。卡面图留着文字栏，立绘和深度图一直到卡底。人物识别复用 `make-cutout.py`，认不准的由 `make-people.py` 先抠好。

- 类型 python · 334 行 · 18,572 字节 · blob `6cae31b16e` · 解析：python ast · 索引单元 40
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`design/card3d-all/make-cards.py`](#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](#f-c17ab7df34)、[`design/card3d-all/make-people.py`](#f-7deb328357)、[`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4)、[`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4)、[`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`data/card-assets.json`](08-data.md#f-38644af639)、[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6)、[`design/card3d-all/make-cards.py`](#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](#f-2c3ea336fb)、[`design/card3d-all/make-people.py`](#f-7deb328357)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)、[`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e)、[`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-46bf82bb96"></a>L1–14 | 语句 | `"""把成品卡面上的品质标换成干员官方星级的星星，并从 6 星干员的精二做出两种大隐藏。 一般不用单独跑，make-cards.py 会按顺` | 文件头说明：依赖、模型来源和运行命令，两步各做什么（按官方星级画星星和框；给 `core` 干员的精二做红色和棱彩两种大隐藏）、卡面图有文字栏而立绘和深度图一直到卡底、哪些会重做，以及跑完要用 `tools/make-thumbs.mjs` 重画小图、把 `ART_VERSION` 加 1。 |  |
| <a id="u-81cebf4135"></a>L15 | import | `import importlib` | （仅为副作用导入） |  |
| <a id="u-a2fb9b5f9d"></a>L16 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-91dd89f4d6"></a>L17 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-eea29950c5"></a>L18 | import | `from concurrent.futures import ThreadPoolExecutor` | （仅为副作用导入） |  |
| <a id="u-e47580e10d"></a>L19 | import | `from functools import cache` | （仅为副作用导入） |  |
| <a id="u-a79cb8a613"></a>L20 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-8babb56dbd"></a>L22 | import | `import cv2` | （仅为副作用导入） |  |
| <a id="u-990d59d059"></a>L23 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-aa377cd0d0"></a>L24 | import | `from PIL import Image, ImageDraw` | （仅为副作用导入） |  |
| <a id="u-2f94a3ece1"></a>L26 | 赋值 | `cut` | 导入同目录的 `make-cutout.py`（文件名带短横线，只能用 `importlib`），复用它的尺寸常量、读图和人物识别。 |  |
| <a id="u-26fc72983f"></a>L27 | 赋值 | `MEDIA, WIDE, TALL, PANEL` | 从 `make-cutout.py` 取素材目录、卡面宽高和文字栏渐隐的范围。 |  |
| <a id="u-37867e2aab"></a>L29 | 赋值 | `LABEL` | 品质标框内写字的区域，换星星时只动这一块。 |  |
| <a id="u-1280c566aa"></a>L30 | 赋值 | `FRAME` | 品质标外框的位置（左、上、右、下），`relabel`、`ultimate`、`prism` 描框时用。 |  |
| <a id="u-b4b4a44fb6"></a>L31 | 赋值 | `SERIAL` | 卡面左下角编号所在的行范围，剪数字和写新编号都用它。 |  |
| <a id="u-6f18d6c501"></a>L33 | 赋值 | `PAPER, DARK, LIGHT` | 棱彩版的白底亮度，以及画面上小字的深、浅两种颜色，和 `pass-model.js` 着色器里写的一致。 |  |
| <a id="u-41d13e7ed0"></a>L34 | 赋值 | `PRISM` | 棱彩版星星的颜色，从左到右是红、橙、黄、绿、蓝、紫，星星不到六颗就取前几个；边框的彩虹渐变也用这一组。 |  |
| <a id="u-77f4175831"></a>L36 | 赋值 | `INK` | 1–6 星各自的星星颜色，和前端 `pass-traits.js` 的 `STAR_COLOR` 一致；品质标的外框是同色压暗一点。 |  |
| <a id="u-cbd72ddbe6"></a>L37 | 赋值 | `RED` | 红色大隐藏的星星颜色，不分星级。 |  |
| <a id="u-5c091300de"></a>L40–43 | 函数 | `star` | 在画布上画一颗五角星。 | ← [`label`](#u-751a9b9a18) |
| <a id="u-751a9b9a18"></a>L46–56 | 函数 | `label` | 画出 `count` 颗星的一排，透明底、和 `LABEL` 一样大；先放大 8 倍再缩小，边缘才平滑，星数多时排得更密。不给 `colors` 就用这个星级的颜色，给了就每颗各用一个，大隐藏用。 | → [`star`](#u-5c091300de)<br>← [`relabel`](#u-635533d182) [`ultimate`](#u-5a183e23d6) [`prism`](#u-0b7ed27aea) |
| <a id="u-c56ad6b7d6"></a>L59–70 | 函数 | `strokes` | 找出一组卡品质标里旧字或旧星星的位置：同一组印的东西位置都一样，把所有卡面的这一块平均后和周围比，差得多的就是。不到 20 张平均不出来，改为抹掉中间整条。 | ← [`main`](#u-e9c3853628) |
| <a id="u-635533d182"></a>L73–80 | 函数 | `relabel` | 用周围的颜色抹掉旧字，再贴上 `count` 颗星、把外框描成这个星级的颜色；直接改传入的图，保存时才能沿用原来的 JPEG 压缩参数。 | → [`label`](#u-751a9b9a18)<br>← [`main`](#u-e9c3853628) |
| <a id="u-57cb615669"></a>L83–88 | 函数 | `crimson` | 把图按明暗换成黑、红、橙白的色调，保留少量原色。 | ← [`bleed`](#u-3b579257d1) |
| <a id="u-3b579257d1"></a>L91–96 | 函数 | `bleed` | 按人物遮罩把背景换成红色调，人物不变，只在轮廓上带一点红光。 | → [`crimson`](#u-57cb615669)<br>← [`ultimate`](#u-5a183e23d6) |
| <a id="u-21a35ef132"></a>L99–105 | 函数 | `recolor` | 把文字栏和边框里的金色换成红色，黑底往下带一点红。 | ← [`ultimate`](#u-5a183e23d6) |
| <a id="u-6094513e8b"></a>L108–121 | 函数 | `numerals` | 从现有卡面的编号里按空隙切出 0–9 的字形，给新卡面拼编号用。 | ← [`main`](#u-e9c3853628) |
| <a id="u-e6f8073e2c"></a>L124–126 | 函数 | `record` | 拼出一张 6 星卡在 `card-assets.json` 里的记录：由精二卡面的文件名换上新编号和阶段得到 `face`，另有 `art`、固定为 `print` 的 `artKind` 和 4 位 `previewSerial`。 | ← [`ultimate`](#u-5a183e23d6) [`prism`](#u-0b7ed27aea) [`main`](#u-e9c3853628) |
| <a id="u-8672b62c4a"></a>L129–137 | 函数 | `number` | 就地改卡面上的预览编号：先用旁边一列像素盖住旧号码，再把 `numerals` 剪下的数字按亮度取大贴上去。 | ← [`ultimate`](#u-5a183e23d6) [`prism`](#u-0b7ed27aea) |
| <a id="u-adae59487b"></a>L140–142 | 函数 | `figure` | 取一张卡面的人物蒙版（0–1），一直到卡底，边缘略微柔化。红色和棱彩两种大隐藏共用。 | ← [`ultimate`](#u-5a183e23d6) [`prism`](#u-0b7ed27aea) |
| <a id="u-322f4645cd"></a>L145–156 | 函数 | `drawing` | 取精二立绘并缩到卡面大小，返回带透明通道的浮点数组。立绘不是 1:2 时和卡面对不上（目前只有 `char_4037_demetr`），改用成品卡面里的画面：抹掉印在上面的小字和边框，再往文字栏方向渐隐。`ultimate` 和 `prism` 都用它。 | ← [`ultimate`](#u-5a183e23d6) [`prism`](#u-0b7ed27aea) |
| <a id="u-d6cb50476a"></a>L159–163 | 函数 | `relief` | 存一张大隐藏的深度图：取精二的深度图，绿色通道换成缩小的人物蒙版 `person`，无损保存成 `{name}_{stage}.webp`。着色器靠绿色通道让棱彩的彩光、猩红的红光避开人物。 | ← [`ultimate`](#u-5a183e23d6) [`prism`](#u-0b7ed27aea) |
| <a id="u-5a183e23d6"></a>L166–188 | 函数 | `ultimate` | 做一张红色的大隐藏：取精二卡面，抹掉旧品质标，用 `number` 换编号，背景和文字栏改红，人物保持原来的颜色，边框和品质标描红，画官方星级那么多颗红星；再把 `drawing` 取到的立绘同样处理，人物从头到脚都是原色、背景一直红到卡底；深度图由 `relief` 存，带人物蒙版。卡面留到最后存，中途停下时没做完的卡下次会重做。没有返回值，资源记录由 `record` 另外生成。 | → [`bleed`](#u-3b579257d1) [`drawing`](#u-322f4645cd) [`figure`](#u-adae59487b) [`label`](#u-751a9b9a18) [`number`](#u-8672b62c4a) [`recolor`](#u-21a35ef132) …+2 |
| <a id="u-104bbd283e"></a>L191–196 | 函数 | `spread` | 算出一道道彩带：白光经棱镜分成粉、橙、黄、青、蓝、紫，`turn` 每过 1 重复一道，`width` 是一道占多宽，返回每种颜色被吸掉多少，两端淡出。 | ← [`beams`](#u-c8f0f14ce6) |
| <a id="u-c8f0f14ce6"></a>L199–205 | 函数 | `beams` | 棱彩版印在卡面上的彩光：两组斜着交叉的 `spread` 光带加一层很淡的底色，返回乘到画面上的颜色，结果缓存。算法和 `pass-model.js` 的 `beams` 一致，网页里才能让它随角度移动。 | → [`spread`](#u-104bbd283e)<br>← [`prism`](#u-0b7ed27aea) |
| <a id="u-ea6c69e6be"></a>L208–214 | 函数 | `gleam` | 把相位换成 `PRISM` 六色循环的彩虹渐变图，给棱彩版的边框和品质标的框上色。 | ← [`prism`](#u-0b7ed27aea) |
| <a id="u-c28f3c719d"></a>L217–229 | 函数 | `lettering` | 从同一期的精一卡面取出顶上和左侧小字的浓淡：每张减去周围亮度后取中位数，画面不同的部分抵消，只留下位置相同的字，并限制在 `make-cutout.py` 的 `TYPE` 前三块区域内。 | ← [`prism`](#u-0b7ed27aea) |
| <a id="u-0b7ed27aea"></a>L232–275 | 函数 | `prism` | 做一张白色棱彩的大隐藏：`drawing` 取到的精二立绘，场景提亮后放在白底上，人物保持原样，卡面往下淡进白色的文字栏，立绘则一直画到卡底（网页里点开的卡没有文字栏）；再乘上 `beams` 的彩光，空白处最浓、场景上淡一些、人物身上没有。文字栏的字改成深色，画面上的小字用 `lettering` 重描，底下亮印深色、底下暗印白色；边框用 `gleam`，品质标白底、星星按官方星级用 `PRISM` 各一个颜色。存卡面和带透明的立绘（不含彩光）；深度图由 `relief` 存，带 `figure` 的人物蒙版。卡面留到最后存，中途停下时没做完的卡下次会重做。 | → [`beams`](#u-c8f0f14ce6) [`drawing`](#u-322f4645cd) [`figure`](#u-adae59487b) [`gleam`](#u-ea6c69e6be) [`label`](#u-751a9b9a18) [`lettering`](#u-c28f3c719d) …+3 |
| <a id="u-e9c3853628"></a>L278–330 | 函数 | `main` | 入口：精一和精二按是否 `core`、阶段、星级分组，找出每组旧字或旧星星的位置；选出 `core` 且有两个阶段的干员，加上以前做过大隐藏、现在已停发的（玩家手里还有），剪出数字，列出还没有卡面的大隐藏（先排红色 `_3`，再排棱彩 `_4`），只给这些卡识别人物，再用四个线程并行做。已有记录的卡沿用原编号，新卡接着往后编，中途停下可以再跑。然后给全部精一和精二的卡面重画官方星级，最后写回两份 `card-assets.json`。带 `--only-ultimate` 时只做大隐藏。 | → [`numerals`](#u-6094513e8b) [`record`](#u-e6f8073e2c) [`relabel`](#u-635533d182) [`strokes`](#u-c56ad6b7d6)<br>← [`if __name__ == '__main__': main()`](#u-ad30275a8e) |
| <a id="u-ad30275a8e"></a>L333–334 | 语句 | `if __name__ == '__main__': main()` | 直接运行脚本时执行 `main`。 | → [`main`](#u-e9c3853628) |

### `design/card3d-all/render-cards-fast.mjs` <a id="f-1567f6a653"></a>

> `render-cards.mjs` 的并发「快速」变体：同样用 Playwright 逐期打开 `render.html?issue=N` 并把 `.render-card` 截成 JPEG 写入 `cards/`，但由 `WORKERS`（默认 4）个 `worker()` 共享一个期号游标并行处理。它不清空旧图（同名覆盖）、不做干员名溢出检查、也不写 `manifest.csv`/`manifest.json`，只在结尾打印一行 JSON 汇总。适合配合 `START_ISSUE` 做中断后的续跑或只重出图片；手工用 `node` 运行，无其他代码引用。

- 类型 js · 73 行 · 2,896 字节 · blob `a424e4e970` · 解析：acorn (module) · 索引单元 32
- 被引用：[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e)、[`design/card3d-all/render.html`](#f-7783149c18)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-40ea037327"></a>L1 | `playwright` | `chromium` | 外部模块 |
| <a id="u-35dbb087fe"></a>L2 | `node:fs` | `fs` | 外部模块 |
| <a id="u-695bd95a34"></a>L3 | `node:path` | `path` | 外部模块 |
| <a id="u-cdb40274f4"></a>L4 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ec5ced67b4"></a>L6 | const | `root` | 脚本自身所在目录（`design/card3d-all`）的绝对路径，由 `import.meta.url` 推出。用于定位 `cards-resolved.json`、输出目录 `cards/`，以及直接拼出页面地址 `file://${root}/${RENDER_HTML}`（未用 `pathToFileURL`，按 POSIX 绝对路径的写法拼接）。 |  |
| <a id="u-f94e2232c3"></a>L7 | const | `outDir` | JPEG 输出目录 `root/cards`；截图文件写到这里，结尾统计该目录下 `.jpg` 的总数。 |  |
| <a id="u-18e1df09c6"></a>L8 | const | `cards` | 启动时同步读入并解析的 `cards-resolved.json` 卡面数组（当前 784 条 = 56 期 × 14 张，`serial` 为 1–784 连续）。本脚本只用其中的 `issue`、`serial`、`title`、`stage` 来分期和生成文件名；页面实际渲染的数据来自渲染页自己加载的 `cards-resolved.js`（`window.CARDS`），两者靠同一期内的下标一一对应。 |  |
| <a id="u-7930980a9c"></a>L9 | const | `START_ISSUE` | 起始期号，取环境变量 `START_ISSUE`，默认 `1`；只处理 `issue >= START_ISSUE` 的期。因为本脚本不清空 `cards/`，可用它在中断后从某一期续跑。 |  |
| <a id="u-d88e810716"></a>L10 | const | `WORKERS` | 并发 worker 数，取环境变量 `WORKERS`，默认 `4`；决定同时打开多少个页面（每个 worker 同一时刻处理一期）。 |  |
| <a id="u-0d977a348e"></a>L11 | const | `RENDER_HTML` | 渲染页文件名，取环境变量 `RENDER_HTML`，默认 `render.html`；被直接拼进 `file://${root}/${RENDER_HTML}?issue=N`，所以是相对脚本目录的路径。可换成 `render-print.html`（加载 `cards-resolved-print.js`）改用 print 素材数据；`render-local.html` 引用的 `cards-render-local.js` 目前不在仓库里，直接换用会因 `window.CARDS` 未定义而渲染不出卡、截图超时报错。 |  |
| <a id="u-e0c07f701d"></a>L13–15 | 函数 | `pad(value, length)` | 把 `value` 转成字符串并在左侧补 `0` 到 `length` 位（`padStart`）；用于文件名里的 4 位 `serial` 和 2 位 `issue`。 | ← [`fileName`](#u-e2d55a08f4) |
| <a id="u-e2d55a08f4"></a>L16–25 | 函数 | `fileName(card)` | 由卡对象生成输出文件名 `{serial 4 位}_issue-{issue 2 位}_{slug}_e{stage}.jpg`，例如 `0001_issue-01_amiya_e1.jpg`。`slug` 取 `card.title` 经 NFKD 分解去掉变音符、删除 `'`/`’`、把连续的非 `[a-zA-Z0-9]` 字符换成 `_`、去首尾 `_` 并转小写；西里尔字母名会得到空 slug（`0029_issue-03__e1.jpg`），`ł` 这类不可分解字符变成 `_`（`Młynar` → `m_ynar`），唯一性由 `serial` 保证。 | → [`pad`](#u-e0c07f701d)<br>← [`worker`](#u-4a605a96d6) |
| <a id="u-5b8f15cbad"></a>L27 | 语句 | `fs.mkdirSync(outDir)` | 递归创建输出目录 `cards/`（已存在则无操作）。与 `render-cards.mjs` 不同，这里不删除已有的 `.jpg`，旧图保留、同名文件在截图时被覆盖。 |  |
| <a id="u-fde5255cfa"></a>L28–30 | const | `issues` | 待渲染的期号列表：对 `cards` 的 `issue` 去重，过滤 `>= START_ISSUE`，按数值升序。它是各 `worker` 共享的任务队列（默认 1–56 共 56 项）。 |  |
| <a id="u-8ed0bf4f94"></a>L28 | 回调 | ↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-f64f6820ef"></a>L29 | 回调 | ↳ `[...new Set(cards.map((card) => card.issue))] .filter(fn) c…(issue)` | （内联小回调） |  |
| <a id="u-1c31496f55"></a>L30 | 回调 | ↳ `[...new Set(cards.map((card) => card.issue))] .filter((issu…(a, b)` | （内联小回调） |  |
| <a id="u-4bc347aaf3"></a>L31 | const | `browser` | Playwright 启动的无头 Chromium 实例，带 `--no-sandbox`、`--disable-dev-shm-usage` 参数（便于在容器 / root / 共享内存很小的环境运行）。所有 worker 共用，脚本最后 `browser.close()`。 |  |
| <a id="u-7b43c7e1c2"></a>L32–36 | const | `context` | 所有页面共用的浏览器上下文：视口 1200×900、`deviceScaleFactor: 2`（350×700 CSS 的 `.render-card` 截图得到 700×1400 像素）、`ignoreHTTPSErrors: true`（远程素材证书有问题也照常加载）。 |  |
| <a id="u-41ece9ec12"></a>L38 | let | `nextIssue` | 指向 `issues` 的共享游标，初值 0；每个 `worker` 用 `issues[nextIssue++]` 领取下一期。取值和自增之间没有 `await`，在单线程事件循环里不会重复领取。 |  |
| <a id="u-852aef44d8"></a>L39 | const | `failures` | 图片加载失败记录数组，元素为 `{ issue, url }`，由各页面的 `requestfailed` 回调写入。结尾只输出条数和前 10 条样本，不会让脚本失败，也不会阻止那张卡被截图。 |  |
| <a id="u-e71efe9bf0"></a>L40 | let | `written` | 本次运行已截图写出的卡面张数（所有 worker 共同累加），每完成一期在日志 `issue N done, total new …` 中打印，结尾作为汇总里的 `newWritten`。 |  |
| <a id="u-4a605a96d6"></a>L42–69 | 函数 | `async worker()` | 并发工作循环：只要 `nextIssue` 未越界就领取一期，新开页面访问 `file://${root}/${RENDER_HTML}?issue=N`（`waitUntil: "load"`，超时 60000 ms），`await window.__cardsReady`（`render.js` 在字体、图片就绪并完成自动缩字后 resolve 为卡数），数量与 `cards-resolved.json` 该期张数不一致时只打日志；再等 100 ms 后按下标对 `.render-card` 逐个 `screenshot`（`type: "jpeg"`、`quality: 90`、超时 60000 ms）写到 `cards/<fileName(card)>`，最后关闭页面。不检查名称溢出、不产出 manifest；任何一步抛错都会使顶层 `Promise.all` 拒绝、脚本异常退出。 | → [`fileName`](#u-e2d55a08f4)<br>← [`Promise.all(Array.from({ length: WORKERS }, () => w…)`](#u-1c0a70f309) |
| <a id="u-7ba1aefaa3"></a>L45 | 回调 | ↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3ca6da7258"></a>L47–49 | 回调 | ↳ `page.on('requestfailed') callback(request)` | ⚠️（代码已改，这段说明待核对）页面 `requestfailed` 事件回调：仅当失败请求的 `resourceType()` 为 `image` 时把 `{ issue, url: request.url() }` 追加到 `failures`，其他资源类型的失败被忽略。 |  |
| <a id="u-1ef720afea"></a>L50 | 回调 | ↳ `page.on('pageerror') callback(error)` | （内联小回调） |  |
| <a id="u-e9bab188d4"></a>L52 | 回调 | ↳ `page.evaluate(fn) callback()` | （内联小回调） |  |
| <a id="u-1c0a70f309"></a>L71 | 语句 | `Promise.all(Array.from({ length: WORKERS }, () => w…)` | 顶层 `await`：同时启动 `WORKERS` 个 `worker()` 并等待它们全部把 `issues` 消费完；实际并发度即同时打开的页面数。 | → [`worker`](#u-4a605a96d6) |
| <a id="u-17632f0bb7"></a>L71 | 回调 | ↳ `Array.from({ length: WORKERS }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7317da6d84"></a>L72 | 语句 | `console.log(JSON.stringify({ newWritten: written, t…)` | 向标准输出打印一行 JSON 汇总：`newWritten`（本次写出张数）、`total`（`cards/` 目录下 `.jpg` 总数，含之前运行留下的）、`failures`（图片请求失败数）、`failuresSample`（前 10 条 `{ issue, url }`）。 |  |
| <a id="u-4e0e538ba5"></a>L72 | 回调 | ↳ `fs.readdirSync(outDir).filter(fn) callback(name)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8116a45fb0"></a>L73 | 语句 | `browser.close()` | 关闭 Chromium 浏览器及其上下文，使脚本进程可以正常结束。 |  |

### `design/card3d-all/render-cards-print.mjs` <a id="f-6456f9a6ca"></a>

> v6.1 印刷版（1:2 print 素材、人物居中修复）卡面的并发导出脚本：读取 `cards-resolved-print.json`，按期打开 `render-print.html?issue=N`，把每期 14 张 `.render-card` 逐张截成 700×1400 JPEG 写入 `cards-print/`，文件名规则与 `render-cards.mjs` 相同（如 `0001_issue-01_amiya_e1.jpg`）。不做跳过判断，每次都覆盖重渲 `START_ISSUE` 及之后的所有期，也不生成 manifest。无导出，手动 `node` 运行（需本机有 Playwright 并能访问 `ark.rainfall.asia` 素材），`README.md` 把它列为 print 卡面的批量导出脚本。

- 类型 js · 46 行 · 2,665 字节 · blob `179e77c295` · 解析：acorn (module) · 带 BOM · 仓库内换行：mixed · 索引单元 31
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b)、[`design/card3d-all/render-print.html`](#f-b1acc66935)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a10ddd45e8"></a>L1 | `playwright` | `chromium` | 外部模块 |
| <a id="u-26e2f78021"></a>L2 | `node:fs` | `fs` | 外部模块 |
| <a id="u-87fcf61f4c"></a>L3 | `node:path` | `path` | 外部模块 |
| <a id="u-62f669980b"></a>L4 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a69489856a"></a>L6 | const | `root` | 脚本所在目录 `design/card3d-all` 的绝对路径（由 `import.meta.url` 推出）。作为读取 `cards-resolved-print.json`、定位输出目录 `cards-print/` 以及拼接 `file://` 渲染页地址的基准，因此脚本可在任意 cwd 下运行。 |  |
| <a id="u-4381d0cc3c"></a>L7 | const | `outDir` | 印刷版卡面 JPEG 的输出目录 `design/card3d-all/cards-print`。脚本启动时用 `fs.mkdirSync` 创建它，`worker` 往里写截图，结尾的汇总日志统计其中 `.jpg` 文件数；`crop-print-sheets.py` 的裁切结果也落在同一目录。 |  |
| <a id="u-f5154c820d"></a>L8 | const | `cards` | 启动时同步读入并解析 `cards-resolved-print.json` 得到的卡片数组（784 条 = 56 期 × 每期 14 张，`art` 指向 1:2 印刷图，`artKind` 为 `print`/`print-e2-fallback`/`full`）。本脚本只用其中的 `issue`、`serial`、`title`、`stage` 做分期和文件命名；页面上实际渲染的数据来自 `render-print.html` 加载的 `cards-resolved-print.js`（`window.CARDS`），两者需保持同序。 |  |
| <a id="u-a58539bd03"></a>L9 | const | `START_ISSUE` | 起始期号，取自环境变量 `START_ISSUE`，缺省为 `1`。期号小于它的期在 `issues` 里被过滤掉，用于中途失败后从某一期接着渲染。 |  |
| <a id="u-2767871757"></a>L10 | const | `WORKERS` | 并发 worker 数，取自环境变量 `WORKERS`，缺省为 `8`。决定脚本末尾的 `Promise.all` 同时跑多少个 `worker()` 循环，即同一个浏览器上下文里同时打开的页面数。 |  |
| <a id="u-d058ede462"></a>L11 | const | `RENDER_HTML` | 渲染页文件名，取自环境变量 `RENDER_HTML`，缺省为 `render-print.html`（加载 `cards-resolved-print.js` + `render.js`）。`worker` 用它拼出 `file://${root}/${RENDER_HTML}?issue=N`，可改成其它同目录页面做对比渲染。 |  |
| <a id="u-a00f103f5d"></a>L13 | 函数 | `pad(value, length)` | 把 `value` 转成字符串并用 `0` 左补齐到 `length` 位（`String(value).padStart(length, "0")`）。仅供 `fileName` 生成 4 位序号和 2 位期号。 | ← [`fileName`](#u-e283f4ad49) |
| <a id="u-e283f4ad49"></a>L14–17 | 函数 | `fileName(card)` | 由卡片生成输出文件名 `{4位serial}_issue-{2位issue}_{slug}_e{stage}.jpg`，例如 `0001_issue-01_amiya_e1.jpg`。`slug` 取 `card.title`：NFKD 归一化后去掉组合变音符（U+0300–U+036F）和撇号（`'`/`’`），其余不属于 `a-zA-Z0-9` 的连续字符换成 `_`，去首尾 `_` 并转小写；所以非 ASCII 字母也会被吃掉，14 个西里尔文名（如 `Роса`，共 28 张）的 `slug` 为空，文件名形如 `0029_issue-03__e1.jpg`，`Młynar` 变成 `m_ynar`，唯一性靠 `serial` 保证。规则与 `render-cards.mjs` 及 `manifest.json` 的 `filename` 一致（784 条逐条吻合），而 `crop-print-sheets.py` 并不调用它，是直接取 `manifest.json` 的 `filename` 写入同一目录，规则一致只是让两条路径落到同名文件。 | → [`pad`](#u-a00f103f5d)<br>← [`worker`](#u-9b44f012f0) |
| <a id="u-e0fc6c0694"></a>L18 | 语句 | `fs.mkdirSync(outDir)` | 以 `{ recursive: true }` 创建输出目录 `cards-print/`，已存在时不报错。不会清理目录里已有的 JPEG（同名文件在截图时被覆盖）。 |  |
| <a id="u-997d44c55c"></a>L19 | const | `issues` | 待渲染的期号列表：对 `cards` 的 `issue` 去重，过滤掉小于 `START_ISSUE` 的期，再按数值升序排列（默认即 1–56）。`worker` 通过共享下标 `next` 逐个领取。 |  |
| <a id="u-4e0ae97b9d"></a>L19 | 回调 | ↳ `cards.map(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-90e86feeb4"></a>L19 | 回调 | ↳ `[...new Set(cards.map((card) => card.issue))].filter(fn) ca…(issue)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-89180a6363"></a>L19 | 回调 | ↳ `[...new Set(cards.map((card) => card.issue))].filter((issue…(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-991961ebac"></a>L20 | const | `browser` | 用 Playwright 启动的无头 Chromium 实例，带 `--no-sandbox` 与 `--disable-dev-shm-usage`（适配容器/低共享内存环境）。全脚本共用一个，脚本最后一句 `browser.close()` 关闭它。 |  |
| <a id="u-141e8adb7e"></a>L21 | const | `context` | 所有 worker 共用的浏览器上下文：视口 1200×900、`deviceScaleFactor: 2`（350×700 CSS 的卡面截出来是 700×1400 像素）、`ignoreHTTPSErrors: true`（远程素材站证书异常时仍能加载图片）。每一期在它上面 `newPage()`。 |  |
| <a id="u-b76ca13196"></a>L22 | let | `next` | worker 之间共享的任务游标，指向 `issues` 中下一个待领取的下标。各 worker 以 `issues[next++]` 同步取号，JS 单线程保证不会重复领取同一期。 |  |
| <a id="u-ad66e0ade5"></a>L22 | let | `written` | 本次运行已写出的截图张数计数器，每截一张加 1。用于每期完成时的进度日志和结尾汇总 JSON 的 `newWritten`。 |  |
| <a id="u-cfdfaaa146"></a>L23 | const | `failures` | ⚠️（代码已改，这段说明待核对）图片请求失败记录数组，元素为 `{ issue, url }`，由每个页面的 `requestfailed` 监听在 `resourceType()` 为 `image` 时追加。失败不会中断截图（对应卡面会缺图照样导出），只在结尾汇总里输出总数和前 5 条样本。 |  |
| <a id="u-9b44f012f0"></a>L24–43 | 函数 | `async worker()` | 单个并发工人：循环领取一期，新开页面并挂上 `requestfailed` 监听，`goto` `file://${root}/${RENDER_HTML}?issue=N`（`waitUntil: "load"`，超时 60 秒，地址为字符串直接拼接），等待页面的 `window.__cardsReady`（`render.js` 在字体和图片就绪并完成名字缩字后 resolve 为卡片数），数量与该期卡片数不符时只打印 `issue N: count x/y` 并继续。再等 80ms 后按顺序对第 `i` 个 `.render-card` 做元素截图（JPEG、质量 90、超时 60 秒）写入 `cards-print/`，累加 `written`、打印进度并关闭页面。没有 try/catch，任何一步抛错都会让整个脚本以未处理拒绝退出。 | → [`fileName`](#u-e283f4ad49)<br>← [`Promise.all(Array.from({ length: WORKERS }, () => w…)`](#u-d07c8019d2) |
| <a id="u-a4a0fd504d"></a>L27 | 回调 | ↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-5c6a5189ac"></a>L29 | 回调 | ↳ `page.on('requestfailed') callback(request)` | （内联小回调） |  |
| <a id="u-753d80e84b"></a>L31 | 回调 | ↳ `page.evaluate(fn) callback()` | （内联小回调） |  |
| <a id="u-d07c8019d2"></a>L44 | 语句 | `Promise.all(Array.from({ length: WORKERS }, () => w…)` | 同时启动 `WORKERS` 个 `worker()` 并用顶层 `await Promise.all` 等它们把 `issues` 全部消费完。任一 worker 抛错即整体拒绝，后面的汇总日志和 `browser.close()` 不会执行。 | → [`worker`](#u-9b44f012f0) |
| <a id="u-3abebc5a20"></a>L44 | 回调 | ↳ `Array.from({ length: WORKERS }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a3969da331"></a>L45 | 语句 | `console.log(JSON.stringify({ newWritten: written, t…)` | 向 stdout 打印一行汇总 JSON：`newWritten`（本次截图数）、`total`（`cards-print/` 下 `.jpg` 文件总数）、`failures`（图片请求失败数）、`failuresSample`（前 5 条 `{ issue, url }`）。全量成功时 `total` 应为 784。 |  |
| <a id="u-c803a29972"></a>L45 | 回调 | ↳ `fs.readdirSync(outDir).filter(fn) callback(name)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fb492e6e76"></a>L46 | 语句 | `browser.close()` | 所有期渲染完后关闭 Chromium，释放进程让脚本正常退出。 |  |

### `design/card3d-all/render-cards-skip.mjs` <a id="f-8ab3360f2f"></a>

> v6 卡面批量导出的「断点续跑」版：读取 `cards-resolved.json`（784 张，full/portrait 素材），按 `fileName` 逐张检查 `cards/` 下对应 JPEG 是否存在且大于 1000 字节，只对有缺口的期用 Playwright 无头 Chromium 打开 `render.html?issue=N`，并且只补截缺失的那几张 `.render-card`（700×1400、JPEG 质量 90），同期已有的文件不重截。与全量脚本 `render-cards.mjs` 不同，它不清空输出目录、不重写 `manifest.csv`/`manifest.json`，并用 `WORKERS` 个并发页面加速。无导出，属手动 `node` 运行的一次性设计脚本（环境变量 `START_ISSUE`、`WORKERS`、`RENDER_HTML`），仓库内没有其它代码或文档引用它，`package.json` 也未声明 `playwright` 依赖。

- 类型 js · 49 行 · 2,870 字节 · blob `fbfb2d5777` · 解析：acorn (module) · 带 BOM · 仓库内换行：mixed · 索引单元 34
- 被引用：[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e)、[`design/card3d-all/render.html`](#f-7783149c18)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-98e1bd3098"></a>L1 | `playwright` | `chromium` | 外部模块 |
| <a id="u-334656bfe4"></a>L2 | `node:fs` | `fs` | 外部模块 |
| <a id="u-02acd46c46"></a>L3 | `node:path` | `path` | 外部模块 |
| <a id="u-95e67820a2"></a>L4 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-63357d9502"></a>L6 | const | `root` | 脚本所在目录 `design/card3d-all` 的绝对路径（由 `import.meta.url` 推出）。用于定位 `cards-resolved.json`、输出目录 `cards/` 和拼接 `file://` 渲染页地址。 |  |
| <a id="u-2b0b2a08b4"></a>L7 | const | `outDir` | 卡面 JPEG 的输出目录 `design/card3d-all/cards`，同时也是「已渲染」判定的检查目录。本脚本不显式创建也不清空它（全量脚本 `render-cards.mjs` 会先删光其中的 `.jpg`），目录不存在时靠 Playwright 截图自动建目录。 |  |
| <a id="u-0aa2bef9f0"></a>L8 | const | `cards` | 启动时同步读入 `cards-resolved.json` 得到的卡片数组（784 条 = 56 期 × 14 张；`art` 为 full 立绘或精一 portrait，`artKind` 为 `full`/`portrait`）。脚本用 `issue` 分期、用 `serial`/`title`/`stage` 生成文件名并在期内定位卡片下标；页面实际渲染的数据来自 `render.html` 加载的 `cards-resolved.js`。 |  |
| <a id="u-a991e639fb"></a>L9 | const | `START_ISSUE` | 起始期号，取自环境变量 `START_ISSUE`，缺省 `1`。小于它的期既不检查缺失也不渲染。 |  |
| <a id="u-74364b3a6b"></a>L10 | const | `WORKERS` | 并发 worker 数，取自环境变量 `WORKERS`，缺省 `8`，决定同时打开多少个渲染页面消费 `jobs`。 |  |
| <a id="u-f072107294"></a>L11 | const | `RENDER_HTML` | 渲染页文件名，取自环境变量 `RENDER_HTML`，缺省 `render.html`（加载 `cards-resolved.js` + `render.js`），`worker` 用它拼出 `file://${root}/${RENDER_HTML}?issue=N`。可改成同目录其它页面如 `render-print.html`，但缺失判定和输出位置仍按 `cards-resolved.json` 与 `cards/` 进行。`render-local.html` 引用的 `cards-render-local.js` 在仓库里不存在，按现状指向它会因 `window.CARDS` 未定义而渲染不出卡片。 |  |
| <a id="u-700cd0ef06"></a>L13 | 函数 | `pad(value, length)` | 把 `value` 转成字符串并用 `0` 左补齐到 `length` 位。仅供 `fileName` 生成 4 位 `serial` 和 2 位 `issue`。 | ← [`fileName`](#u-e94bf3c739) |
| <a id="u-e94bf3c739"></a>L14–17 | 函数 | `fileName(card)` | 由卡片生成输出文件名 `{4位serial}_issue-{2位issue}_{slug}_e{stage}.jpg`（如 `0036_issue-03_eyjafjalla_e2.jpg`）。`slug` 取 `card.title`：NFKD 归一化、去组合变音符和撇号、其余不属于 `a-zA-Z0-9` 的连续字符换成 `_`、去首尾 `_`、转小写；非 ASCII 字母同样被替换，14 个西里尔文名（如 `Роса`，共 28 张）的 `slug` 为空，得到 `0029_issue-03__e1.jpg` 这类文件名。既用于检查文件是否已存在，也用于截图落盘，必须与 `render-cards.mjs` 的同名函数保持一致才能正确跳过。 | → [`pad`](#u-700cd0ef06)<br>← [`for (… of issues)`](#u-825a091a90) [`worker`](#u-d195b5afcb) |
| <a id="u-8556098cf0"></a>L18 | const | `issues` | 候选期号列表：`cards` 的 `issue` 去重后过滤掉小于 `START_ISSUE` 的期并升序排列。只用于紧接着的缺失扫描循环，真正渲染的是其中进入 `jobs` 的期。 |  |
| <a id="u-32fec7b0e1"></a>L18 | 回调 | ↳ `cards.map(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d6ccfcfffe"></a>L18 | 回调 | ↳ `[...new Set(cards.map((card) => card.issue))].filter(fn) ca…(issue)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8920e3d067"></a>L18 | 回调 | ↳ `[...new Set(cards.map((card) => card.issue))].filter((issue…(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-34c80c0492"></a>L19 | const | `jobs` | 待补渲染任务队列，元素为 `{ issue, issueCards, missing }`：期号、该期全部卡片（用于换算页面中的节点下标）、该期缺失的卡片。只有存在缺失的期才入队；`worker` 用共享游标 `next` 消费，结尾日志的 `missingJobs` 即其长度。 |  |
| <a id="u-825a091a90"></a>L20–24 | 语句 | `for (… of issues)` | 缺失扫描：逐期取出该期卡片，对每张卡检查 `cards/<fileName>` 是否存在且文件大小大于 1000 字节，不满足的视为缺失（不存在或是损坏/空文件）。某期有缺失时把 `{ issue, issueCards, missing }` 推入 `jobs`；全部齐全的期完全跳过，不会打开页面。 | → [`fileName`](#u-e94bf3c739) |
| <a id="u-9bb8df35cf"></a>L21 | 回调 | ↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-04e609eccf"></a>L22 | 回调 | ↳ `issueCards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-20822f5639"></a>L25 | const | `browser` | 用 Playwright 启动的无头 Chromium（`--no-sandbox`、`--disable-dev-shm-usage`）。即使 `jobs` 为空也会启动，脚本最后一句 `browser.close()` 关闭它。 |  |
| <a id="u-e708b9ce5a"></a>L26 | const | `context` | 所有 worker 共用的浏览器上下文：视口 1200×900、`deviceScaleFactor: 2`（卡面元素 350×700 CSS 像素，截图为 700×1400）、`ignoreHTTPSErrors: true`。参数与 `render-cards.mjs` 相同，保证补渲的图与已有图尺寸一致。 |  |
| <a id="u-ee958e1110"></a>L27 | let | `next` | worker 之间共享的任务游标，指向 `jobs` 中下一个待领取的下标；各 worker 以 `jobs[next++]` 同步取任务，不会重复处理同一期。 |  |
| <a id="u-1879037f91"></a>L27 | let | `written` | 本次运行新补写的截图张数，每截一张加 1。用于每期完成日志 `total new N` 和结尾汇总的 `newWritten`。 |  |
| <a id="u-93dae7f9f5"></a>L28 | const | `failures` | ⚠️（代码已改，这段说明待核对）图片请求失败记录 `{ issue, url }` 的数组，由页面 `requestfailed` 监听在资源类型为 `image` 时追加。不影响截图继续（缺图的卡面仍会被写出并从此被判为「已有」），仅在结尾输出总数和前 5 条样本供人工排查。 |  |
| <a id="u-d195b5afcb"></a>L29–46 | 函数 | `async worker()` | 单个并发工人：循环从 `jobs` 领取一期，新开页面并监听图片 `requestfailed`，`goto` `file://${root}/${RENDER_HTML}?issue=N`（`load`，超时 60 秒），等待 `window.__cardsReady` 后再等 80ms。然后只对 `missing` 里的卡片，用 `serial` 在 `issueCards` 中找到下标，对第 `index` 个 `.render-card` 做元素截图（JPEG 质量 90，超时 60 秒）写入 `cards/`，累加 `written`，打印 `issue N missing M done; total new X` 后关闭页面。不校验 `__cardsReady` 返回的张数，也没有 try/catch，出错即整个脚本中止。 | → [`fileName`](#u-e94bf3c739)<br>← [`Promise.all(Array.from({ length: WORKERS }, () => w…)`](#u-41b27b07b6) |
| <a id="u-397eff5b84"></a>L33 | 回调 | ↳ `page.on('requestfailed') callback(request)` | （内联小回调） |  |
| <a id="u-d68cfa49ea"></a>L35 | 回调 | ↳ `page.evaluate(fn) callback()` | （内联小回调） |  |
| <a id="u-0dbc7d6c77"></a>L39 | 回调 | ↳ `issueCards.findIndex(fn) callback(item)` | （内联小回调） |  |
| <a id="u-41b27b07b6"></a>L47 | 语句 | `Promise.all(Array.from({ length: WORKERS }, () => w…)` | 同时启动 `WORKERS` 个 `worker()` 并顶层 `await Promise.all` 等队列 `jobs` 被消费完。`jobs` 为空时各 worker 立即返回；任一 worker 抛错则整体拒绝，后续汇总与 `browser.close()` 不执行。 | → [`worker`](#u-d195b5afcb) |
| <a id="u-98eb9def76"></a>L47 | 回调 | ↳ `Array.from({ length: WORKERS }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7e5467531a"></a>L48 | 语句 | `console.log(JSON.stringify({ missingJobs: jobs.leng…)` | 向 stdout 打印一行汇总 JSON：`missingJobs`（有缺口的期数）、`newWritten`（本次补写张数）、`total`（`cards/` 下 `.jpg` 总数，齐全时应为 784）、`failures`（图片请求失败数）、`failuresSample`（前 5 条）。若执行到这里 `cards/` 仍不存在（没有任何任务且目录从未建过，例如 `START_ISSUE` 大于最大期号），`fs.readdirSync` 会抛 `ENOENT`。 |  |
| <a id="u-f3514a05da"></a>L48 | 回调 | ↳ `fs.readdirSync(outDir).filter(fn) callback(name)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c40e052d04"></a>L49 | 语句 | `browser.close()` | 补渲结束后关闭 Chromium，让脚本进程正常退出。 |  |

### `design/card3d-all/render-cards.mjs` <a id="f-7ce67e8e54"></a>

> 「标准」全量卡面导出脚本（README 里的 `node render-cards.mjs`）：用 Playwright 无头 Chromium 按期顺序串行打开 `file://…/render.html?issue=N`，把页面里每个 `.render-card`（350×700 CSS，2x）截成 700×1400 的 JPEG 写入 `design/card3d-all/cards/`，并生成 `manifest.csv`、`manifest.json` 映射表。启动时会先清空 `cards/*.jpg`；卡的顺序、文件名和清单字段取自 `cards-resolved.json`，可用环境变量 `START_ISSUE`、`RENDER_HTML` 调整起始期和渲染页。属于离线设计工具，需要本机装有 `playwright`，不被服务端或前端引用；其产出的 `manifest.json` 被 `crop-print-sheets.py` 读取。

- 类型 js · 93 行 · 3,990 字节 · blob `6cad8e5fc8` · 解析：acorn (module) · 索引单元 37
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e)、[`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f)、[`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f)、[`design/card3d-all/render.html`](#f-7783149c18)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-0adca16e17"></a>L1 | `playwright` | `chromium` | 外部模块 |
| <a id="u-c38b58ec1f"></a>L2 | `node:fs` | `fs` | 外部模块 |
| <a id="u-c386da2298"></a>L3 | `node:path` | `path` | 外部模块 |
| <a id="u-f25ce2aba8"></a>L4 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b1c74a31e3"></a>L6 | const | `root` | 脚本自身所在目录（`design/card3d-all`）的绝对路径，由 `import.meta.url` 推出。用于定位 `cards-resolved.json`、输出目录 `cards/`、`manifest.csv`/`manifest.json`，以及直接拼出页面地址 `file://${root}/${RENDER_HTML}`（未用 `pathToFileURL`，按 POSIX 绝对路径的写法拼接）。 |  |
| <a id="u-5f40db3a68"></a>L7 | const | `outDir` | JPEG 输出目录 `root/cards`；启动时会清空其中的 `.jpg`，随后截图写到这里，结尾统计其中 `.jpg` 数量。 |  |
| <a id="u-1d4a3b8eba"></a>L8 | const | `cards` | 启动时同步读入并解析的 `cards-resolved.json` 卡面数组（当前 784 条 = 56 期 × 14 张）。它决定分期、文件名以及 manifest 各字段（`key`、`id`、`title`、`stage`、`rarity`、`art`、`artKind`）；页面实际渲染的是渲染页加载的 `cards-resolved.js`（`window.CARDS`），两者按同一期内的下标对应，所以数据文件与页面数据的顺序必须一致。 |  |
| <a id="u-722bb3f62b"></a>L9 | const | `START_ISSUE` | 起始期号，取环境变量 `START_ISSUE`，默认 `1`；只渲染 `issue >= START_ISSUE` 的期。注意启动时仍会无条件删除 `cards/` 里全部 `.jpg`，且 manifest 只包含本次渲染的期，所以大于 1 的取值会得到不完整的输出。 |  |
| <a id="u-1447090ec8"></a>L10 | const | `RENDER_HTML` | 渲染页文件名，取环境变量 `RENDER_HTML`，默认 `render.html`；必须是脚本同目录下的页面，可换成 `render-print.html` 等以改用其他素材数据。 |  |
| <a id="u-7dbebd208e"></a>L12–14 | 函数 | `pad(value, length)` | 把 `value` 转成字符串并在左侧补 `0` 到 `length` 位（`padStart`）；用于文件名和 manifest 里的 4 位 `serial`、2 位 `issue`。 | ← [`fileName`](#u-9432d63cea) [`for (… of issues)`](#u-5631b24f55) |
| <a id="u-9432d63cea"></a>L15–24 | 函数 | `fileName(card)` | 由卡对象生成输出文件名 `{serial 4 位}_issue-{issue 2 位}_{slug}_e{stage}.jpg`，同时写进 manifest 的 `filename` 字段。`slug` 取 `card.title` 经 NFKD 分解去变音符、删除 `'`/`’`、把连续的非 `[a-zA-Z0-9]` 字符换成 `_`、去首尾 `_` 并转小写；西里尔字母名得到空 slug（如 `0029_issue-03__e1.jpg`），`Młynar` 变成 `m_ynar`，唯一性由 `serial` 保证。 | → [`pad`](#u-7dbebd208e)<br>← [`for (… of issues)`](#u-5631b24f55) |
| <a id="u-4403b5fdc5"></a>L26 | 语句 | `fs.mkdirSync(outDir)` | 递归创建输出目录 `cards/`（已存在则无操作），保证后面的 `readdirSync` 和截图写入不会因目录缺失报错。 |  |
| <a id="u-05a77b4987"></a>L27–29 | 语句 | `for (… of fs.readdirSync(outDir))` | 全量导出前的清理：遍历 `cards/`，用 `fs.rmSync` 删除所有以 `.jpg` 结尾的文件，避免残留旧卡面。此清理不受 `START_ISSUE` 影响，是它与 `render-cards-fast.mjs`（不清理）的主要区别之一。 |  |
| <a id="u-6ea0ce0ebe"></a>L31–33 | const | `issues` | 待渲染的期号列表：对 `cards` 的 `issue` 去重，过滤 `>= START_ISSUE`，按数值升序（默认 1–56）；主循环按此顺序串行处理。 |  |
| <a id="u-5c59afc7d6"></a>L31 | 回调 | ↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-f00c6fe4a7"></a>L32 | 回调 | ↳ `[...new Set(cards.map((card) => card.issue))] .filter(fn) c…(issue)` | （内联小回调） |  |
| <a id="u-a4e75529fc"></a>L33 | 回调 | ↳ `[...new Set(cards.map((card) => card.issue))] .filter((issu…(a, b)` | （内联小回调） |  |
| <a id="u-b33d92b525"></a>L34 | const | `browser` | Playwright 启动的无头 Chromium 实例，带 `--no-sandbox`、`--disable-dev-shm-usage` 参数（便于在容器 / 共享内存很小的环境运行），脚本最后 `browser.close()`。 |  |
| <a id="u-7b976592c6"></a>L35–39 | const | `context` | 浏览器上下文：视口 1200×900、`deviceScaleFactor: 2`（350×700 CSS 的 `.render-card` 截图得到 README 所说的 700×1400 JPEG）、`ignoreHTTPSErrors: true`。每一期在其中新开一个页面，用完即关。 |  |
| <a id="u-6974fed0c9"></a>L41 | let | `written` | 已写出的卡面张数计数；每满 50 张打印一次 `written N / cards.length`（分母是全部卡数，不随 `START_ISSUE` 缩小），结尾作为汇总里的 `written`。 |  |
| <a id="u-434fd181e7"></a>L42 | const | `failures` | 图片加载失败记录数组，元素为 `{ issue, url }`，由每期页面的 `requestfailed` 回调写入。结尾只输出条数和前 10 条样本，不影响退出码，也不阻止对应卡面被截图（会是缺主图的卡）。 |  |
| <a id="u-ef112b437e"></a>L43 | const | `manifest` | 导出清单行的累积数组，每截一张卡追加一行：`serial`（4 位字符串）、`issue`（2 位字符串）、`key`、`id`、`title`、`display_title`（`title` 大写，即卡面上显示的名字）、`stage`、`rarity`、`rarity_label`（`普通`/`稀有`/`史诗`/`传说`）、`filename`、`art`（素材 URL）、`art_kind`（取自 `card.artKind`）。最终写成 `manifest.csv` 和 `manifest.json`。 |  |
| <a id="u-5631b24f55"></a>L45–86 | 语句 | `for (… of issues)` | 主循环，按期串行：新开页面访问 `file://${root}/${RENDER_HTML}?issue=N`（`waitUntil: "load"`，超时 60000 ms），挂上 `requestfailed`/`pageerror` 监听，`await window.__cardsReady`（`render.js` 在字体、图片就绪并缩字后 resolve 为卡数；与该期张数不符只打日志），再等 120 ms。随后按下标遍历该期的卡：先在页面内读 `[data-name]` 的 `clientWidth`/`scrollWidth`/`fontSize`，若 `scrollWidth > width + 0.5` 打印 `name overflow <文件名>` 警告；再把对应 `.render-card` 截成 JPEG（`quality: 90`，超时 60000 ms）写入 `cards/`，向 `manifest` 追加一行并累加 `written`；该期结束后关闭页面。 | → [`fileName`](#u-9432d63cea) [`pad`](#u-7dbebd208e) |
| <a id="u-f5a746d6ae"></a>L47 | 回调 | ↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-841dc52aa4"></a>L48–50 | 回调 | ↳ `page.on('requestfailed') callback(request)` | ⚠️（代码已改，这段说明待核对）页面 `requestfailed` 事件回调：仅当失败请求的 `resourceType()` 为 `image` 时把 `{ issue, url: request.url() }` 追加到 `failures`，其他资源类型的失败被忽略。 |  |
| <a id="u-c8703d0d49"></a>L51 | 回调 | ↳ `page.on('pageerror') callback(error)` | （内联小回调） |  |
| <a id="u-bcce40e4fd"></a>L53 | 回调 | ↳ `page.evaluate(fn) callback()` | （内联小回调） |  |
| <a id="u-a493cab3c1"></a>L60 | 回调 | ↳ `nodes.nth(index).locator("[data-name]").evaluate(fn) callba…(el)` | （内联小回调） |  |
| <a id="u-8fa23fb93b"></a>L88 | const | `header` | `manifest.csv` 的列名及列顺序（12 列）：`serial`、`issue`、`key`、`id`、`title`、`display_title`、`stage`、`rarity`、`rarity_label`、`filename`、`art`、`art_kind`；生成 CSV 时按它从每行 manifest 对象取值。 |  |
| <a id="u-25127918e0"></a>L89 | const | `csv` | 拼出的 CSV 文本：首行是不带引号的表头，其后每个字段都用双引号包裹、内部的 `"` 转义为 `""`，`null`/`undefined` 输出空串；行之间用 `\n` 连接，末尾补一个换行。 |  |
| <a id="u-ac2f84096e"></a>L89 | 回调 | ↳ `manifest.map(fn) callback(row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b62230002d"></a>L89 | 回调 | 　↳ `header.map(fn) callback(key)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b5dffe0b24"></a>L90 | 语句 | `fs.writeFileSync(path.join(root, "manifest.csv"))` | 把 CSV 写到 `design/card3d-all/manifest.csv`，文件头加 UTF-8 BOM（`\uFEFF`），让 Excel 能正确识别中文的 `rarity_label` 等列；每次运行整文件覆盖。 |  |
| <a id="u-9344966a87"></a>L91 | 语句 | `fs.writeFileSync(path.join(root, "manifest.json"))` | 把 `manifest` 数组以 2 空格缩进的 JSON 写到 `design/card3d-all/manifest.json`（整文件覆盖）；该文件随预览 ZIP 分发，并被 `crop-print-sheets.py` 读取。 |  |
| <a id="u-b7e00b91e6"></a>L92 | 语句 | `console.log(JSON.stringify({ written, images: fs.re…)` | 向标准输出打印一行 JSON 汇总：`written`（本次截图张数）、`images`（`cards/` 下 `.jpg` 实际数量，可用来核对是否有同名覆盖）、`failures`（图片请求失败数）、`failuresSample`（前 10 条 `{ issue, url }`）。 |  |
| <a id="u-02885ce688"></a>L92 | 回调 | ↳ `fs.readdirSync(outDir).filter(fn) callback(name)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a60274b837"></a>L93 | 语句 | `browser.close()` | 关闭 Chromium 浏览器及其上下文，使脚本进程可以正常结束。 |  |

### `design/card3d-all/render-local.html` <a id="f-c2a2bda315"></a>

> 「本地缓存渲染」变体导出页，结构与 `render.html` 相同，唯一区别是数据脚本换成 `./cards-render-local.js`。该数据文件在仓库中不存在，直接打开时 `window.CARDS` 未定义，`render.js` 会在过滤卡列表时抛 `TypeError`；需通过导出脚本的 `RENDER_HTML` 环境变量显式指定才会被用到。

- 类型 html · 15 行 · 515 字节 · blob `03fa2a2144` · 解析：parse5 · 索引单元 15
- 引用：[`design/card3d-all/render.css`](#f-dc122beb8d)、[`design/card3d-all/render.js`](#f-105e9c53ee)、[`design/card3d-all/viewer.css`](#f-5f1175c25a)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-ae336581c3"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-54562f090a"></a>L2 | 结构 | `<html>` |  |
| <a id="u-c9fcda5df8"></a>L3 | 结构 | `<head>` |  |
| <a id="u-321f39a9f5"></a>L4 | head | `meta charset=UTF-8` |  |
| <a id="u-f1ca3885a3"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1` |  |
| <a id="u-9813663453"></a>L6 | head | `title: 通行证 v6 · 全部卡面（本地缓存渲染）` |  |
| <a id="u-fbe74b51d6"></a>L7 | head | `link[rel=stylesheet] ./viewer.css` |  |
| <a id="u-7f22abb6a5"></a>L8 | head | `link[rel=stylesheet] ./render.css` |  |
| <a id="u-2d74200bb3"></a>L9 | 结构 | `</head>` |  |
| <a id="u-5ab5bd95c8"></a>L10 | 结构 | `<body>` |  |
| <a id="u-98fd6d19c6"></a>L11 | 区块 | `main#grid.render-grid` | 「本地缓存渲染」变体页的卡面容器，本应由 `render.js` 填入 `article.render-card`。该页引用的数据脚本 `./cards-render-local.js` 在仓库中不存在，直接打开时 `window.CARDS` 未定义、`render.js` 抛错，容器保持为空。 |
| <a id="u-5c848ce3ce"></a>L12 | script | `script ./cards-render-local.js` |  |
| <a id="u-c474e559aa"></a>L13 | script | `script ./render.js` |  |
| <a id="u-0bb85d363f"></a>L14 | 结构 | `</body>` |  |
| <a id="u-06f9f838ff"></a>L15 | 结构 | `</html>` |  |

### `design/card3d-all/render-print-sheet.html` <a id="f-957bb1a459"></a>

> v6.1「单行批量渲染」导出页：在 `render-print.html` 的基础上多一段内联样式把 `.render-grid` 改为 `flex-wrap: nowrap`，让一期 14 张卡排成一条横向长图。由 `render-print-sheets.mjs` 以 `?issue=N` 打开，整页截图为 `sheets/issue-NN.png` 并记录各卡矩形，随后由 `crop-print-sheets.py` 裁成单张。

- 类型 html · 18 行 · 577 字节 · blob `2423b49f46` · 解析：parse5 · 索引单元 18
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)
- 引用：[`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84)、[`design/card3d-all/render.css`](#f-dc122beb8d)、[`design/card3d-all/render.js`](#f-105e9c53ee)、[`design/card3d-all/viewer.css`](#f-5f1175c25a)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-5900a723f2"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-35284ea270"></a>L2 | 结构 | `<html>` |  |
| <a id="u-54b8c1bdd9"></a>L3 | 结构 | `<head>` |  |
| <a id="u-ab19b6ff06"></a>L4 | head | `meta charset=UTF-8` |  |
| <a id="u-45fc2bbd90"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1` |  |
| <a id="u-796b8a8311"></a>L6 | head | `title: 通行证 v6.1 · 全卡面（单行批量渲染）` |  |
| <a id="u-1a7743a90e"></a>L7 | head | `link[rel=stylesheet] ./viewer.css` |  |
| <a id="u-0457d6474c"></a>L8 | head | `link[rel=stylesheet] ./render.css` |  |
| <a id="u-9e910f59a5"></a>L9–11 | style | `style (inline)` | 该页唯一的内联 `<style>`：把 `render.css` 里 `.render-grid` 的 `flex-wrap: wrap` 覆盖为 `nowrap`，使一期的全部卡面排成单行。除 `<title>` 文案外，这是它与 `render-print.html` 的唯一差别；`render-print-sheets.mjs` 据此整页截图并记录各卡矩形，再由 `crop-print-sheets.py` 按矩形裁成单张。 |
| <a id="u-5653542df3"></a>L12 | 结构 | `</head>` |  |
| <a id="u-57d7215e34"></a>L13 | 结构 | `<body>` |  |
| <a id="u-cd29f70330"></a>L14 | 区块 | `main#grid.render-grid` | 单行批量渲染页的卡面容器，`render.js` 按 `?issue=` 填入该期卡面。`render-print-sheets.mjs` 读取其中每个 `.render-card` 的 `getBoundingClientRect()` 写入 `sheets/issue-NN.json`，并把整页截图存为 `sheets/issue-NN.png`。 |
| <a id="u-aae8b95588"></a>L15 | script | `script ./cards-resolved-print.js` |  |
| <a id="u-04ada1e981"></a>L16 | script | `script ./render.js` |  |
| <a id="u-ab715b5284"></a>L17 | 结构 | `</body>` |  |
| <a id="u-0f72b05402"></a>L18 | 结构 | `</html>` |  |

**内联样式**

#### <a id="u-be8ab8393a"></a>L10 · (文件开头)

规则 `.render-grid { flex-wrap: nowrap; }`：禁止卡面换行。由于 `.render-card` 是 `flex: 0 0 350px` 不收缩，整期卡面会横向排成一条超出视口的长条，靠脚本的 `fullPage` 截图完整截下。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6017aaca24"></a>L10 | `.render-grid` |  | 1 |

### `design/card3d-all/render-print-sheets.mjs` <a id="f-d590e967f6"></a>

> 印刷版卡面的「整期拼版」导出脚本：对 `cards-resolved-print.json` 中的每一期打开 `render-print-sheet.html?issue=N`（14 张卡单行不换行），整页截图为 `sheets/issue-NN.png`，并把每张 `.render-card` 的包围盒写成同名 `sheets/issue-NN.json`，供 `crop-print-sheets.py` 按坐标 ×2 裁成 700×1400 单卡存入 `cards-print/`。相比逐张截图只需每期一次截图，固定 2 个并发页面。注意：文件只 import 了 `playwright`、`node:fs`、`node:path`，却使用了未导入的 `fileURLToPath`，按现状运行会立刻抛 `ReferenceError`；仓库内除自身外没有其它文件引用它。

- 类型 js · 26 行 · 1,486 字节 · blob `902cd07ecc` · 解析：acorn (module) · 带 BOM · 仓库内换行：mixed · 索引单元 20
- 被引用：[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e1c1280cf5"></a>L1 | `playwright` | `chromium` | 外部模块 |
| <a id="u-3672483975"></a>L2 | `node:fs` | `fs` | 外部模块 |
| <a id="u-51e8688fe9"></a>L3 | `node:path` | `path` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c037ee40dc"></a>L4 | const | `root` | 意图是脚本所在目录 `design/card3d-all` 的绝对路径，作为 `sheets/` 输出目录、`cards-resolved-print.json` 和 `render-print-sheet.html` 的定位基准。但本文件没有 `import { fileURLToPath } from "node:url"`，这一行会抛 `ReferenceError: fileURLToPath is not defined`，脚本按现状无法运行，需补上该 import。 |  |
| <a id="u-69ec51d25d"></a>L4 | const | `out` | 拼版输出目录 `design/card3d-all/sheets`。`worker` 往里写每期的整页截图 `issue-NN.png` 和卡片坐标 `issue-NN.json`，`crop-print-sheets.py` 从这里读取两者进行裁切。 |  |
| <a id="u-34fe3066d0"></a>L4 | 语句 | `fs.mkdirSync(out)` | 以 `{ recursive: true }` 创建 `sheets/` 目录，已存在时不报错；不清理旧文件，同名 PNG/JSON 会被覆盖。 |  |
| <a id="u-d8371a352a"></a>L5 | const | `cards` | 同步读入 `cards-resolved-print.json` 得到的卡片数组（784 条）。本脚本只用它的 `issue` 字段推出要渲染哪些期，卡面内容由页面加载的 `cards-resolved-print.js` 提供。 |  |
| <a id="u-cad843d385"></a>L6 | const | `issues` | 全部期号的去重升序列表（1–56）。与另外两个渲染脚本不同，这里没有 `START_ISSUE` 过滤，每次运行都会重拍所有期。 |  |
| <a id="u-d150a49ab1"></a>L6 | 回调 | ↳ `cards.map(fn) callback(c)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1ff2883744"></a>L6 | 回调 | ↳ `[...new Set(cards.map(c=>c.issue))].sort(fn) callback(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e63d62a63d"></a>L7 | const | `browser` | 用 Playwright 启动的无头 Chromium（`--no-sandbox`、`--disable-dev-shm-usage`），全脚本共用，结尾关闭。 |  |
| <a id="u-9dadbcef0b"></a>L8 | const | `context` | 两个 worker 共用的浏览器上下文：视口 5200×800、`deviceScaleFactor: 2`、`ignoreHTTPSErrors: true`。单行排布其实由 `render-print-sheet.html` 的 `.render-grid { flex-wrap: nowrap }` 加 `render.css` 的 `.render-card { flex: 0 0 350px }` 保证，与视口宽度无关：14 张 350px 的卡加 13 个 28px 间距和 28px 左内边距，最右一张的右边缘在 5292px，比 5200 的视口还宽 92px，超出部分靠 `worker` 里的 `fullPage` 截图收进来。2 倍像素比使截图像素坐标是 CSS 坐标的 2 倍，`crop-print-sheets.py` 据此把矩形 ×2。 |  |
| <a id="u-bcfadc509a"></a>L9 | let | `next` | 两个 worker 共享的任务游标，指向 `issues` 中下一个待处理的下标，以 `issues[next++]` 同步领取。 |  |
| <a id="u-7156e2c496"></a>L10–24 | 函数 | `async worker()` | 单个并发工人：循环领取一期，新开页面 `goto` `file://${root}/render-print-sheet.html?issue=N`（`load`，超时 90 秒），等待 `window.__cardsReady` 再等 80ms，用 `evaluateAll` 取所有 `.render-card` 的 `getBoundingClientRect()`（`left`/`top`/`width`/`height`，CSS 像素，按 DOM 顺序）。随后 `fullPage` 整页截图写 `sheets/issue-NN.png`（超时 120 秒），把矩形数组写入 `sheets/issue-NN.json`，打印 `issue N captured` 并关闭页面。不监听图片加载失败，也不校验卡片数量，数量不符要到 `crop-print-sheets.py` 才会报 `mismatch`。 | ← [`Promise.all(Array.from({length:2},()=>worker()))`](#u-bb3678f368) |
| <a id="u-591c30d434"></a>L15 | 回调 | ↳ `page.evaluate(fn) callback()` | （内联小回调） |  |
| <a id="u-9b4bee482a"></a>L17 | 回调 | ↳ `page.locator(".render-card").evaluateAll(fn) callback(els)` | （内联小回调） |  |
| <a id="u-bf1d077cc5"></a>L17 | 回调 | 　↳ `els.map(fn) callback(e)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bb3678f368"></a>L25 | 语句 | `Promise.all(Array.from({length:2},()=>worker()))` | 固定启动 2 个 `worker()` 并顶层 `await Promise.all` 等所有期拍完。并发数写死为 2（整页 PNG 很大），不读 `WORKERS` 环境变量。 | → [`worker`](#u-7156e2c496) |
| <a id="u-b5a7ffb802"></a>L25 | 回调 | ↳ `Array.from({length:2}) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b5e0b81036"></a>L26 | 语句 | `browser.close()` | 所有期的拼版截图与坐标文件写完后关闭 Chromium，脚本结束；之后需手动运行 `crop-print-sheets.py` 才会得到 `cards-print/` 里的单卡 JPEG。 |  |

### `design/card3d-all/render-print.html` <a id="f-b1acc66935"></a>

> v6.1「居中修复」卡面导出页，结构与 `render.html` 相同，但数据脚本改为 `cards-resolved-print.js`：主图用源站 1:2 print 卡面图，`artKind` 为 `print`（534 张）或 `print-e2-fallback`（249 张精英一借用精英二图），另有 1 张 Bellone E2 源站缺 print 而保留 `full`。是 `render-cards-print.mjs` 默认打开的页面，逐期截图输出到 `cards-print/`。

- 类型 html · 15 行 · 510 字节 · blob `89e18412a9` · 解析：parse5 · 索引单元 15
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/render-cards-print.mjs`](#f-6456f9a6ca)
- 引用：[`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84)、[`design/card3d-all/render.css`](#f-dc122beb8d)、[`design/card3d-all/render.js`](#f-105e9c53ee)、[`design/card3d-all/viewer.css`](#f-5f1175c25a)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-25da659cc3"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-17d703718c"></a>L2 | 结构 | `<html>` |  |
| <a id="u-f0603dfe06"></a>L3 | 结构 | `<head>` |  |
| <a id="u-86c360c7ab"></a>L4 | head | `meta charset=UTF-8` |  |
| <a id="u-22dd6625f9"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1` |  |
| <a id="u-98cf80acd2"></a>L6 | head | `title: 通行证 v6.1 · 全卡面（居中修复）` |  |
| <a id="u-9a2ac247b5"></a>L7 | head | `link[rel=stylesheet] ./viewer.css` |  |
| <a id="u-0d8d1f9ac4"></a>L8 | head | `link[rel=stylesheet] ./render.css` |  |
| <a id="u-e00c600866"></a>L9 | 结构 | `</head>` |  |
| <a id="u-600ed2a14f"></a>L10 | 结构 | `<body>` |  |
| <a id="u-607bd71d06"></a>L11 | 区块 | `main#grid.render-grid` | v6.1「居中修复」导出页的卡面容器，由 `render.js` 用 `cards-resolved-print.js` 的数据（1:2 print 卡面图）填充。`render-cards-print.mjs` 默认打开此页，逐个对 `.render-card` 截图为 JPEG 存到 `cards-print/`。 |
| <a id="u-2a608e10bc"></a>L12 | script | `script ./cards-resolved-print.js` |  |
| <a id="u-d32086e6c6"></a>L13 | script | `script ./render.js` |  |
| <a id="u-13b8fb8e06"></a>L14 | 结构 | `</body>` |  |
| <a id="u-c3d7fe1f87"></a>L15 | 结构 | `</html>` |  |

### `design/card3d-all/render.css` <a id="f-dc122beb8d"></a>

> 叠加在 `viewer.css`（v6 3D 查看器卡面样式）之上的平面导出覆盖样式，被四个 `render*.html` 页面引用。它解除查看器的全屏与溢出隐藏，把每张卡固定为 350×700px 的无 3D 变换卡片排进 flex 网格，并调整 portrait/print 主图铺满方式和四档品质角标配色。配合 2 倍设备像素比截图得到 700×1400 的 JPEG。

- 类型 css · 66 行 · 1,440 字节 · blob `aedef2bfbe` · 解析：postcss · 索引单元 14
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/render-local.html`](#f-c2a2bda315)、[`design/card3d-all/render-print-sheet.html`](#f-957bb1a459)、[`design/card3d-all/render-print.html`](#f-b1acc66935)、[`design/card3d-all/render.html`](#f-7783149c18)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

#### <a id="u-8f507a1174"></a>L1–66 · Flat card-face export overrides for the v6 viewer card design.

叠加在 `viewer.css` 上的平面导出覆盖：解除 `html, body` 的固定宽高与 `overflow: hidden`，`body.card-render` 留 28px 内边距，`.render-grid` 为间距 28px 的可换行 flex，`.render-card` 固定 350×700px，`.pass-card` 用 `transform: none !important` 并去掉过渡以取消 3D 翻转。另外让 `.front-titleplate strong` 不换行（配合 `fitNames` 缩字），把 `.front-hero.art-portrait`/`.art-print` 从查看器的 215% 方形改为铺满整卡、`object-fit: cover` 且顶部居中，并为 `rarity-common`/`rarity-rare`/`rarity-epic`/`rarity-legendary` 四档角标指定灰/蓝/紫/金配色；`art-full` 未覆盖，沿用 `viewer.css` 的默认取景。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d6b455a42d"></a>L2–9 | `html, body` |  | 6 |
| <a id="u-5f9f9d766b"></a>L10 | `body.card-render` |  | 1 |
| <a id="u-434492827a"></a>L11–16 | `.render-grid` |  | 4 |
| <a id="u-40dbdb1902"></a>L17–22 | `.render-card` |  | 4 |
| <a id="u-e51a5c42c8"></a>L23–28 | `.render-card .pass-card` |  | 4 |
| <a id="u-5000d21b07"></a>L29–31 | `.render-card .card-face` |  | 1 |
| <a id="u-9dcae9ffc8"></a>L32–34 | `.render-card .front-titleplate strong` |  | 1 |
| <a id="u-4a22cd4480"></a>L35–43 | `.render-card .front-hero.art-portrait, .render-card .front-hero.art-print` |  | 6 |
| <a id="u-b46b08f674"></a>L44–48 | `.render-card .front-hero.art-portrait img, .render-card .front-hero.art-print img` |  | 2 |
| <a id="u-b030acd25e"></a>L49–53 | `.render-card .front-rarity.rarity-common` |  | 3 |
| <a id="u-0b2ecfc0bc"></a>L54–58 | `.render-card .front-rarity.rarity-rare` |  | 3 |
| <a id="u-9a1a8e74db"></a>L59–63 | `.render-card .front-rarity.rarity-epic` |  | 3 |
| <a id="u-3329c78a1c"></a>L64–66 | `.render-card .front-rarity.rarity-legendary` |  | 1 |

### `design/card3d-all/render.html` <a id="f-7783149c18"></a>

> 基础卡面导出页（标题「通行证 v6 · 全部卡面」）：`body.card-render` 内只有一个空的 `main#grid.render-grid`，加载 `viewer.css` + `render.css` 以及数据脚本 `cards-resolved.js`（full/portrait 素材）和 `render.js`。是 `render-cards.mjs`、`render-cards-fast.mjs`、`render-cards-skip.mjs` 在未设置环境变量 `RENDER_HTML` 时默认打开的页面，以 `file://…/render.html?issue=N` 逐期访问。

- 类型 html · 15 行 · 487 字节 · blob `02d5102dfe` · 解析：parse5 · 索引单元 15
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/render-cards-fast.mjs`](#f-1567f6a653)、[`design/card3d-all/render-cards-skip.mjs`](#f-8ab3360f2f)、[`design/card3d-all/render-cards.mjs`](#f-7ce67e8e54)
- 引用：[`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62)、[`design/card3d-all/render.css`](#f-dc122beb8d)、[`design/card3d-all/render.js`](#f-105e9c53ee)、[`design/card3d-all/viewer.css`](#f-5f1175c25a)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-94f4134026"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-bffafa810b"></a>L2 | 结构 | `<html>` |  |
| <a id="u-565cd3ec41"></a>L3 | 结构 | `<head>` |  |
| <a id="u-1125f59259"></a>L4 | head | `meta charset=UTF-8` |  |
| <a id="u-5490e4d375"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1` |  |
| <a id="u-e9e543b472"></a>L6 | head | `title: 通行证 v6 · 全部卡面` |  |
| <a id="u-a379a3e3ca"></a>L7 | head | `link[rel=stylesheet] ./viewer.css` |  |
| <a id="u-cde251be99"></a>L8 | head | `link[rel=stylesheet] ./render.css` |  |
| <a id="u-3cf83e2ef7"></a>L9 | 结构 | `</head>` |  |
| <a id="u-7154ac5a2b"></a>L10 | 结构 | `<body>` |  |
| <a id="u-6973618bd8"></a>L11 | 区块 | `main#grid.render-grid` | 基础导出页的卡面容器，由 `render.js` 用 `cards-resolved.js` 的数据（full/portrait 素材）填充。`render-cards.mjs`、`render-cards-fast.mjs`、`render-cards-skip.mjs` 在未设置 `RENDER_HTML` 时默认打开此页并对其中的 `.render-card` 截图到 `cards/`。 |
| <a id="u-0ae88b46d2"></a>L12 | script | `script ./cards-resolved.js` |  |
| <a id="u-d9fa0850fa"></a>L13 | script | `script ./render.js` |  |
| <a id="u-386bcc1b61"></a>L14 | 结构 | `</body>` |  |
| <a id="u-0675cd4312"></a>L15 | 结构 | `</html>` |  |

### `design/card3d-all/render.js` <a id="f-105e9c53ee"></a>

> 卡面导出渲染页的共享脚本，被 `render.html`、`render-local.html`、`render-print.html`、`render-print-sheet.html` 四个页面引用（普通 `<script>`，无导出）。它读取 `window.CARDS`，按 URL 参数 `?issue=` 过滤后用 `cardMarkup` 生成平面卡正面写入 `#grid`（主图 `card.art` 在现有数据里都是 `https://ark.rainfall.asia/…` 的远程地址，需联网加载），等字体和图片就绪后用 `fitNames` 自动缩小英文名字号，并通过全局 Promise `window.__cardsReady`（解析为卡数）向外发出就绪信号。Playwright 导出脚本 `render-cards*.mjs` 等待该信号后逐个对 `.render-card` 截图，`render-print-sheets.mjs` 则是整页截图并记录各 `.render-card` 的矩形。

- 类型 js · 83 行 · 3,464 字节 · blob `6e77530d26` · 解析：acorn (module) · 索引单元 18
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/render-local.html`](#f-c2a2bda315)、[`design/card3d-all/render-print-sheet.html`](#f-957bb1a459)、[`design/card3d-all/render-print.html`](#f-b1acc66935)、[`design/card3d-all/render.html`](#f-7783149c18)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3d823d9991"></a>L1 | const | `RARITY_LABEL` 键：`common` `rare` `epic` `legendary` | 品质英文键到中文标签的映射（`common`→普通、`rare`→稀有、`epic`→史诗、`legendary`→传说），与 `gallery.js` 里的同名常量内容相同。`cardMarkup` 用它生成品质角标文字，查不到时回退为原始 `card.rarity`。 |  |
| <a id="u-7b95b91e55"></a>L3–5 | 函数 | `esc(value)` | HTML 转义：`null`/`undefined` 当作空串，把 `&`、`<`、`>`、双引号、单引号替换成实体。`cardMarkup` 对所有插入模板的卡字段（`key`、`serial`、`art`、`rarity`、标题等）都先经过它。 | ← [`cardMarkup`](#u-5e1146205b) |
| <a id="u-13eb2c55f6"></a>L4 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | （内联小回调） |  |
| <a id="u-15202c5e11"></a>L7–9 | 函数 | `pad(value, length)` | 把值转成字符串并用 `0` 左补到 `length` 位。`cardMarkup` 用它把期数补成 2 位（顶栏 `PASS ARCHIVE / NN`）、序号补成 4 位（页脚 `NO.` 后的编号）。 | ← [`cardMarkup`](#u-5e1146205b) |
| <a id="u-5e1146205b"></a>L11–44 | 函数 | `cardMarkup(card)` | 返回单张卡正面的 HTML 字符串：`article.render-card`（带 `data-key`、`data-serial`）内嵌 `viewer.css` 的 `.pass-card > .card-face.front` 结构，包含主图 `.front-hero`（`<img src>` 取 `card.art`）、顶栏期数、品质角标 `.front-rarity.rarity-{rarity}`、标题牌（阶段标签、大写英文名 `strong[data-name]`、固定副标 `RHODES ISLAND`）、页脚序号/条码/`非卖品 · FAN PASS` 以及 `.front-rim`/`.foil`/`.glare` 叠层。`card.artKind` 为 `portrait` 时主图类名是 `art-portrait`，`print` 或 `print-e2-fallback` 时是 `art-print`，其余为 `art-full`；`card.stage === 1` 标「精英一阶段」，否则标「精英二阶段」。 | → [`esc`](#u-7b95b91e55) [`pad`](#u-15202c5e11) |
| <a id="u-e0979df9fd"></a>L46–64 | 函数 | `fitNames()` | 对页面上所有 `.render-card [data-name]` 英文名做自动缩字，保证单行不溢出标题牌。无入参无返回值，直接改元素的行内 `fontSize`/`letterSpacing`；在字体和图片都就绪后由 `window.__cardsReady` 的 `then` 调用一次。 | ← [`window.__cardsReady =`](#u-77702ff864) |
| <a id="u-9e7429c2b9"></a>L47–63 | 回调 | ↳ `document.querySelectorAll('.render-card [data-name]').forEa…(el)` | 单个标题元素的缩字逻辑：先重置为 `27px`、字距 `.05em`，只要 `scrollWidth > clientWidth + 0.5` 就每次减 0.5px，最低到 11px；仍然溢出则把字距改为 `0` 再继续减到下限 9px。到 9px 还溢出就不再处理（`render-cards.mjs` 会对这种情况打印 `name overflow`）。 |  |
| <a id="u-9131245f45"></a>L66 | const | `params` | 当前页 URL 查询串解析成的 `URLSearchParams`，仅用来读取 `issue` 参数。 |  |
| <a id="u-7a3021ee68"></a>L67 | const | `issue` | 查询参数 `issue` 的字符串值，未带参数时为 `null`。导出脚本以 `?issue=N` 逐期打开页面；不带参数则渲染全部卡面。 |  |
| <a id="u-205fe00b51"></a>L68 | const | `cards` | 本页要渲染的卡列表：对 `window.CARDS`（由页面先加载的 `cards-resolved.js` / `cards-resolved-print.js` 等数据脚本定义）按 `String(card.issue) === issue` 过滤，`issue` 为空时不过滤。它的长度就是 `__cardsReady` 的解析值。 |  |
| <a id="u-68f93c7916"></a>L68 | 回调 | ↳ `window.CARDS.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e68156900a"></a>L69 | const | `grid` | 卡面容器 `#grid`（`main.render-grid`）的 DOM 引用，下一条语句向它写入全部卡面 HTML。 |  |
| <a id="u-550b7ac721"></a>L70 | 语句 | `grid.innerHTML =` | 把 `cards.map(cardMarkup)` 拼接成的 HTML 一次性写入 `#grid.innerHTML`，同步生成全部 `.render-card` 节点，并触发各主图开始加载。 |  |
| <a id="u-e2e58c14b6"></a>L72–78 | const | `imageJobs` | 为每个 `.render-card img` 生成一个 Promise 组成的数组：已 `complete` 且 `naturalWidth` 非零的直接 resolve，其余等待 `load` 或 `error`。图片加载失败也算完成，永不 reject。 |  |
| <a id="u-50f524987f"></a>L72–78 | 回调 | ↳ `[...document.querySelectorAll('.render-card img')].map(fn) …(img)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c3cf73b7f7"></a>L74–77 | 回调 | 　↳ `Promise(fn) callback(resolve)` | 给尚未加载完的 `<img>` 挂一次性（`once: true`）的 `load` 和 `error` 监听，任一触发即 resolve，保证坏图不会卡住就绪信号。 |  |
| <a id="u-77702ff864"></a>L80–83 | 语句 | `window.__cardsReady =` | 全局就绪信号 `window.__cardsReady`：等 `document.fonts.ready` 和全部 `imageJobs` 完成后调用 `fitNames()`，再以渲染的卡数 `cards.length` 作为解析值。Playwright 导出脚本（`render-cards.mjs`、`render-cards-fast.mjs`、`render-cards-skip.mjs`、`render-cards-print.mjs`、`render-print-sheets.mjs`）通过 `page.evaluate(() => window.__cardsReady)` 等待它后才截图，其中部分脚本还用返回值核对该期张数。 | → [`fitNames`](#u-e0979df9fd) |
| <a id="u-aac12051eb"></a>L80–83 | 回调 | ↳ `Promise.all([document.fonts.ready, ...imageJobs]).then(fn) …()` | （与所在语句同范围，说明见其上级） |  |

### `design/card3d-all/resolve-art.mjs` <a id="f-4a03fda990"></a>

> 流水线第二步（README 称为“历史数据”）：读 `cards.json`，对每张卡用 HEAD 请求探测源站 `https://ark.rainfall.asia` 上的 full 立绘 / 精一 portrait，选出主图 `art` 与来源类型 `artKind`（都探测不到时兜底为 `${ARK_PASS_PUBLIC_BASE}/media/cards/<id>.jpg`，记 `print`），并编上预览序号 `serial`（1 起）。以 18 并发执行，输出 `cards-resolved.json` 和供 `render.html` 加载的 `cards-resolved.js`（`window.CARDS`）。`cards-resolved.json` 是 `resolve-print.mjs` 以及 `render-cards.mjs`、`render-cards-fast.mjs`、`render-cards-skip.mjs` 的输入（`render-cards-print.mjs` 读的是 `cards-resolved-print.json`）；当前结果为 `full` 535 张、`portrait` 249 张。

- 类型 js · 56 行 · 1,966 字节 · blob `9d7b15f2e7` · 解析：acorn (module) · 索引单元 19
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)
- 引用：[`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62)、[`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e)、[`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3efe3fdd70"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-9305ced01e"></a>L2 | `node:path` | `path` | 外部模块 |
| <a id="u-5451753942"></a>L3 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-35d011f91a"></a>L5 | const | `root` | 脚本所在目录（`design/card3d-all`）的绝对路径，用于定位输入 `cards.json` 和输出 `cards-resolved.json` / `cards-resolved.js`。 |  |
| <a id="u-b2b3330b76"></a>L6 | const | `cards` | 同步读入并解析 `cards.json`（`build-cards.mjs` 的输出）：784 张卡的基础数据数组，本脚本用到每张卡的 `id` 与 `stage`。 |  |
| <a id="u-e8a8dd1597"></a>L7 | const | `source` | 立绘素材源站的根地址 `https://ark.rainfall.asia`（写死的常量），用于拼 `/_v024/minigames/pass/full/` 和 `/assets/char/portrait/` 下的图片 URL。 |  |
| <a id="u-e8cbff79e7"></a>L8 | const | `publicBase` | 本项目通行证静态资源的基地址：取环境变量 `ARK_PASS_PUBLIC_BASE`，缺省 `http://127.0.0.1/_v024/minigames/pass`，去掉末尾斜杠。只在源站 full 与 portrait 都探测不到时用来拼兜底图 `${publicBase}/media/cards/<id>.jpg`。 |  |
| <a id="u-f23298283a"></a>L10–17 | 函数 | `async ok(url)` | 对 `url` 发 `HEAD` 请求（`AbortSignal.timeout(15000)`，15 秒超时）探测资源是否存在：仅当状态码恰为 200 时返回 `true`，其他状态码以及网络错误、超时都返回 `false`，不抛异常。 | ← [`resolve`](#u-bbbdf31fd7) |
| <a id="u-bbbdf31fd7"></a>L19–40 | 函数 | `async resolve(card, index)` | 为一张卡选主图并返回 `{ ...card, serial: index + 1, art, artKind }`。探测顺序：源站 `full/<id>_<stage>.webp`（`artKind: "full"`）→ 仅 `stage === 2` 时回退 `full/<id>_1.webp`（仍记 `"full"`）→ `assets/char/portrait/<id>_1.webp`（`"portrait"`）→ 都没有则不再探测，直接用 `${publicBase}/media/cards/<id>.jpg`（`"print"`）。`serial` 是从 1 起的预览编号，按 `cards.json` 中的下标生成。 | → [`ok`](#u-f23298283a)<br>← [`Promise.all(Array.from({ length: 18 }, async () => …)`](#u-2d6715a025) |
| <a id="u-dccb3fa92d"></a>L42 | const | `queue` | `cards` 的浅拷贝，作为并发解析的任务列表；元素下标同时决定结果在 `resolved` 中的位置和 `serial` 编号。 |  |
| <a id="u-d3fdf6187d"></a>L43 | const | `resolved` | 与 `queue` 等长的结果数组，各 worker 按任务原下标写入，保证输出顺序与 `cards.json` 一致，不受并发完成先后影响。 |  |
| <a id="u-a448abca0b"></a>L44 | let | `next` | 并发 worker 共享的任务游标：下一个待处理的 `queue` 下标，通过 `next++` 分发任务。 |  |
| <a id="u-2d6715a025"></a>L45–50 | 语句 | `Promise.all(Array.from({ length: 18 }, async () => …)` | 启动 18 个并发的匿名 async worker：各自循环取 `index = next++`，把 `await resolve(queue[index], index)` 的结果写入 `resolved[index]`；顶层 `await Promise.all` 等全部完成。 | → [`resolve`](#u-bbbdf31fd7) |
| <a id="u-8a35f36eb4"></a>L45–50 | 回调 | ↳ `async Array.from({ length: 18 }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d8bb8d99a2"></a>L52 | const | `counts` 键： | `artKind` 到张数的统计对象，用于最后的日志；仓库现存产物的分布是 `full` 535、`portrait` 249。 |  |
| <a id="u-d95e85978e"></a>L53 | 语句 | `for (… of resolved)` | 遍历 `resolved`，按每张卡的 `artKind` 在 `counts` 中累加计数。 |  |
| <a id="u-43f064d08e"></a>L54 | 语句 | `fs.writeFileSync(path.join(root, "cards-resolved.json"))` | 把 `resolved` 以 2 空格缩进的 JSON 写入 `cards-resolved.json`（覆盖）；该文件是 `resolve-print.mjs` 以及 `render-cards.mjs`、`render-cards-fast.mjs`、`render-cards-skip.mjs` 的输入。 |  |
| <a id="u-790c84efb1"></a>L55 | 语句 | `fs.writeFileSync(path.join(root, "cards-resolved.js"))` | 把 `resolved` 写成 `cards-resolved.js`，内容为单行 `window.CARDS = [...];`，供 `render.html` 通过 `<script>` 加载。 |  |
| <a id="u-30b543cb3d"></a>L56 | 语句 | `console.log({ cards: resolved.length, sources: coun…)` | 打印 `{ cards, sources: counts }`：解析出的卡片总数与各素材来源（`full` / `portrait` / `print`）的张数。 |  |

### `design/card3d-all/resolve-print.mjs` <a id="f-2fdc0e1480"></a>

> 流水线第三步、v6.1“居中/全身修复”的核心：读 `cards-resolved.json`，把每张卡的主图换成源站 1:2 卡面印刷图 `print/<id>_<stage>.webp`；精一缺图时回退到同干员精二 print（`artKind: "print-e2-fallback"`），都没有则保留原 full/portrait 图。以 24 并发 HEAD 探测，输出 `cards-resolved-print.json` 与 `cards-resolved-print.js`（`window.CARDS`），后者被 `gallery.html`、`render-print.html`、`render-print-sheet.html` 加载。仓库现存产物里每条还带 `printArt` / `printKind` 字段，当前脚本并不生成它们。

- 类型 js · 44 行 · 1,720 字节 · blob `5b9d54cb4a` · 解析：acorn (module) · 索引单元 18
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)
- 引用：[`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84)、[`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b)、[`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-dc8346ff47"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-3e8661f4a2"></a>L2 | `node:path` | `path` | 外部模块 |
| <a id="u-f93d65051f"></a>L3 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8fd2d4f8ef"></a>L7 | const | `root` | 脚本所在目录（`design/card3d-all`）的绝对路径，用于定位输入 `cards-resolved.json` 和输出 `cards-resolved-print.*`。其上方注释说明了本脚本的策略：优先用 1:2 卡面比例的 print 图，精一没有 print 时回退到同干员的精二 print，以保证人物全身且居中。 |  |
| <a id="u-b19ba7fb20"></a>L8 | const | `cards` | 同步读入并解析 `cards-resolved.json`（`resolve-art.mjs` 的输出），每张卡已带 `serial`、`art`、`artKind`；本脚本在此基础上替换 `art` / `artKind`。 |  |
| <a id="u-829b652fa0"></a>L9 | const | `source` | 立绘素材源站根地址 `https://ark.rainfall.asia`（写死的常量），用于拼 `/_v024/minigames/pass/print/<id>_<stage>.webp`。 |  |
| <a id="u-1cc7f3ada3"></a>L11–18 | 函数 | `async ok(url)` | 与 `resolve-art.mjs` 中同名函数相同的存在性探测：对 `url` 发 `HEAD`（15 秒超时），状态码恰为 200 返回 `true`，其余情况及任何异常返回 `false`。 | ← [`resolve`](#u-c5cd9ee906) |
| <a id="u-faa1f97e72"></a>L20 | const | `queue` | `cards` 的浅拷贝，作为并发解析的任务列表，下标决定结果在 `resolved` 中的位置。 |  |
| <a id="u-a51dc15951"></a>L21 | const | `resolved` | 与 `queue` 等长的结果数组，按任务原下标写入，使输出顺序与 `cards-resolved.json` 完全一致。 |  |
| <a id="u-dcdfc26498"></a>L22 | let | `next` | 并发 worker 共享的任务游标（下一个待处理的 `queue` 下标），通过 `next++` 分发。 |  |
| <a id="u-c5cd9ee906"></a>L24–31 | 函数 | `async resolve(card)` | 为一张卡解析 print 主图：源站 `print/<id>_<stage>.webp` 存在则返回 `{ ...card, art, artKind: "print" }`；否则仅当 `stage === 1` 时再探测 `print/<id>_2.webp`，存在则用它并标 `artKind: "print-e2-fallback"`；两者都没有就原样返回 `card`，保留 `resolve-art.mjs` 给出的 `full` / `portrait` 图。精二卡不会回退到精一 print。 | → [`ok`](#u-1cc7f3ada3)<br>← [`Promise.all(Array.from({ length: 24 }, async () => …)`](#u-590b285fc0) |
| <a id="u-590b285fc0"></a>L33–38 | 语句 | `Promise.all(Array.from({ length: 24 }, async () => …)` | 启动 24 个并发的匿名 async worker：各自循环取 `index = next++`，把 `await resolve(queue[index])` 的结果写入 `resolved[index]`；顶层 `await Promise.all` 等全部完成。 | → [`resolve`](#u-c5cd9ee906) |
| <a id="u-f9ce95b9cc"></a>L33–38 | 回调 | ↳ `async Array.from({ length: 24 }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e7abe04c11"></a>L40 | const | `counts` 键： | `artKind` 到张数的统计对象，用于最后的日志；仓库现存产物的分布是 `print` 534、`print-e2-fallback` 249、`full` 1。唯一的 `full` 是 Bellone 精二 `char_4037_demetr:2`：README 称源站缺 print，但同干员精一卡 `char_4037_demetr:1` 的回退图正是 `print/char_4037_demetr_2.webp`，两者矛盾，更像是当次 HEAD 探测失败而非源站真的缺图。 |  |
| <a id="u-f62e8a5af1"></a>L41 | 语句 | `for (… of resolved)` | 遍历 `resolved`，按每张卡的 `artKind` 在 `counts` 中累加计数。 |  |
| <a id="u-b994b91c0d"></a>L42 | 语句 | `fs.writeFileSync(path.join(root, "cards-resolved-print.j…)` | 把 `resolved` 以 2 空格缩进的 JSON 写入 `cards-resolved-print.json`（覆盖）；该文件是 `download-print-art.mjs`、`render-cards-print.mjs`、`render-print-sheets.mjs` 的输入。 |  |
| <a id="u-922ddce330"></a>L43 | 语句 | `fs.writeFileSync(path.join(root, "cards-resolved-print.j…)` | 把 `resolved` 写成 `cards-resolved-print.js`，内容为单行 `window.CARDS = [...];`，供 `gallery.html`、`render-print.html`、`render-print-sheet.html` 通过 `<script>` 加载。 |  |
| <a id="u-24063ea14b"></a>L44 | 语句 | `console.log({ cards: resolved.length, sources: coun…)` | 打印 `{ cards, sources: counts }`：卡片总数与 `print` / `print-e2-fallback` / 保留原图（`full`、`portrait`）各自的张数。 |  |

### `design/card3d-all/viewer.css` <a id="f-5f1175c25a"></a>

> 3D 检视原型的全部样式（与 `design/card3d/viewer.css` 内容完全相同，是从那里复制来的 v6 卡面 CSS 源）：定义配色变量、虚化背景、顶栏、3D 舞台装饰、卡体 `.rig`/`.pass-card` 的正反面、挂绳、右侧信息面板、底部控制坞，以及 `@media (max-width: 700px)` 的手机版。三种展示状态完全靠 `body[data-mode="front\|back\|holo"]` 选择器切换。在 `design/card3d-all/` 里它被 `render.html`、`render-local.html`、`render-print.html`、`render-print-sheet.html` 作为卡面基础样式加载（再叠加 `render.css`），供批量渲染 784 张卡面使用。

- 类型 css · 1,021 行 · 33,463 字节 · blob `42fdcad205` · 解析：postcss · 索引单元 268
- 被引用：[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/render-local.html`](#f-c2a2bda315)、[`design/card3d-all/render-print-sheet.html`](#f-957bb1a459)、[`design/card3d-all/render-print.html`](#f-b1acc66935)、[`design/card3d-all/render.html`](#f-7783149c18)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 内容完全相同的副本：[`design/card3d/viewer.css`](#f-2e05c654fb)

#### <a id="u-390954d658"></a>L1–22 · (文件开头)

`:root` 设计令牌与全局重置：定义 `--ink`(#05070c)、`--paper`、`--gold`(#f2c84b)、`--gold-soft`、`--holo` 等颜色变量和中英文字体栈（全文件实际只用到 `--ink`、`--paper`、`--gold`、`--gold-soft`，其余如 `--navy`、`--panel`、`--holo-pink` 未被引用）。`html, body` 撑满并 `overflow: hidden`，`.viewer` 为 `100vw×100vh` 的根容器并用 `isolation: isolate` 建立独立层叠上下文。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-39347b2f86"></a>L1–17 | `:root` |  | 15 |
| <a id="u-030b4266a9"></a>L19 | `*` |  | 1 |
| <a id="u-68365f4ba1"></a>L20 | `html, body` |  | 6 |
| <a id="u-2140d1c422"></a>L21 | `button` |  | 2 |
| <a id="u-9888250947"></a>L22 | `.viewer` |  | 5 |

#### <a id="u-b5a7258b25"></a>L24–58 · blurred in-game draw page behind the viewer

检视层背后的「虚化游戏页」背景：`.backdrop` 是开盒页截图，向外溢出 34px 并加 `blur(17px) brightness(.28) saturate(.72)` 与 `scale(1.04)` 以避免模糊边缘露底；`.backdrop-mobile` 默认隐藏（≤700px 时与 `.backdrop-desktop` 互换）。`.backdrop-tint`（z-index 1）用三层渐变做上下压暗和四周暗角，`.grain`（z-index 2）用两层 4px/7px 的点状 `radial-gradient` 加 `mix-blend-mode: soft-light` 做胶片颗粒。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-259ee7568f"></a>L25–34 | `.backdrop` |  | 8 |
| <a id="u-6d119dd491"></a>L35 | `.backdrop-mobile` |  | 1 |
| <a id="u-5ab6c33fd6"></a>L36–45 | `.backdrop-tint` |  | 5 |
| <a id="u-df5cf8caf5"></a>L46–58 | `.grain` |  | 9 |

#### <a id="u-a9b014149a"></a>L60–127 · header

顶栏 `.viewer-head` 的样式：绝对定位在顶部、高 84px、z-index 12，`::before` 向下多延伸 50px 画一条渐隐的黑色遮罩。包含左侧胶囊返回键 `.back-link`（金色 `.back-chevron`、`backdrop-filter: blur(12px)`）、用 `translate(-50%, -50%)` 绝对居中的 `.head-center`（金色小字 `.head-kicker` + 标题）、右侧 `.result-count` 计数和 38px 圆形 `.close-button`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a479f0f726"></a>L61–73 | `.viewer-head` |  | 11 |
| <a id="u-a9057f469f"></a>L74–81 | `.viewer-head::before` |  | 6 |
| <a id="u-7ba8e55ebc"></a>L82–96 | `.back-link` |  | 13 |
| <a id="u-e3c2df36a5"></a>L97 | `.back-link .back-chevron` |  | 4 |
| <a id="u-50cefadc73"></a>L98–109 | `.head-center` |  | 10 |
| <a id="u-b2270ae964"></a>L110 | `.head-kicker` |  | 3 |
| <a id="u-a5ec0619c3"></a>L111 | `.head-center strong` |  | 4 |
| <a id="u-b1a94bef09"></a>L112 | `.head-right` |  | 3 |
| <a id="u-2ca78a5528"></a>L113 | `.result-count` |  | 3 |
| <a id="u-1bd6e9b473"></a>L114 | `.result-count i` |  | 3 |
| <a id="u-7e561547cd"></a>L115–127 | `.close-button` |  | 11 |

#### <a id="u-44f8eae9dc"></a>L129–226 · layout

主体布局与舞台装饰：`.viewer-body` 是铺满的两列网格 `minmax(0, 1fr) 370px`，内边距 `84px 48px 92px 28px` 为顶栏和底部控制坞留位；`.stage` 设 `perspective: 1500px`、`perspective-origin: 50% 45%` 并居中卡体。其余都是 `pointer-events: none` 的纯装饰层：超大序列号水印 `.stage-serial`（`clamp(220px, 22vw, 380px)`、3.5% 透明度）、760px 光晕 `.stage-halo`、两圈倾斜椭圆 `.stage-ring`（`.ring-two` 为虚线）、斜向光带 `.stage-beam`、用 `i::before/::after` 画的四角十字标 `.datum`、椭圆地面阴影 `.floor-shadow`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6f3df788de"></a>L130–138 | `.viewer-body` |  | 7 |
| <a id="u-e0de23a11b"></a>L139–147 | `.stage` |  | 7 |
| <a id="u-4764ec2bee"></a>L148–159 | `.stage-serial` |  | 10 |
| <a id="u-3ebdfef980"></a>L160–173 | `.stage-halo` |  | 10 |
| <a id="u-a4b85b97af"></a>L174–185 | `.stage-ring` |  | 10 |
| <a id="u-90d9cb4409"></a>L186 | `.stage-ring.ring-one` |  | 1 |
| <a id="u-f6d71afe48"></a>L187 | `.stage-ring.ring-two` |  | 6 |
| <a id="u-a77b393609"></a>L188–198 | `.stage-beam` |  | 9 |
| <a id="u-d8ddb17656"></a>L199–205 | `.datum` |  | 5 |
| <a id="u-a4dd931da1"></a>L206 | `.datum i` |  | 3 |
| <a id="u-48cf9d377f"></a>L207 | `.datum i::before, .datum i::after` |  | 3 |
| <a id="u-75595d8995"></a>L208 | `.datum i::before` |  | 4 |
| <a id="u-90c5503621"></a>L209 | `.datum i::after` |  | 4 |
| <a id="u-c0402333fe"></a>L210 | `.datum i:nth-child(1)` |  | 2 |
| <a id="u-03ddc2734d"></a>L211 | `.datum i:nth-child(2)` |  | 2 |
| <a id="u-f3eee98b3c"></a>L212 | `.datum i:nth-child(3)` |  | 2 |
| <a id="u-1d205c8d9b"></a>L213 | `.datum i:nth-child(4)` |  | 2 |
| <a id="u-3e6ba19d65"></a>L214–226 | `.floor-shadow` |  | 11 |

#### <a id="u-e3e7086e2f"></a>L228–328 · card rig · 第1部分

3D 卡体骨架与正面底层：`.rig` 宽 350px、`aspect-ratio: .5`（1:2 卡形）、`preserve-3d`，默认姿态 `rotateX(6deg) rotateY(-14deg) rotateZ(-1.2deg)`，过渡 .48s；`body[data-mode="back"] .pass-card` 加 `rotateY(180deg)` 实现翻面，`body[data-mode="holo"] .rig` 转到 `rotateY(-27deg)` 并 `scale(1.035)`。`.card-edge` 用 `translateZ(-14px) translate(6px, 7px)` 的深色块伪造卡片厚度，`.card-face` 设 `backface-visibility: hidden`。正面依次叠 `.front-bg`（蓝色径向+线性渐变）、`.front-grid`（29px 网格带遮罩渐隐）、`.front-emblem`（164px 的 RI 水印）、`.front-hero`（宽 215% 的方形立绘容器，`top: -6%`）和 `.front-veil`（底部 24% 的渐黑层，叠加 `backdrop-filter: blur(22px) saturate(.25) brightness(.42)`，底端落到纯黑 `#03070c`）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4868327d2d"></a>L229–238 | `.rig` |  | 8 |
| <a id="u-94fb29fdad"></a>L239 | `body[data-mode="back"] .rig` |  | 1 |
| <a id="u-47ae3c553e"></a>L240 | `body[data-mode="back"] .pass-card` |  | 1 |
| <a id="u-0bdca1ba41"></a>L241 | `body[data-mode="holo"] .rig` |  | 1 |
| <a id="u-0461cdefe3"></a>L242–250 | `.card-edge` |  | 7 |
| <a id="u-b18d3daede"></a>L251–257 | `.pass-card` |  | 5 |
| <a id="u-4d2d87045f"></a>L258–267 | `.card-face` |  | 8 |
| <a id="u-85f89fd613"></a>L268 | `.front` |  | 1 |
| <a id="u-9a93e44a0d"></a>L269–275 | `.front-bg` |  | 3 |
| <a id="u-9079d8650e"></a>L276–286 | `.front-grid` |  | 7 |
| <a id="u-c8ca7570e6"></a>L287–297 | `.front-emblem` |  | 9 |
| <a id="u-4159766695"></a>L298–307 | `.front-hero` |  | 8 |
| <a id="u-5007045765"></a>L308–314 | `.front-hero img` |  | 5 |
| <a id="u-9522ef58ec"></a>L315–328 | `.front-veil` |  | 12 |

#### <a id="u-8b26a8f3ed"></a>L329–435 · card rig · 第2部分

卡面正面的文字层：顶部 `.front-topline`（6px 字、左右分列）、左侧竖排 `.front-side-title`（`writing-mode: vertical-rl` 再 `rotate(180deg)`）、右上金边品质牌 `.front-rarity`、从卡高 80% 起到底的透明标字区 `.front-titleplate`（阶段行 `.front-stage` 6px、主名 `strong` 27px、英文副标 `.front-name-en` 5.5px）。底部 `.front-footer` 是 `auto 1fr` 两列网格：序列号 `.front-serial`（13px）、用 `repeating-linear-gradient` 画出并向右渐隐的 `.front-barcode`（14px 高）、跨整行的 3.5px 小字 `.front-limit`。这些类同时被 `design/card3d-all/render.js` 生成的批量卡面复用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5e1141e19c"></a>L329–342 | `.front-topline` |  | 12 |
| <a id="u-4255a606c4"></a>L343 | `.front-topline i` |  | 2 |
| <a id="u-ece2cea4e5"></a>L344–355 | `.front-side-title` |  | 10 |
| <a id="u-1695d26e99"></a>L356–373 | `.front-rarity` |  | 16 |
| <a id="u-9515758449"></a>L374 | `.front-rarity span` |  | 1 |
| <a id="u-5eec5de74d"></a>L375–385 | `.front-titleplate` |  | 9 |
| <a id="u-bb97ed9638"></a>L386 | `.front-titleplate > *` |  | 2 |
| <a id="u-6cd256206e"></a>L387–394 | `.front-stage` |  | 6 |
| <a id="u-25f3246c47"></a>L395–401 | `.front-stage i` |  | 5 |
| <a id="u-10e399b945"></a>L402–411 | `.front-titleplate strong` |  | 8 |
| <a id="u-72c80b888b"></a>L412 | `.front-name-en` |  | 5 |
| <a id="u-7728faa58f"></a>L413–424 | `.front-footer` |  | 10 |
| <a id="u-858fa078f5"></a>L425 | `.front-serial small` |  | 4 |
| <a id="u-2ecad50c32"></a>L426 | `.front-serial b` |  | 3 |
| <a id="u-2d62e965b2"></a>L427–433 | `.front-barcode` |  | 5 |
| <a id="u-edc983dbb4"></a>L434 | `.front-limit` |  | 4 |
| <a id="u-0b72548509"></a>L435 | `.front-limit i` |  | 2 |

#### <a id="u-8b43374bd0"></a>L436–475 · card rig · 第3部分

卡面边框与反光材质：`.front-rim` 是内缩 7px 的金色细内框（z-index 8），`.front-mark` 被 `display: none` 停用；`.foil, .back-foil` 是线性+锥形渐变的全息箔层（`mix-blend-mode: screen`，默认 opacity .42），`.glare, .back-glare` 是 `inset: -15% -25%`、比卡面大一圈的斜向高光带（默认 .46）。`body[data-mode="holo"]` 时两者分别提到 .92 和 .96，并给 `.stage-halo` 加 `brightness(1.3)`。`.front .glare` 额外加遮罩，在高光层自身高度的 62%–80% 处渐隐（该层上下各外扩 15%，折算约为卡高 66%–89%），作用是减弱而不是完全避开底部标字区（从卡高 80% 起）上的高光。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8f04c3c0db"></a>L436–444 | `.front-rim` |  | 7 |
| <a id="u-1bd720017a"></a>L445 | `.front-mark` |  | 1 |
| <a id="u-c23c2f9672"></a>L446–457 | `.foil, .back-foil` |  | 8 |
| <a id="u-88edbcba06"></a>L458–468 | `.glare, .back-glare` |  | 9 |
| <a id="u-3512e0c54a"></a>L469 | `body[data-mode="holo"] .foil, body[data-mode="holo"] .back-foil` |  | 1 |
| <a id="u-aab9cf096a"></a>L470 | `body[data-mode="holo"] .glare, body[data-mode="holo"] .back-glare` |  | 1 |
| <a id="u-294cc15353"></a>L471–474 | `.front .glare` |  | 2 |
| <a id="u-1a5adfc52c"></a>L475 | `body[data-mode="holo"] .stage-halo` |  | 1 |

#### <a id="u-b71df5a4fe"></a>L477–530 · lanyard

卡片上方挂绳的样式：`.lanyard` 位于卡顶上方 88px、`z-index: -2` 且 `translateZ(-18px)` 放在卡体后面；`.lanyard-strap` 是 25×74px 的深色织带（斜纹 `repeating-linear-gradient`，`::after` 画两条金色虚线缝线）；`.lanyard-clip` 是 28×31px 的金属渐变挂扣，用 `clip-path: polygon(...)` 裁成八边形，内部 `i` 为扣孔。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-819b6a4132"></a>L478–487 | `.lanyard` |  | 8 |
| <a id="u-9e28aa4650"></a>L488–500 | `.lanyard-strap` |  | 9 |
| <a id="u-e103d5ef9d"></a>L501–507 | `.lanyard-strap::after` |  | 5 |
| <a id="u-8009099c37"></a>L508–519 | `.lanyard-clip` |  | 10 |
| <a id="u-4a9e025073"></a>L520–530 | `.lanyard-clip i` |  | 9 |

#### <a id="u-334c5314a2"></a>L532–638 · back face · 第1部分

卡片背面上半部分：`.back` 预先 `rotateY(180deg)`，配合 `.card-face` 的 `backface-visibility: hidden`，只有翻面后才可见；`.back-pattern` 为 135°/45° 交叉细斜纹，`.back::after` 是与正面对应的内缩 7px 金色内框。从上到下依次是挂绳孔 `.back-slot`（宽 37%、高 8.5%，内含条形开槽 `span`）、顶部英文行 `.back-topline`、旋转 45° 成菱形的 150px 徽记 `.back-crest`（`.crest-ring` 内框、反向旋转回正的 64px 金色 `.crest-inner` 字、`.crest-star` 角星）和品牌名 `.back-brand`（23px，`small` 为 7px 英文）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-18913febc6"></a>L533–538 | `.back` |  | 2 |
| <a id="u-e7ee199029"></a>L539–547 | `.back-pattern` |  | 4 |
| <a id="u-1f8d7a7597"></a>L548–557 | `.back::after` |  | 8 |
| <a id="u-c6e252c04a"></a>L558–570 | `.back-slot` |  | 11 |
| <a id="u-3cd02a5ddf"></a>L571–581 | `.back-slot span` |  | 9 |
| <a id="u-f2518e8f1c"></a>L582–591 | `.back-topline` |  | 8 |
| <a id="u-297dda54c1"></a>L592 | `.back-topline i` |  | 2 |
| <a id="u-47f9abcc42"></a>L593–603 | `.back-crest` |  | 9 |
| <a id="u-dde0d24db0"></a>L604–608 | `.crest-ring` |  | 3 |
| <a id="u-1bbec3d8d0"></a>L609–619 | `.crest-inner` |  | 9 |
| <a id="u-4bc47bda91"></a>L620 | `.crest-star` |  | 6 |
| <a id="u-660b05e4fc"></a>L621–631 | `.back-brand` |  | 9 |
| <a id="u-6adc009e22"></a>L632–638 | `.back-brand small` |  | 5 |

#### <a id="u-49b5b0dc3d"></a>L639–680 · back face · 第2部分

卡片背面下半部分：`.back-subline`（卡高 68% 处的 6.5px 说明行）和底部 `.back-bottom` 网格（`auto 1fr`，距底 8%）——序列号牌 `.back-serial`（`strong` 23px）、彩虹渐变的全息防伪条 `.back-holo`（18px 高，内含 AUTHENTIC 字样）、跨整行并两端渐隐的 `.back-barcode`（26px 高）。末尾把 `.back-foil`、`.back-glare` 的默认 opacity 降到 .2，让背面反光比正面弱；因选择器优先级更低，不影响 `body[data-mode="holo"]` 下的 .92/.96。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0980540bf2"></a>L639–648 | `.back-subline` |  | 8 |
| <a id="u-e7939beee6"></a>L649–658 | `.back-bottom` |  | 8 |
| <a id="u-a328abfde7"></a>L659 | `.back-serial small` |  | 4 |
| <a id="u-9d847e845d"></a>L660 | `.back-serial strong` |  | 3 |
| <a id="u-8380fdd0de"></a>L661–668 | `.back-holo` |  | 6 |
| <a id="u-fbc647f00f"></a>L669 | `.back-holo span` |  | 5 |
| <a id="u-07ee4d61a3"></a>L670–678 | `.back-barcode` |  | 7 |
| <a id="u-0c41481f6c"></a>L679 | `.back-foil` |  | 2 |
| <a id="u-5ae5269abd"></a>L680 | `.back-glare` |  | 1 |

#### <a id="u-a936aee35c"></a>L682–718 · stage footer

舞台底部的状态与提示文字：`.state-chip` 贴在舞台左下角（金色左边线、8px 字），其文字由 `index.html` 内联脚本按模式改写；`.drag-hint` 水平居中在舞台底部，显示拖动/双击提示，内含 18px 圆形图标 `.mouse-mark` 和金色分隔点 `.hint-dot`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ae285ad68e"></a>L683–693 | `.state-chip` |  | 9 |
| <a id="u-6fed1da275"></a>L694–707 | `.drag-hint` |  | 12 |
| <a id="u-64d2d91be7"></a>L708–717 | `.mouse-mark` |  | 8 |
| <a id="u-de77580ccc"></a>L718 | `.hint-dot` |  | 1 |

#### <a id="u-98edee795d"></a>L720–829 · information panel · 第1部分

右侧档案面板 `.info-panel` 的主体样式：金色顶边、深色渐变底加 `backdrop-filter: blur(22px)`，用 `clip-path` 切掉右上 20px 斜角，`::before` 画 118px 金色短线，`::after` 输出写死的 `"02"` 大号水印。内部依次是 `.info-topline`、徽章行（金色 `.rarity-badge` / 蓝色 `.stage-badge`）、46px 的 `h1` 主名、`.name-en`、带发光圆点的 `.pool-line`、分隔线 `.info-rule`、两列四格的 `.facts`（用 1px `gap` 透出底色当分隔线）以及磨损块 `.wear-head`（数值 18px、百分比 13px、绿色评级 `b` 靠右）和绿→黄→红渐变的 4px 轨道 `.wear-track`；其中 `.wear-track span` 的宽度写死为 `.83%`，对应示例磨损值。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-218e82ebab"></a>L721–733 | `.info-panel` |  | 10 |
| <a id="u-34a1665874"></a>L734–742 | `.info-panel::before` |  | 7 |
| <a id="u-5060d2cf65"></a>L743–752 | `.info-panel::after` |  | 8 |
| <a id="u-e205ce38a7"></a>L753–762 | `.info-topline` |  | 8 |
| <a id="u-8e594823d1"></a>L763 | `.info-topline span:last-child` |  | 1 |
| <a id="u-8d84af3839"></a>L764 | `.info-badges` |  | 6 |
| <a id="u-9f9ee6da1a"></a>L765–778 | `.rarity-badge, .stage-badge` |  | 12 |
| <a id="u-c408d1116d"></a>L779 | `.rarity-badge i` |  | 2 |
| <a id="u-b24a0cc3c4"></a>L780 | `.rarity-badge small, .stage-badge small` |  | 3 |
| <a id="u-8eedcf8306"></a>L781 | `.stage-badge` |  | 3 |
| <a id="u-4000a354f2"></a>L782–791 | `.info-panel h1` |  | 8 |
| <a id="u-ac5c249899"></a>L792 | `.name-en` |  | 3 |
| <a id="u-8857595637"></a>L793–801 | `.pool-line` |  | 7 |
| <a id="u-e624aa40fb"></a>L802 | `.pool-line i` |  | 5 |
| <a id="u-40af41ece6"></a>L803 | `.info-rule` |  | 3 |
| <a id="u-18c66a763b"></a>L804 | `.facts` |  | 5 |
| <a id="u-f801b15eb9"></a>L805 | `.facts > div` |  | 3 |
| <a id="u-b1b4bd39b4"></a>L806 | `.facts small` |  | 5 |
| <a id="u-5846010d71"></a>L807 | `.facts strong` |  | 5 |
| <a id="u-4779c53c84"></a>L808 | `.wear-block` |  | 1 |
| <a id="u-561c4cc03f"></a>L809 | `.wear-head` |  | 5 |
| <a id="u-2a85328570"></a>L810 | `.wear-head strong` |  | 3 |
| <a id="u-80c0d0ac54"></a>L811 | `.wear-head em` |  | 4 |
| <a id="u-88fc2ad5c7"></a>L812 | `.wear-head b` |  | 4 |
| <a id="u-92fcdfc0a7"></a>L813–820 | `.wear-track` |  | 6 |
| <a id="u-07dabf89cc"></a>L821–829 | `.wear-track span` |  | 7 |

#### <a id="u-9e461374bf"></a>L830–844 · information panel · 第2部分

档案面板的尾部规则：`.wear-track i` 是磨损轨道上的 2×12px 白色发光指针，`left: .83%` 同样写死为示例值（`0.041512 / 5`）；`.wear-range` 是轨道下方两端量程与中间说明的 8px 小字行。`.info-foot` 左右排布「图鉴新点亮」提示 `.unlock-chip`（带金色发光圆点）和灰色说明 `.info-note`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1a39fbe9b5"></a>L830–838 | `.wear-track i` |  | 7 |
| <a id="u-72655e0fe9"></a>L839 | `.wear-range` |  | 7 |
| <a id="u-071a295ec2"></a>L840 | `.wear-range em` |  | 3 |
| <a id="u-49d7f5ddd9"></a>L841 | `.info-foot` |  | 5 |
| <a id="u-4e6e337e38"></a>L842 | `.unlock-chip` |  | 6 |
| <a id="u-6ae1a70124"></a>L843 | `.unlock-chip i` |  | 5 |
| <a id="u-1766d4fb9b"></a>L844 | `.info-note` |  | 3 |

#### <a id="u-110c2c7f9b"></a>L846–892 · bottom view controls · 第1部分

底部控制坞（桌面版）：`.control-dock` 绝对定位 `left: 28px; right: 438px; bottom: 22px`、z-index 14，让按钮组居中在舞台列下方而避开右侧 370px 面板；`.dock-actions` 是圆角 13px 的毛玻璃底座（`backdrop-filter: blur(14px)`）。`.dock-btn` 为最小高度 36px 的透明按钮，含 15px 描边 SVG 图标和快捷键标签 `kbd`；`.dock-btn.active` 是金色高亮态，由 `index.html` 内联脚本按 `?mode=` 切换。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b7158e7344"></a>L847–855 | `.control-dock` |  | 7 |
| <a id="u-2eaf121fe6"></a>L856–866 | `.dock-actions` |  | 9 |
| <a id="u-ad04d97e15"></a>L867–881 | `.dock-btn` |  | 13 |
| <a id="u-d094b8521f"></a>L882 | `.dock-btn svg` |  | 7 |
| <a id="u-0788a05570"></a>L883–890 | `.dock-btn kbd` |  | 6 |
| <a id="u-1062343a58"></a>L891 | `.dock-btn.active` |  | 3 |
| <a id="u-26cce78261"></a>L892 | `.dock-btn.active kbd` |  | 2 |

#### <a id="u-54d8c6b321"></a>L894–994 · bottom view controls · 第2部分

手机版主断点 `@media (max-width: 700px)`：背景换成 `.backdrop-mobile`，顶栏降到 62px 并隐藏 `.result-count`；`.viewer-body` 改为纵向 flex（内边距 `62px 12px 70px`），`.stage` 固定高 476px，卡体 `.rig` 缩到宽 210px 并重设三种模式的姿态——默认与 `back` 同为 `rotateX(5deg) rotateY(-12deg) rotateZ(-1.5deg)`（X/Y 比桌面小，Z 反而比桌面的 -1.2deg 大），`holo` 为 `rotateX(6deg) rotateY(-24deg) rotateZ(-2deg) scale(1.025)`。同时缩小舞台装饰、挂绳、背面各元素与信息面板的字号和间距，隐藏 `.drag-hint`、`.info-panel::after`、`.info-foot`、`.info-note` 和按钮上的 `kbd`。`.control-dock` 改为左右各 12px 的通栏，`.dock-btn` 以 `flex: 1 1 0` 三等分、最小高度 38px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d4c406a4a7"></a>L894–994 | `@media (max-width: 700px)` |  | 78 条子规则 |
| <a id="u-900d5de781"></a>L895 | `.backdrop-desktop` | `@media (max-width: 700px)` | 1 |
| <a id="u-e7dd354b30"></a>L896 | `.backdrop-mobile` | `@media (max-width: 700px)` | 2 |
| <a id="u-8e00291b48"></a>L897 | `.viewer-head` | `@media (max-width: 700px)` | 2 |
| <a id="u-7a0fe9d25b"></a>L898 | `.viewer-head::before` | `@media (max-width: 700px)` | 1 |
| <a id="u-a35595b3ec"></a>L899 | `.back-link` | `@media (max-width: 700px)` | 4 |
| <a id="u-41b17824c1"></a>L900 | `.back-link .back-chevron` | `@media (max-width: 700px)` | 1 |
| <a id="u-00988fa157"></a>L901 | `.head-center` | `@media (max-width: 700px)` | 1 |
| <a id="u-346ac71b84"></a>L902 | `.head-kicker` | `@media (max-width: 700px)` | 2 |
| <a id="u-c7ce96a05d"></a>L903 | `.head-center strong` | `@media (max-width: 700px)` | 2 |
| <a id="u-6c1294f913"></a>L904 | `.result-count` | `@media (max-width: 700px)` | 1 |
| <a id="u-cc6c5b2778"></a>L905 | `.close-button` | `@media (max-width: 700px)` | 3 |
| <a id="u-53de8a80e2"></a>L906–911 | `.viewer-body` | `@media (max-width: 700px)` | 4 |
| <a id="u-290fe9bebb"></a>L912–916 | `.stage` | `@media (max-width: 700px)` | 3 |
| <a id="u-7b71f9fed5"></a>L917 | `.stage-serial` | `@media (max-width: 700px)` | 2 |
| <a id="u-5296612545"></a>L918 | `.stage-halo` | `@media (max-width: 700px)` | 2 |
| <a id="u-077273af67"></a>L919 | `.stage-ring.ring-one` | `@media (max-width: 700px)` | 3 |
| <a id="u-3d4a44f54c"></a>L920 | `.stage-ring.ring-two` | `@media (max-width: 700px)` | 3 |
| <a id="u-02944fac7a"></a>L921 | `.stage-beam` | `@media (max-width: 700px)` | 2 |
| <a id="u-94d0e7ff83"></a>L922 | `.datum` | `@media (max-width: 700px)` | 1 |
| <a id="u-b1b480bc37"></a>L923 | `.floor-shadow` | `@media (max-width: 700px)` | 3 |
| <a id="u-05801a7d70"></a>L924–927 | `.rig` | `@media (max-width: 700px)` | 2 |
| <a id="u-1ae84c2fa9"></a>L928 | `body[data-mode="back"] .rig` | `@media (max-width: 700px)` | 1 |
| <a id="u-cba27db40d"></a>L929 | `body[data-mode="holo"] .rig` | `@media (max-width: 700px)` | 1 |
| <a id="u-413ebd0d35"></a>L930 | `.card-face` | `@media (max-width: 700px)` | 1 |
| <a id="u-5a9cf57690"></a>L931 | `.front-rim` | `@media (max-width: 700px)` | 2 |
| <a id="u-b0b248cf2d"></a>L932 | `.front-mark` | `@media (max-width: 700px)` | 5 |
| <a id="u-9abe9885a5"></a>L933 | `.lanyard` | `@media (max-width: 700px)` | 3 |
| <a id="u-97d79e491c"></a>L934 | `.lanyard-strap` | `@media (max-width: 700px)` | 2 |
| <a id="u-bf7240d5ff"></a>L935 | `.lanyard-clip` | `@media (max-width: 700px)` | 2 |
| <a id="u-3f5deaba57"></a>L936 | `.lanyard-clip i` | `@media (max-width: 700px)` | 3 |
| <a id="u-15bd364a3f"></a>L937 | `.back-slot` | `@media (max-width: 700px)` | 3 |
| <a id="u-5bdb6ddcbf"></a>L938 | `.back-topline` | `@media (max-width: 700px)` | 3 |
| <a id="u-77fcc56fd1"></a>L939 | `.back-crest` | `@media (max-width: 700px)` | 3 |
| <a id="u-586a1926bb"></a>L940 | `.crest-inner` | `@media (max-width: 700px)` | 1 |
| <a id="u-778beac94f"></a>L941 | `.crest-star` | `@media (max-width: 700px)` | 3 |
| <a id="u-cf72315d8e"></a>L942 | `.back-brand` | `@media (max-width: 700px)` | 3 |
| <a id="u-6a6c0c699f"></a>L943 | `.back-brand small` | `@media (max-width: 700px)` | 3 |
| <a id="u-c07bfab4ab"></a>L944 | `.back-subline` | `@media (max-width: 700px)` | 3 |
| <a id="u-6d0fef34f6"></a>L945 | `.back-bottom` | `@media (max-width: 700px)` | 4 |
| <a id="u-cd0b77b6f0"></a>L946 | `.back-serial small` | `@media (max-width: 700px)` | 1 |
| <a id="u-5702979e82"></a>L947 | `.back-serial strong` | `@media (max-width: 700px)` | 1 |
| <a id="u-ab79f3535c"></a>L948 | `.back-holo` | `@media (max-width: 700px)` | 1 |
| <a id="u-77350124d7"></a>L949 | `.back-holo span` | `@media (max-width: 700px)` | 2 |
| <a id="u-498b3bc9ac"></a>L950 | `.back-barcode` | `@media (max-width: 700px)` | 1 |
| <a id="u-f1fd46f5fc"></a>L951 | `.state-chip` | `@media (max-width: 700px)` | 4 |
| <a id="u-d74d64836d"></a>L952 | `.drag-hint` | `@media (max-width: 700px)` | 1 |
| <a id="u-fe49ea8736"></a>L953–958 | `.info-panel` | `@media (max-width: 700px)` | 4 |
| <a id="u-5bcfe4b936"></a>L959 | `.info-panel::before` | `@media (max-width: 700px)` | 1 |
| <a id="u-74b3fc91bb"></a>L960 | `.info-panel::after` | `@media (max-width: 700px)` | 1 |
| <a id="u-82f13eac89"></a>L961 | `.info-topline` | `@media (max-width: 700px)` | 2 |
| <a id="u-d8e3502105"></a>L962 | `.info-badges` | `@media (max-width: 700px)` | 2 |
| <a id="u-c06ec1b162"></a>L963 | `.rarity-badge, .stage-badge` | `@media (max-width: 700px)` | 3 |
| <a id="u-6df79ab9cd"></a>L964 | `.rarity-badge small, .stage-badge small` | `@media (max-width: 700px)` | 1 |
| <a id="u-d4f777a529"></a>L965 | `.info-panel h1` | `@media (max-width: 700px)` | 2 |
| <a id="u-a3aa224918"></a>L966 | `.name-en` | `@media (max-width: 700px)` | 2 |
| <a id="u-e2d4c5f339"></a>L967 | `.pool-line` | `@media (max-width: 700px)` | 3 |
| <a id="u-29461a160a"></a>L968 | `.pool-line i` | `@media (max-width: 700px)` | 2 |
| <a id="u-75ee0ccbb9"></a>L969 | `.info-rule` | `@media (max-width: 700px)` | 1 |
| <a id="u-3f60220854"></a>L970 | `.facts > div` | `@media (max-width: 700px)` | 2 |
| <a id="u-bfec41151a"></a>L971 | `.facts small` | `@media (max-width: 700px)` | 3 |
| <a id="u-a05fdae745"></a>L972 | `.facts strong` | `@media (max-width: 700px)` | 1 |
| <a id="u-e9dca4d9a5"></a>L973 | `.wear-block` | `@media (max-width: 700px)` | 1 |
| <a id="u-0cfb0d221d"></a>L974 | `.wear-head` | `@media (max-width: 700px)` | 2 |
| <a id="u-269af66816"></a>L975 | `.wear-head strong` | `@media (max-width: 700px)` | 1 |
| <a id="u-e28bb41ac5"></a>L976 | `.wear-head em` | `@media (max-width: 700px)` | 1 |
| <a id="u-e30ae21cbe"></a>L977 | `.wear-head b` | `@media (max-width: 700px)` | 1 |
| <a id="u-56cf6368b8"></a>L978 | `.wear-track` | `@media (max-width: 700px)` | 2 |
| <a id="u-b94d52beef"></a>L979 | `.wear-track i` | `@media (max-width: 700px)` | 2 |
| <a id="u-2a90fff48d"></a>L980 | `.wear-range` | `@media (max-width: 700px)` | 3 |
| <a id="u-dcce07a9b2"></a>L981 | `.wear-range em` | `@media (max-width: 700px)` | 1 |
| <a id="u-df035eb244"></a>L982 | `.info-foot` | `@media (max-width: 700px)` | 1 |
| <a id="u-1589f8757c"></a>L983 | `.unlock-chip` | `@media (max-width: 700px)` | 1 |
| <a id="u-000602d00d"></a>L984 | `.info-note` | `@media (max-width: 700px)` | 1 |
| <a id="u-08f897ea66"></a>L985–989 | `.control-dock` | `@media (max-width: 700px)` | 3 |
| <a id="u-0f86a26e93"></a>L990 | `.dock-actions` | `@media (max-width: 700px)` | 4 |
| <a id="u-dc6dd11820"></a>L991 | `.dock-btn` | `@media (max-width: 700px)` | 6 |
| <a id="u-6e301a76db"></a>L992 | `.dock-btn svg` | `@media (max-width: 700px)` | 2 |
| <a id="u-15c326a5d5"></a>L993 | `.dock-btn kbd` | `@media (max-width: 700px)` | 1 |

#### <a id="u-c9d1e98068"></a>L996–1021 · bottom view controls · 第3部分

追加的第二个 `@media (max-width: 700px)` 块，写在后面用来覆盖上一块并补齐手机版正面字号：挂绳再缩小（`top: -46px`、28×50px），正面文字按 README 的 v6 手机规格设置——主名 17px、阶段 3.2px、英文副标 3.6px、序列号 8px、条码高 9px、`.front-topline` 3.7px、`.front-limit` 2.2px。另外隐藏 `.pool-line` 和 `.info-rule`，把 `.facts > div` 的最小高度降到 32px；这里给 `.info-foot` 设的 `margin-top: 8px` 实际无效，因为上一块已将其 `display: none`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-48e01d7fb7"></a>L996–1021 | `@media (max-width: 700px)` |  | 24 条子规则 |
| <a id="u-468b0dd19e"></a>L997 | `.lanyard` | `@media (max-width: 700px)` | 3 |
| <a id="u-2e431fc212"></a>L998 | `.lanyard-strap` | `@media (max-width: 700px)` | 2 |
| <a id="u-e4d31f358e"></a>L999 | `.lanyard-clip` | `@media (max-width: 700px)` | 2 |
| <a id="u-389cf8e006"></a>L1000 | `.lanyard-clip i` | `@media (max-width: 700px)` | 3 |
| <a id="u-7c679195aa"></a>L1001 | `.front-topline` | `@media (max-width: 700px)` | 5 |
| <a id="u-86086ae283"></a>L1002 | `.front-side-title` | `@media (max-width: 700px)` | 3 |
| <a id="u-238ea586ea"></a>L1003 | `.front-emblem` | `@media (max-width: 700px)` | 2 |
| <a id="u-68104276a1"></a>L1004 | `.front-rarity` | `@media (max-width: 700px)` | 5 |
| <a id="u-0ec3bd12e9"></a>L1005 | `.front-rarity span` | `@media (max-width: 700px)` | 1 |
| <a id="u-68c65727c3"></a>L1006 | `.front-titleplate` | `@media (max-width: 700px)` | 2 |
| <a id="u-e13d410f2f"></a>L1007 | `.front-stage` | `@media (max-width: 700px)` | 2 |
| <a id="u-726627bf3c"></a>L1008 | `.front-stage i` | `@media (max-width: 700px)` | 2 |
| <a id="u-fd46a53983"></a>L1009 | `.front-titleplate strong` | `@media (max-width: 700px)` | 2 |
| <a id="u-5bad3f985b"></a>L1010 | `.front-name-en` | `@media (max-width: 700px)` | 3 |
| <a id="u-038c062969"></a>L1011 | `.front-footer` | `@media (max-width: 700px)` | 5 |
| <a id="u-e2328f1c37"></a>L1012 | `.front-serial small` | `@media (max-width: 700px)` | 1 |
| <a id="u-5c48daf5c7"></a>L1013 | `.front-serial b` | `@media (max-width: 700px)` | 1 |
| <a id="u-e4b8894fc5"></a>L1014 | `.front-barcode` | `@media (max-width: 700px)` | 1 |
| <a id="u-93f3b80b3a"></a>L1015 | `.front-limit` | `@media (max-width: 700px)` | 1 |
| <a id="u-eff171dd3c"></a>L1016 | `.pool-line` | `@media (max-width: 700px)` | 1 |
| <a id="u-e1ee41a6f9"></a>L1017 | `.info-rule` | `@media (max-width: 700px)` | 1 |
| <a id="u-9132546391"></a>L1018 | `.facts > div` | `@media (max-width: 700px)` | 2 |
| <a id="u-d2ba4319fb"></a>L1019 | `.info-foot` | `@media (max-width: 700px)` | 1 |
| <a id="u-fde2aada77"></a>L1020 | `.info-note` | `@media (max-width: 700px)` | 1 |

### `design/card3d/index.html` <a id="f-2820f42f84"></a>

> 「通行证 3D 检视」v6 视觉提案的静态原型页，只引用同目录 `./viewer.css` 和 `./assets/` 下的样例图（`backdrop-desktop.png`、`backdrop-mobile.png`、`amiya_hd.webp`），所有文案与数值（AMIYA、NO. 0001、磨损 `0.041512`）均为写死的示例。页尾内联脚本只读取 URL 参数 `?mode=front\|back\|holo` 来切换 `body[data-mode]`、标题小字、状态角标和底部按钮高亮，用于截出 `card3d-v6-*.png` 三种状态图；没有任何拖动/翻面/点击事件，也不被 `server/ui` 或线上前端引用（正式实现在 `public/_v024/minigames/pass/card-viewer.js`）。

- 类型 html · 169 行 · 7,900 字节 · blob `03edca177e` · 解析：parse5 · 索引单元 29
- 被引用：[`design/card3d/README.md`](07-design-data.md#f-dad68a20dc)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`design/card3d/viewer.css`](#f-2e05c654fb)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-ab6b02d7c8"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-6caffe6e48"></a>L2 | 结构 | `<html>` |  |
| <a id="u-11cc1f1ce3"></a>L3 | 结构 | `<head>` |  |
| <a id="u-ac8fbc9afd"></a>L4 | head | `meta charset=UTF-8` |  |
| <a id="u-b53b352ba5"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1` |  |
| <a id="u-fe42012759"></a>L6 | head | `title: 通行证 3D 检视 · 视觉提案` |  |
| <a id="u-cfbcc64217"></a>L7 | head | `link[rel=stylesheet] ./viewer.css` |  |
| <a id="u-7dd66940bf"></a>L8 | 结构 | `</head>` |  |
| <a id="u-22b7dde83b"></a>L9 | 结构 | `<body>` |  |
| <a id="u-df318a5262"></a>L10–149 | 区块 | `div.viewer` | 整个原型页的根容器（全屏 `100vw×100vh`）：最底下是两张开盒页截图 `./assets/backdrop-desktop.png` 与 `./assets/backdrop-mobile.png`（按 700px 断点二选一）以及 `.backdrop-tint`、`.grain` 两层遮罩，其上依次是顶栏 `header.viewer-head`、主体 `main.viewer-body` 和底部 `footer.control-dock`。内容全部静态写死，只有内联脚本会改其中 `#modeLabel`、`#stateChip` 的文字和 `.dock-btn` 的 `active` 类。 |
| <a id="u-47672affa5"></a>L16–28 | 区块 | ↳ `header.viewer-head` | 顶栏区域：左侧返回按钮 `.back-link`（文案「开盒结果」，`aria-label` 为「返回开盒结果」），中间是金色小字 `#modeLabel`（默认 `3D INSPECTION · 3D 检视`，由内联脚本按模式改写）和标题「通行证检视」，右侧是写死的结果序号 `02 / 10` 与关闭按钮 `.close-button`。两个按钮在原型里都没有绑定事件。 |
| <a id="u-0dd0e4f4ab"></a>L21 | 区块 | 　↳ `span#modeLabel.head-kicker` | 文本「3D INSPECTION · 3D 检视」 |
| <a id="u-421f542b54"></a>L30–131 | 区块 | ↳ `main.viewer-body` | 主体内容区，桌面上是两列：左侧 3D 舞台 `section.stage`，右侧 370px 档案面板 `aside.info-panel`；视口 ≤700px 时由 `viewer.css` 改成上下堆叠。没有脚本直接操作这一层。 |
| <a id="u-c4af95f123"></a>L31–99 | 区块 | 　↳ `section.stage` | 3D 舞台区域（`aria-label`「可旋转的通行证 3D 检视」）：背景装饰层（`0001` 序列号水印、光晕、两圈环、光带、四角 `.datum`、地面阴影）之上是卡体 `.rig`，内含挂绳 `.lanyard`、厚度层 `.card-edge` 和 `.pass-card` 的正反两面。正面 `.card-face.front` 用 `./assets/amiya_hd.webp` 立绘，写死 AMIYA / 传说 / 精英二阶段 E2 / NO. 0001；背面 `.card-face.back` 含挂绳孔、「缘」字徽记、「缘缘庄通行证」品牌名、序列号牌、AUTHENTIC 全息条和条码。底部有状态角标 `#stateChip`（脚本改写）和拖动提示 `.drag-hint`；卡片姿态只由 `body[data-mode]` 的 CSS 决定，页面里没有实现拖动旋转或双击翻面的脚本。 |
| <a id="u-98b252d6ce"></a>L97 | 区块 | 　　↳ `div#stateChip.state-chip` | 文本「FRONT / 正面」 |
| <a id="u-b2dd6ecf0e"></a>L101–130 | 区块 | 　↳ `aside.info-panel` | 右侧「通行证档案」信息面板，全部为写死的示例数据：顶行 `CARD FILE / 通行证档案` 与 `NO. 0001`，品质徽章「传说 LEGENDARY」与阶段徽章「精二 E2」，主名 `AMIYA`、副标 `RHODES ISLAND`、卡池行「混盒池 · 缘起，一次相遇」。下方 `.facts` 四格为卡池、盘/盒、阶段、钢印；`.wear-block` 展示磨损值 `0.041512`、百分比 `0.83%`、评级「接近全新」和量程 `0.000001`–`5.000000`；`.info-foot` 是「图鉴新点亮」标记与入口说明。没有脚本向它填充数据。 |
| <a id="u-22dc02ff9f"></a>L133–148 | 区块 | ↳ `footer.control-dock` | 底部控制坞：三个 `.dock-btn` 按钮，`data-action` 分别为 `flip`（「翻转」，带快捷键标签 `F`）、`holo`（「对光检视」）、`share`（「分享」），各带一个内联 SVG 图标。原型中没有点击监听，仅由内联脚本根据 `?mode=` 给 `flip` 或 `holo` 按钮加 `active` 高亮。 |
| <a id="u-644eaf2e21"></a>L151–167 | script | `script (inline)` | 页面唯一的脚本，用来让同一份 HTML 截出三种状态：读取 URL 的 `?mode=`（`front`/`back`/`holo`，缺省 `front`），写入 `document.body.dataset.mode` 触发 `viewer.css` 的翻面/对光样式，并同步改写 `#modeLabel`、`#stateChip` 文案和 `.dock-btn` 的 `active` 类。只在加载时执行一次，不注册任何事件、不发请求、不读写 storage。 |
| <a id="u-34bc210763"></a>L168 | 结构 | `</body>` |  |
| <a id="u-1cf3849d8e"></a>L169 | 结构 | `</html>` |  |

**内联脚本**

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b5316d10b7"></a>L152 | const | ↳ `params` | 当前页面查询串的 `URLSearchParams` 对象，脚本只从中读取 `mode` 这一个参数。 |  |
| <a id="u-e2acc0c917"></a>L153 | const | ↳ `mode` | 当前展示模式字符串，取 `params.get('mode')`，缺省为 `'front'`；预期取值 `front` / `back` / `holo`。未做白名单校验：未知值会原样写入 `data-mode`（CSS 无匹配规则，外观等同正面），文案则回退到 `labels.front`。 |  |
| <a id="u-76a872ecc8"></a>L154 | 语句 | ↳ `document.body.dataset.mode =` | 把 `mode` 写到 `<body>` 的 `data-mode` 属性上（覆盖 HTML 里默认的 `data-mode="front"`），由此命中 `viewer.css` 中 `body[data-mode="back"]`（`.pass-card` 翻转 180°）和 `body[data-mode="holo"]`（卡体侧转放大、箔面与高光增强）等规则。 |  |
| <a id="u-7d1670d57e"></a>L155–159 | const | ↳ `labels` 键：`front` `back` `holo` | 模式到文案的映射表，键为 `front` / `back` / `holo`，值是 `[顶栏小字, 舞台状态角标]` 二元组，例如 `back` 对应 `['REVERSE SIDE · 背面检视', 'REVERSE / 背面']`。只在这个原型页使用。 |  |
| <a id="u-4e5fcdbea7"></a>L160 | const | ↳ `[kicker, chip]` | 从 `labels[mode]` 解构出当前模式的两段文案 `kicker`（顶栏小字）和 `chip`（状态角标）；`mode` 不在表中时回退到 `labels.front`。 |  |
| <a id="u-38599d139f"></a>L161 | 语句 | ↳ `document.querySelector('#modeLabel').textContent =` | 把 `kicker` 写入顶栏 `#modeLabel`（`.head-kicker`）的 `textContent`，替换 HTML 中默认的 `3D INSPECTION · 3D 检视`。 |  |
| <a id="u-9d484b8b00"></a>L162 | 语句 | ↳ `document.querySelector('#stateChip').textContent =` | 把 `chip` 写入舞台左下角 `#stateChip`（`.state-chip`）的 `textContent`，替换默认的 `FRONT / 正面`。 |  |
| <a id="u-de55aae6c6"></a>L163–166 | 语句 | ↳ `document.querySelectorAll('.dock-btn').forEach(fn)` | 遍历底部三个 `.dock-btn`，用 `classList.toggle('active', active)` 设置高亮：`mode === 'back'` 时点亮 `data-action="flip"` 的按钮，`mode === 'holo'` 时点亮 `data-action="holo"` 的按钮，其余（包括 `share` 和 `front` 模式下的全部按钮）一律移除 `active`。 |  |
| <a id="u-76f4a825f0"></a>L163–166 | 回调 | 　↳ `document.querySelectorAll('.dock-btn').forEach(fn) callback(button)` | （与所在语句同范围，说明见其上级） |  |

### `design/card3d/viewer.css` <a id="f-2e05c654fb"></a>

> （与 `design/card3d-all/viewer.css` 内容完全相同的副本。）3D 检视原型的全部样式（与 `design/card3d/viewer.css` 内容完全相同，是从那里复制来的 v6 卡面 CSS 源）：定义配色变量、虚化背景、顶栏、3D 舞台装饰、卡体 `.rig`/`.pass-card` 的正反面、挂绳、右侧信息面板、底部控制坞，以及 `@media (max-width: 700px)` 的手机版。三种展示状态完全靠 `body[data-mode="front\|back\|holo"]` 选择器切换。在 `design/card3d-all/` 里它被 `render.html`、`render-local.html`、`render-print.html`、`render-print-sheet.html` 作为卡面基础样式加载（再叠加 `render.css`），供批量渲染 784 张卡面使用。

- 类型 css · 1,021 行 · 33,463 字节 · blob `42fdcad205` · 解析：postcss · 索引单元 268
- 被引用：[`design/card3d/README.md`](07-design-data.md#f-dad68a20dc)、[`design/card3d/index.html`](#f-2820f42f84)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 内容完全相同的副本：[`design/card3d-all/viewer.css`](#f-5f1175c25a)

#### <a id="u-3a6021f316"></a>L1–22 · (文件开头)

`:root` 设计令牌与全局重置：定义 `--ink`(#05070c)、`--paper`、`--gold`(#f2c84b)、`--gold-soft`、`--holo` 等颜色变量和中英文字体栈（全文件实际只用到 `--ink`、`--paper`、`--gold`、`--gold-soft`，其余如 `--navy`、`--panel`、`--holo-pink` 未被引用）。`html, body` 撑满并 `overflow: hidden`，`.viewer` 为 `100vw×100vh` 的根容器并用 `isolation: isolate` 建立独立层叠上下文。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-44c262ce46"></a>L1–17 | `:root` |  | 15 |
| <a id="u-e91c6f36f1"></a>L19 | `*` |  | 1 |
| <a id="u-02225de17d"></a>L20 | `html, body` |  | 6 |
| <a id="u-eb554b6698"></a>L21 | `button` |  | 2 |
| <a id="u-1adad28030"></a>L22 | `.viewer` |  | 5 |

#### <a id="u-83aef5cde6"></a>L24–58 · blurred in-game draw page behind the viewer

检视层背后的「虚化游戏页」背景：`.backdrop` 是开盒页截图，向外溢出 34px 并加 `blur(17px) brightness(.28) saturate(.72)` 与 `scale(1.04)` 以避免模糊边缘露底；`.backdrop-mobile` 默认隐藏（≤700px 时与 `.backdrop-desktop` 互换）。`.backdrop-tint`（z-index 1）用三层渐变做上下压暗和四周暗角，`.grain`（z-index 2）用两层 4px/7px 的点状 `radial-gradient` 加 `mix-blend-mode: soft-light` 做胶片颗粒。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c48f44c6ec"></a>L25–34 | `.backdrop` |  | 8 |
| <a id="u-15d57134f8"></a>L35 | `.backdrop-mobile` |  | 1 |
| <a id="u-637e8355f8"></a>L36–45 | `.backdrop-tint` |  | 5 |
| <a id="u-d33cdea22d"></a>L46–58 | `.grain` |  | 9 |

#### <a id="u-20e4d798c6"></a>L60–127 · header

顶栏 `.viewer-head` 的样式：绝对定位在顶部、高 84px、z-index 12，`::before` 向下多延伸 50px 画一条渐隐的黑色遮罩。包含左侧胶囊返回键 `.back-link`（金色 `.back-chevron`、`backdrop-filter: blur(12px)`）、用 `translate(-50%, -50%)` 绝对居中的 `.head-center`（金色小字 `.head-kicker` + 标题）、右侧 `.result-count` 计数和 38px 圆形 `.close-button`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c3a39f4281"></a>L61–73 | `.viewer-head` |  | 11 |
| <a id="u-ad0e7585d9"></a>L74–81 | `.viewer-head::before` |  | 6 |
| <a id="u-8207d0d4db"></a>L82–96 | `.back-link` |  | 13 |
| <a id="u-7b7cf3daca"></a>L97 | `.back-link .back-chevron` |  | 4 |
| <a id="u-15a3547a71"></a>L98–109 | `.head-center` |  | 10 |
| <a id="u-3876db453d"></a>L110 | `.head-kicker` |  | 3 |
| <a id="u-cd5f0200f6"></a>L111 | `.head-center strong` |  | 4 |
| <a id="u-2d7fa48a33"></a>L112 | `.head-right` |  | 3 |
| <a id="u-94f75f68bf"></a>L113 | `.result-count` |  | 3 |
| <a id="u-0b2b7fe11f"></a>L114 | `.result-count i` |  | 3 |
| <a id="u-942f0c6622"></a>L115–127 | `.close-button` |  | 11 |

#### <a id="u-00bbd85c10"></a>L129–226 · layout

主体布局与舞台装饰：`.viewer-body` 是铺满的两列网格 `minmax(0, 1fr) 370px`，内边距 `84px 48px 92px 28px` 为顶栏和底部控制坞留位；`.stage` 设 `perspective: 1500px`、`perspective-origin: 50% 45%` 并居中卡体。其余都是 `pointer-events: none` 的纯装饰层：超大序列号水印 `.stage-serial`（`clamp(220px, 22vw, 380px)`、3.5% 透明度）、760px 光晕 `.stage-halo`、两圈倾斜椭圆 `.stage-ring`（`.ring-two` 为虚线）、斜向光带 `.stage-beam`、用 `i::before/::after` 画的四角十字标 `.datum`、椭圆地面阴影 `.floor-shadow`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b49612c503"></a>L130–138 | `.viewer-body` |  | 7 |
| <a id="u-c6e9884880"></a>L139–147 | `.stage` |  | 7 |
| <a id="u-8ad409f7e4"></a>L148–159 | `.stage-serial` |  | 10 |
| <a id="u-f9fe320787"></a>L160–173 | `.stage-halo` |  | 10 |
| <a id="u-418dbd8298"></a>L174–185 | `.stage-ring` |  | 10 |
| <a id="u-c19371d024"></a>L186 | `.stage-ring.ring-one` |  | 1 |
| <a id="u-0d7cd70bdf"></a>L187 | `.stage-ring.ring-two` |  | 6 |
| <a id="u-a8e2a99bc6"></a>L188–198 | `.stage-beam` |  | 9 |
| <a id="u-fd361c7f16"></a>L199–205 | `.datum` |  | 5 |
| <a id="u-c64a1cdc86"></a>L206 | `.datum i` |  | 3 |
| <a id="u-425d12148f"></a>L207 | `.datum i::before, .datum i::after` |  | 3 |
| <a id="u-7009ee5bc7"></a>L208 | `.datum i::before` |  | 4 |
| <a id="u-e0752e6832"></a>L209 | `.datum i::after` |  | 4 |
| <a id="u-69652f7467"></a>L210 | `.datum i:nth-child(1)` |  | 2 |
| <a id="u-ba054b0e1f"></a>L211 | `.datum i:nth-child(2)` |  | 2 |
| <a id="u-f0c9910b00"></a>L212 | `.datum i:nth-child(3)` |  | 2 |
| <a id="u-d63bc51704"></a>L213 | `.datum i:nth-child(4)` |  | 2 |
| <a id="u-ec75117002"></a>L214–226 | `.floor-shadow` |  | 11 |

#### <a id="u-3589c881ae"></a>L228–328 · card rig · 第1部分

3D 卡体骨架与正面底层：`.rig` 宽 350px、`aspect-ratio: .5`（1:2 卡形）、`preserve-3d`，默认姿态 `rotateX(6deg) rotateY(-14deg) rotateZ(-1.2deg)`，过渡 .48s；`body[data-mode="back"] .pass-card` 加 `rotateY(180deg)` 实现翻面，`body[data-mode="holo"] .rig` 转到 `rotateY(-27deg)` 并 `scale(1.035)`。`.card-edge` 用 `translateZ(-14px) translate(6px, 7px)` 的深色块伪造卡片厚度，`.card-face` 设 `backface-visibility: hidden`。正面依次叠 `.front-bg`（蓝色径向+线性渐变）、`.front-grid`（29px 网格带遮罩渐隐）、`.front-emblem`（164px 的 RI 水印）、`.front-hero`（宽 215% 的方形立绘容器，`top: -6%`）和 `.front-veil`（底部 24% 的渐黑层，叠加 `backdrop-filter: blur(22px) saturate(.25) brightness(.42)`，底端落到纯黑 `#03070c`）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-35ec47ddf4"></a>L229–238 | `.rig` |  | 8 |
| <a id="u-4398023fed"></a>L239 | `body[data-mode="back"] .rig` |  | 1 |
| <a id="u-2bea0f9c1e"></a>L240 | `body[data-mode="back"] .pass-card` |  | 1 |
| <a id="u-e3263dc695"></a>L241 | `body[data-mode="holo"] .rig` |  | 1 |
| <a id="u-17c192b1a0"></a>L242–250 | `.card-edge` |  | 7 |
| <a id="u-7e75f16121"></a>L251–257 | `.pass-card` |  | 5 |
| <a id="u-f0ef5fea55"></a>L258–267 | `.card-face` |  | 8 |
| <a id="u-2a65055f80"></a>L268 | `.front` |  | 1 |
| <a id="u-f75bc94ce3"></a>L269–275 | `.front-bg` |  | 3 |
| <a id="u-bbb0f0c8af"></a>L276–286 | `.front-grid` |  | 7 |
| <a id="u-e5c3026a75"></a>L287–297 | `.front-emblem` |  | 9 |
| <a id="u-7d7b932b7c"></a>L298–307 | `.front-hero` |  | 8 |
| <a id="u-769a13b290"></a>L308–314 | `.front-hero img` |  | 5 |
| <a id="u-666fd4d740"></a>L315–328 | `.front-veil` |  | 12 |

#### <a id="u-59d8496e61"></a>L329–435 · card rig · 第2部分

卡面正面的文字层：顶部 `.front-topline`（6px 字、左右分列）、左侧竖排 `.front-side-title`（`writing-mode: vertical-rl` 再 `rotate(180deg)`）、右上金边品质牌 `.front-rarity`、从卡高 80% 起到底的透明标字区 `.front-titleplate`（阶段行 `.front-stage` 6px、主名 `strong` 27px、英文副标 `.front-name-en` 5.5px）。底部 `.front-footer` 是 `auto 1fr` 两列网格：序列号 `.front-serial`（13px）、用 `repeating-linear-gradient` 画出并向右渐隐的 `.front-barcode`（14px 高）、跨整行的 3.5px 小字 `.front-limit`。这些类同时被 `design/card3d-all/render.js` 生成的批量卡面复用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-16b8bc2ac3"></a>L329–342 | `.front-topline` |  | 12 |
| <a id="u-e16bd6f98d"></a>L343 | `.front-topline i` |  | 2 |
| <a id="u-4318a8851d"></a>L344–355 | `.front-side-title` |  | 10 |
| <a id="u-0733726fc4"></a>L356–373 | `.front-rarity` |  | 16 |
| <a id="u-7ab2f39c4b"></a>L374 | `.front-rarity span` |  | 1 |
| <a id="u-4ea5081e23"></a>L375–385 | `.front-titleplate` |  | 9 |
| <a id="u-27ca675d8c"></a>L386 | `.front-titleplate > *` |  | 2 |
| <a id="u-25c046bc5a"></a>L387–394 | `.front-stage` |  | 6 |
| <a id="u-34365304cc"></a>L395–401 | `.front-stage i` |  | 5 |
| <a id="u-5cfcb52058"></a>L402–411 | `.front-titleplate strong` |  | 8 |
| <a id="u-ab761bb182"></a>L412 | `.front-name-en` |  | 5 |
| <a id="u-72c75a741a"></a>L413–424 | `.front-footer` |  | 10 |
| <a id="u-0e2996819c"></a>L425 | `.front-serial small` |  | 4 |
| <a id="u-da088cff23"></a>L426 | `.front-serial b` |  | 3 |
| <a id="u-d1499ddd8d"></a>L427–433 | `.front-barcode` |  | 5 |
| <a id="u-b7e16a5c7c"></a>L434 | `.front-limit` |  | 4 |
| <a id="u-2d2781cc9d"></a>L435 | `.front-limit i` |  | 2 |

#### <a id="u-266a89e112"></a>L436–475 · card rig · 第3部分

卡面边框与反光材质：`.front-rim` 是内缩 7px 的金色细内框（z-index 8），`.front-mark` 被 `display: none` 停用；`.foil, .back-foil` 是线性+锥形渐变的全息箔层（`mix-blend-mode: screen`，默认 opacity .42），`.glare, .back-glare` 是 `inset: -15% -25%`、比卡面大一圈的斜向高光带（默认 .46）。`body[data-mode="holo"]` 时两者分别提到 .92 和 .96，并给 `.stage-halo` 加 `brightness(1.3)`。`.front .glare` 额外加遮罩，在高光层自身高度的 62%–80% 处渐隐（该层上下各外扩 15%，折算约为卡高 66%–89%），作用是减弱而不是完全避开底部标字区（从卡高 80% 起）上的高光。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-dde205fefc"></a>L436–444 | `.front-rim` |  | 7 |
| <a id="u-8ff48d814a"></a>L445 | `.front-mark` |  | 1 |
| <a id="u-63a4046c42"></a>L446–457 | `.foil, .back-foil` |  | 8 |
| <a id="u-a6cf301240"></a>L458–468 | `.glare, .back-glare` |  | 9 |
| <a id="u-bef7c05227"></a>L469 | `body[data-mode="holo"] .foil, body[data-mode="holo"] .back-foil` |  | 1 |
| <a id="u-24a70e57eb"></a>L470 | `body[data-mode="holo"] .glare, body[data-mode="holo"] .back-glare` |  | 1 |
| <a id="u-9372dfc7cd"></a>L471–474 | `.front .glare` |  | 2 |
| <a id="u-87be9fb792"></a>L475 | `body[data-mode="holo"] .stage-halo` |  | 1 |

#### <a id="u-92ebf64a97"></a>L477–530 · lanyard

卡片上方挂绳的样式：`.lanyard` 位于卡顶上方 88px、`z-index: -2` 且 `translateZ(-18px)` 放在卡体后面；`.lanyard-strap` 是 25×74px 的深色织带（斜纹 `repeating-linear-gradient`，`::after` 画两条金色虚线缝线）；`.lanyard-clip` 是 28×31px 的金属渐变挂扣，用 `clip-path: polygon(...)` 裁成八边形，内部 `i` 为扣孔。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c44149e0ec"></a>L478–487 | `.lanyard` |  | 8 |
| <a id="u-b128b7a684"></a>L488–500 | `.lanyard-strap` |  | 9 |
| <a id="u-c1ec1d7c77"></a>L501–507 | `.lanyard-strap::after` |  | 5 |
| <a id="u-9f4debe10c"></a>L508–519 | `.lanyard-clip` |  | 10 |
| <a id="u-7760f7bcff"></a>L520–530 | `.lanyard-clip i` |  | 9 |

#### <a id="u-6c1ff7e44d"></a>L532–638 · back face · 第1部分

卡片背面上半部分：`.back` 预先 `rotateY(180deg)`，配合 `.card-face` 的 `backface-visibility: hidden`，只有翻面后才可见；`.back-pattern` 为 135°/45° 交叉细斜纹，`.back::after` 是与正面对应的内缩 7px 金色内框。从上到下依次是挂绳孔 `.back-slot`（宽 37%、高 8.5%，内含条形开槽 `span`）、顶部英文行 `.back-topline`、旋转 45° 成菱形的 150px 徽记 `.back-crest`（`.crest-ring` 内框、反向旋转回正的 64px 金色 `.crest-inner` 字、`.crest-star` 角星）和品牌名 `.back-brand`（23px，`small` 为 7px 英文）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-03b16dc56f"></a>L533–538 | `.back` |  | 2 |
| <a id="u-c2be239d75"></a>L539–547 | `.back-pattern` |  | 4 |
| <a id="u-c812a6c172"></a>L548–557 | `.back::after` |  | 8 |
| <a id="u-747a58c039"></a>L558–570 | `.back-slot` |  | 11 |
| <a id="u-62b6d86ffd"></a>L571–581 | `.back-slot span` |  | 9 |
| <a id="u-1a65a6247b"></a>L582–591 | `.back-topline` |  | 8 |
| <a id="u-e7d52a9316"></a>L592 | `.back-topline i` |  | 2 |
| <a id="u-b780048198"></a>L593–603 | `.back-crest` |  | 9 |
| <a id="u-718418158e"></a>L604–608 | `.crest-ring` |  | 3 |
| <a id="u-1482a53058"></a>L609–619 | `.crest-inner` |  | 9 |
| <a id="u-a6d8aa6f98"></a>L620 | `.crest-star` |  | 6 |
| <a id="u-7a6523a950"></a>L621–631 | `.back-brand` |  | 9 |
| <a id="u-6bda0a57eb"></a>L632–638 | `.back-brand small` |  | 5 |

#### <a id="u-c4a036eb55"></a>L639–680 · back face · 第2部分

卡片背面下半部分：`.back-subline`（卡高 68% 处的 6.5px 说明行）和底部 `.back-bottom` 网格（`auto 1fr`，距底 8%）——序列号牌 `.back-serial`（`strong` 23px）、彩虹渐变的全息防伪条 `.back-holo`（18px 高，内含 AUTHENTIC 字样）、跨整行并两端渐隐的 `.back-barcode`（26px 高）。末尾把 `.back-foil`、`.back-glare` 的默认 opacity 降到 .2，让背面反光比正面弱；因选择器优先级更低，不影响 `body[data-mode="holo"]` 下的 .92/.96。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-82709537c3"></a>L639–648 | `.back-subline` |  | 8 |
| <a id="u-bc9e9dd726"></a>L649–658 | `.back-bottom` |  | 8 |
| <a id="u-f5959eb60f"></a>L659 | `.back-serial small` |  | 4 |
| <a id="u-993e0c96a1"></a>L660 | `.back-serial strong` |  | 3 |
| <a id="u-31bca1d496"></a>L661–668 | `.back-holo` |  | 6 |
| <a id="u-6bad224202"></a>L669 | `.back-holo span` |  | 5 |
| <a id="u-0691451f46"></a>L670–678 | `.back-barcode` |  | 7 |
| <a id="u-4b187864ca"></a>L679 | `.back-foil` |  | 2 |
| <a id="u-004955b9ea"></a>L680 | `.back-glare` |  | 1 |

#### <a id="u-5e1f1a8ed3"></a>L682–718 · stage footer

舞台底部的状态与提示文字：`.state-chip` 贴在舞台左下角（金色左边线、8px 字），其文字由 `index.html` 内联脚本按模式改写；`.drag-hint` 水平居中在舞台底部，显示拖动/双击提示，内含 18px 圆形图标 `.mouse-mark` 和金色分隔点 `.hint-dot`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bf4ce96326"></a>L683–693 | `.state-chip` |  | 9 |
| <a id="u-cf25c25050"></a>L694–707 | `.drag-hint` |  | 12 |
| <a id="u-6710c380f0"></a>L708–717 | `.mouse-mark` |  | 8 |
| <a id="u-56280c9dec"></a>L718 | `.hint-dot` |  | 1 |

#### <a id="u-c7d015fa25"></a>L720–829 · information panel · 第1部分

右侧档案面板 `.info-panel` 的主体样式：金色顶边、深色渐变底加 `backdrop-filter: blur(22px)`，用 `clip-path` 切掉右上 20px 斜角，`::before` 画 118px 金色短线，`::after` 输出写死的 `"02"` 大号水印。内部依次是 `.info-topline`、徽章行（金色 `.rarity-badge` / 蓝色 `.stage-badge`）、46px 的 `h1` 主名、`.name-en`、带发光圆点的 `.pool-line`、分隔线 `.info-rule`、两列四格的 `.facts`（用 1px `gap` 透出底色当分隔线）以及磨损块 `.wear-head`（数值 18px、百分比 13px、绿色评级 `b` 靠右）和绿→黄→红渐变的 4px 轨道 `.wear-track`；其中 `.wear-track span` 的宽度写死为 `.83%`，对应示例磨损值。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-500c3c73dd"></a>L721–733 | `.info-panel` |  | 10 |
| <a id="u-ed47137a86"></a>L734–742 | `.info-panel::before` |  | 7 |
| <a id="u-5f58be9afc"></a>L743–752 | `.info-panel::after` |  | 8 |
| <a id="u-2b88d87736"></a>L753–762 | `.info-topline` |  | 8 |
| <a id="u-8aa86c1ae7"></a>L763 | `.info-topline span:last-child` |  | 1 |
| <a id="u-e8a251b5e1"></a>L764 | `.info-badges` |  | 6 |
| <a id="u-1edff0c234"></a>L765–778 | `.rarity-badge, .stage-badge` |  | 12 |
| <a id="u-55150d2cd4"></a>L779 | `.rarity-badge i` |  | 2 |
| <a id="u-724b809216"></a>L780 | `.rarity-badge small, .stage-badge small` |  | 3 |
| <a id="u-de2c31248f"></a>L781 | `.stage-badge` |  | 3 |
| <a id="u-635b9ace4f"></a>L782–791 | `.info-panel h1` |  | 8 |
| <a id="u-7b3cd9e8eb"></a>L792 | `.name-en` |  | 3 |
| <a id="u-b49f767985"></a>L793–801 | `.pool-line` |  | 7 |
| <a id="u-5765177494"></a>L802 | `.pool-line i` |  | 5 |
| <a id="u-cce16d81b0"></a>L803 | `.info-rule` |  | 3 |
| <a id="u-e25ffcb94c"></a>L804 | `.facts` |  | 5 |
| <a id="u-8255c37d4a"></a>L805 | `.facts > div` |  | 3 |
| <a id="u-6b7041e57c"></a>L806 | `.facts small` |  | 5 |
| <a id="u-8efc4e6aab"></a>L807 | `.facts strong` |  | 5 |
| <a id="u-a47c452105"></a>L808 | `.wear-block` |  | 1 |
| <a id="u-bb64fb8c8e"></a>L809 | `.wear-head` |  | 5 |
| <a id="u-5684138f1f"></a>L810 | `.wear-head strong` |  | 3 |
| <a id="u-3387bb194d"></a>L811 | `.wear-head em` |  | 4 |
| <a id="u-6b987f9d33"></a>L812 | `.wear-head b` |  | 4 |
| <a id="u-d8c47b0ab5"></a>L813–820 | `.wear-track` |  | 6 |
| <a id="u-805fc0ab4f"></a>L821–829 | `.wear-track span` |  | 7 |

#### <a id="u-83c3fe5811"></a>L830–844 · information panel · 第2部分

档案面板的尾部规则：`.wear-track i` 是磨损轨道上的 2×12px 白色发光指针，`left: .83%` 同样写死为示例值（`0.041512 / 5`）；`.wear-range` 是轨道下方两端量程与中间说明的 8px 小字行。`.info-foot` 左右排布「图鉴新点亮」提示 `.unlock-chip`（带金色发光圆点）和灰色说明 `.info-note`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-34c5cfb51e"></a>L830–838 | `.wear-track i` |  | 7 |
| <a id="u-ca3920a4c0"></a>L839 | `.wear-range` |  | 7 |
| <a id="u-ab9f5664d7"></a>L840 | `.wear-range em` |  | 3 |
| <a id="u-0358962c8c"></a>L841 | `.info-foot` |  | 5 |
| <a id="u-adf39248a0"></a>L842 | `.unlock-chip` |  | 6 |
| <a id="u-fe39371094"></a>L843 | `.unlock-chip i` |  | 5 |
| <a id="u-c8d6d309f6"></a>L844 | `.info-note` |  | 3 |

#### <a id="u-5a638d9bb6"></a>L846–892 · bottom view controls · 第1部分

底部控制坞（桌面版）：`.control-dock` 绝对定位 `left: 28px; right: 438px; bottom: 22px`、z-index 14，让按钮组居中在舞台列下方而避开右侧 370px 面板；`.dock-actions` 是圆角 13px 的毛玻璃底座（`backdrop-filter: blur(14px)`）。`.dock-btn` 为最小高度 36px 的透明按钮，含 15px 描边 SVG 图标和快捷键标签 `kbd`；`.dock-btn.active` 是金色高亮态，由 `index.html` 内联脚本按 `?mode=` 切换。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e3ba5af6fe"></a>L847–855 | `.control-dock` |  | 7 |
| <a id="u-42c2ec95a9"></a>L856–866 | `.dock-actions` |  | 9 |
| <a id="u-fe7e3b4d75"></a>L867–881 | `.dock-btn` |  | 13 |
| <a id="u-aad1a392df"></a>L882 | `.dock-btn svg` |  | 7 |
| <a id="u-5a5da908d0"></a>L883–890 | `.dock-btn kbd` |  | 6 |
| <a id="u-855f69d278"></a>L891 | `.dock-btn.active` |  | 3 |
| <a id="u-7f7b25b73b"></a>L892 | `.dock-btn.active kbd` |  | 2 |

#### <a id="u-d95f4e59b3"></a>L894–994 · bottom view controls · 第2部分

手机版主断点 `@media (max-width: 700px)`：背景换成 `.backdrop-mobile`，顶栏降到 62px 并隐藏 `.result-count`；`.viewer-body` 改为纵向 flex（内边距 `62px 12px 70px`），`.stage` 固定高 476px，卡体 `.rig` 缩到宽 210px 并重设三种模式的姿态——默认与 `back` 同为 `rotateX(5deg) rotateY(-12deg) rotateZ(-1.5deg)`（X/Y 比桌面小，Z 反而比桌面的 -1.2deg 大），`holo` 为 `rotateX(6deg) rotateY(-24deg) rotateZ(-2deg) scale(1.025)`。同时缩小舞台装饰、挂绳、背面各元素与信息面板的字号和间距，隐藏 `.drag-hint`、`.info-panel::after`、`.info-foot`、`.info-note` 和按钮上的 `kbd`。`.control-dock` 改为左右各 12px 的通栏，`.dock-btn` 以 `flex: 1 1 0` 三等分、最小高度 38px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8696912443"></a>L894–994 | `@media (max-width: 700px)` |  | 78 条子规则 |
| <a id="u-7bf4f41ae3"></a>L895 | `.backdrop-desktop` | `@media (max-width: 700px)` | 1 |
| <a id="u-ff47303f1c"></a>L896 | `.backdrop-mobile` | `@media (max-width: 700px)` | 2 |
| <a id="u-d5bba15b6a"></a>L897 | `.viewer-head` | `@media (max-width: 700px)` | 2 |
| <a id="u-6831824982"></a>L898 | `.viewer-head::before` | `@media (max-width: 700px)` | 1 |
| <a id="u-c97552cd4a"></a>L899 | `.back-link` | `@media (max-width: 700px)` | 4 |
| <a id="u-64e4b88eb4"></a>L900 | `.back-link .back-chevron` | `@media (max-width: 700px)` | 1 |
| <a id="u-6c3bec8ec5"></a>L901 | `.head-center` | `@media (max-width: 700px)` | 1 |
| <a id="u-770813123f"></a>L902 | `.head-kicker` | `@media (max-width: 700px)` | 2 |
| <a id="u-4b50b2af4d"></a>L903 | `.head-center strong` | `@media (max-width: 700px)` | 2 |
| <a id="u-6fbb979125"></a>L904 | `.result-count` | `@media (max-width: 700px)` | 1 |
| <a id="u-7ed803c550"></a>L905 | `.close-button` | `@media (max-width: 700px)` | 3 |
| <a id="u-3b2ac4e962"></a>L906–911 | `.viewer-body` | `@media (max-width: 700px)` | 4 |
| <a id="u-473b427bb2"></a>L912–916 | `.stage` | `@media (max-width: 700px)` | 3 |
| <a id="u-16dd69c173"></a>L917 | `.stage-serial` | `@media (max-width: 700px)` | 2 |
| <a id="u-f234445175"></a>L918 | `.stage-halo` | `@media (max-width: 700px)` | 2 |
| <a id="u-1c307a412e"></a>L919 | `.stage-ring.ring-one` | `@media (max-width: 700px)` | 3 |
| <a id="u-ec190068c6"></a>L920 | `.stage-ring.ring-two` | `@media (max-width: 700px)` | 3 |
| <a id="u-6c23e42066"></a>L921 | `.stage-beam` | `@media (max-width: 700px)` | 2 |
| <a id="u-faff68e4d2"></a>L922 | `.datum` | `@media (max-width: 700px)` | 1 |
| <a id="u-406c20243b"></a>L923 | `.floor-shadow` | `@media (max-width: 700px)` | 3 |
| <a id="u-216c0ce9e5"></a>L924–927 | `.rig` | `@media (max-width: 700px)` | 2 |
| <a id="u-6cf0ed4288"></a>L928 | `body[data-mode="back"] .rig` | `@media (max-width: 700px)` | 1 |
| <a id="u-be3715d2e9"></a>L929 | `body[data-mode="holo"] .rig` | `@media (max-width: 700px)` | 1 |
| <a id="u-09154f78b6"></a>L930 | `.card-face` | `@media (max-width: 700px)` | 1 |
| <a id="u-abb96f7ee2"></a>L931 | `.front-rim` | `@media (max-width: 700px)` | 2 |
| <a id="u-9657945615"></a>L932 | `.front-mark` | `@media (max-width: 700px)` | 5 |
| <a id="u-f28653ecf9"></a>L933 | `.lanyard` | `@media (max-width: 700px)` | 3 |
| <a id="u-91edba814b"></a>L934 | `.lanyard-strap` | `@media (max-width: 700px)` | 2 |
| <a id="u-60eab057d7"></a>L935 | `.lanyard-clip` | `@media (max-width: 700px)` | 2 |
| <a id="u-85504d2f39"></a>L936 | `.lanyard-clip i` | `@media (max-width: 700px)` | 3 |
| <a id="u-4153f2db3f"></a>L937 | `.back-slot` | `@media (max-width: 700px)` | 3 |
| <a id="u-095564ff17"></a>L938 | `.back-topline` | `@media (max-width: 700px)` | 3 |
| <a id="u-ed236f83da"></a>L939 | `.back-crest` | `@media (max-width: 700px)` | 3 |
| <a id="u-1a58d223f2"></a>L940 | `.crest-inner` | `@media (max-width: 700px)` | 1 |
| <a id="u-42088ebe90"></a>L941 | `.crest-star` | `@media (max-width: 700px)` | 3 |
| <a id="u-66565856fa"></a>L942 | `.back-brand` | `@media (max-width: 700px)` | 3 |
| <a id="u-109eaef275"></a>L943 | `.back-brand small` | `@media (max-width: 700px)` | 3 |
| <a id="u-58d1ebae24"></a>L944 | `.back-subline` | `@media (max-width: 700px)` | 3 |
| <a id="u-b5994c52ba"></a>L945 | `.back-bottom` | `@media (max-width: 700px)` | 4 |
| <a id="u-bad02b0251"></a>L946 | `.back-serial small` | `@media (max-width: 700px)` | 1 |
| <a id="u-f5b29607ba"></a>L947 | `.back-serial strong` | `@media (max-width: 700px)` | 1 |
| <a id="u-bb4656e5cc"></a>L948 | `.back-holo` | `@media (max-width: 700px)` | 1 |
| <a id="u-fbfee2d526"></a>L949 | `.back-holo span` | `@media (max-width: 700px)` | 2 |
| <a id="u-3e3a42c8ec"></a>L950 | `.back-barcode` | `@media (max-width: 700px)` | 1 |
| <a id="u-50d9f3e88a"></a>L951 | `.state-chip` | `@media (max-width: 700px)` | 4 |
| <a id="u-745eb403a2"></a>L952 | `.drag-hint` | `@media (max-width: 700px)` | 1 |
| <a id="u-8e0610ac17"></a>L953–958 | `.info-panel` | `@media (max-width: 700px)` | 4 |
| <a id="u-e19ed662b6"></a>L959 | `.info-panel::before` | `@media (max-width: 700px)` | 1 |
| <a id="u-c73d8c5bb8"></a>L960 | `.info-panel::after` | `@media (max-width: 700px)` | 1 |
| <a id="u-d64786a02c"></a>L961 | `.info-topline` | `@media (max-width: 700px)` | 2 |
| <a id="u-e17fa2a1a6"></a>L962 | `.info-badges` | `@media (max-width: 700px)` | 2 |
| <a id="u-982d5e9070"></a>L963 | `.rarity-badge, .stage-badge` | `@media (max-width: 700px)` | 3 |
| <a id="u-571b48b64a"></a>L964 | `.rarity-badge small, .stage-badge small` | `@media (max-width: 700px)` | 1 |
| <a id="u-70ff148427"></a>L965 | `.info-panel h1` | `@media (max-width: 700px)` | 2 |
| <a id="u-18ab803cbe"></a>L966 | `.name-en` | `@media (max-width: 700px)` | 2 |
| <a id="u-09b82372b8"></a>L967 | `.pool-line` | `@media (max-width: 700px)` | 3 |
| <a id="u-b42faec2c5"></a>L968 | `.pool-line i` | `@media (max-width: 700px)` | 2 |
| <a id="u-8693418279"></a>L969 | `.info-rule` | `@media (max-width: 700px)` | 1 |
| <a id="u-73f071afe2"></a>L970 | `.facts > div` | `@media (max-width: 700px)` | 2 |
| <a id="u-baafc9df01"></a>L971 | `.facts small` | `@media (max-width: 700px)` | 3 |
| <a id="u-9ee5d82598"></a>L972 | `.facts strong` | `@media (max-width: 700px)` | 1 |
| <a id="u-b405373079"></a>L973 | `.wear-block` | `@media (max-width: 700px)` | 1 |
| <a id="u-c09916a067"></a>L974 | `.wear-head` | `@media (max-width: 700px)` | 2 |
| <a id="u-e865169816"></a>L975 | `.wear-head strong` | `@media (max-width: 700px)` | 1 |
| <a id="u-334e5dbb88"></a>L976 | `.wear-head em` | `@media (max-width: 700px)` | 1 |
| <a id="u-2c8b11607e"></a>L977 | `.wear-head b` | `@media (max-width: 700px)` | 1 |
| <a id="u-0a88aa945e"></a>L978 | `.wear-track` | `@media (max-width: 700px)` | 2 |
| <a id="u-765fdd8c5d"></a>L979 | `.wear-track i` | `@media (max-width: 700px)` | 2 |
| <a id="u-12f87e7369"></a>L980 | `.wear-range` | `@media (max-width: 700px)` | 3 |
| <a id="u-4b94f5fbdf"></a>L981 | `.wear-range em` | `@media (max-width: 700px)` | 1 |
| <a id="u-2646e2373b"></a>L982 | `.info-foot` | `@media (max-width: 700px)` | 1 |
| <a id="u-dba813fc0a"></a>L983 | `.unlock-chip` | `@media (max-width: 700px)` | 1 |
| <a id="u-647174efea"></a>L984 | `.info-note` | `@media (max-width: 700px)` | 1 |
| <a id="u-210632c27d"></a>L985–989 | `.control-dock` | `@media (max-width: 700px)` | 3 |
| <a id="u-fba8e0f90a"></a>L990 | `.dock-actions` | `@media (max-width: 700px)` | 4 |
| <a id="u-472c1e504a"></a>L991 | `.dock-btn` | `@media (max-width: 700px)` | 6 |
| <a id="u-bc9092a780"></a>L992 | `.dock-btn svg` | `@media (max-width: 700px)` | 2 |
| <a id="u-9871e92234"></a>L993 | `.dock-btn kbd` | `@media (max-width: 700px)` | 1 |

#### <a id="u-55a120fe96"></a>L996–1021 · bottom view controls · 第3部分

追加的第二个 `@media (max-width: 700px)` 块，写在后面用来覆盖上一块并补齐手机版正面字号：挂绳再缩小（`top: -46px`、28×50px），正面文字按 README 的 v6 手机规格设置——主名 17px、阶段 3.2px、英文副标 3.6px、序列号 8px、条码高 9px、`.front-topline` 3.7px、`.front-limit` 2.2px。另外隐藏 `.pool-line` 和 `.info-rule`，把 `.facts > div` 的最小高度降到 32px；这里给 `.info-foot` 设的 `margin-top: 8px` 实际无效，因为上一块已将其 `display: none`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a69d0afe5e"></a>L996–1021 | `@media (max-width: 700px)` |  | 24 条子规则 |
| <a id="u-dd0489e286"></a>L997 | `.lanyard` | `@media (max-width: 700px)` | 3 |
| <a id="u-02ebbd9e97"></a>L998 | `.lanyard-strap` | `@media (max-width: 700px)` | 2 |
| <a id="u-5aa2858239"></a>L999 | `.lanyard-clip` | `@media (max-width: 700px)` | 2 |
| <a id="u-8d7227aa1e"></a>L1000 | `.lanyard-clip i` | `@media (max-width: 700px)` | 3 |
| <a id="u-b545765b2d"></a>L1001 | `.front-topline` | `@media (max-width: 700px)` | 5 |
| <a id="u-0b33cc812c"></a>L1002 | `.front-side-title` | `@media (max-width: 700px)` | 3 |
| <a id="u-83cc7715ba"></a>L1003 | `.front-emblem` | `@media (max-width: 700px)` | 2 |
| <a id="u-b4a67361ee"></a>L1004 | `.front-rarity` | `@media (max-width: 700px)` | 5 |
| <a id="u-57eae681fe"></a>L1005 | `.front-rarity span` | `@media (max-width: 700px)` | 1 |
| <a id="u-e789bc8a79"></a>L1006 | `.front-titleplate` | `@media (max-width: 700px)` | 2 |
| <a id="u-94c6ea809b"></a>L1007 | `.front-stage` | `@media (max-width: 700px)` | 2 |
| <a id="u-59eef2c871"></a>L1008 | `.front-stage i` | `@media (max-width: 700px)` | 2 |
| <a id="u-53a94c37df"></a>L1009 | `.front-titleplate strong` | `@media (max-width: 700px)` | 2 |
| <a id="u-5376ea36ce"></a>L1010 | `.front-name-en` | `@media (max-width: 700px)` | 3 |
| <a id="u-5e72c89a3f"></a>L1011 | `.front-footer` | `@media (max-width: 700px)` | 5 |
| <a id="u-0417f172be"></a>L1012 | `.front-serial small` | `@media (max-width: 700px)` | 1 |
| <a id="u-2076832497"></a>L1013 | `.front-serial b` | `@media (max-width: 700px)` | 1 |
| <a id="u-6da333bf2e"></a>L1014 | `.front-barcode` | `@media (max-width: 700px)` | 1 |
| <a id="u-e0b60e3677"></a>L1015 | `.front-limit` | `@media (max-width: 700px)` | 1 |
| <a id="u-4407bd58f6"></a>L1016 | `.pool-line` | `@media (max-width: 700px)` | 1 |
| <a id="u-0c87717e93"></a>L1017 | `.info-rule` | `@media (max-width: 700px)` | 1 |
| <a id="u-eb1ab6f05a"></a>L1018 | `.facts > div` | `@media (max-width: 700px)` | 2 |
| <a id="u-22f3961a73"></a>L1019 | `.info-foot` | `@media (max-width: 700px)` | 1 |
| <a id="u-f9c4f504ae"></a>L1020 | `.info-note` | `@media (max-width: 700px)` | 1 |

### `design/cards/bake.py` <a id="f-1c90ae9fe1"></a>

> （小结待补）

- 类型 python · 170 行 · 7,705 字节 · blob `84a317a665` · 解析：python ast · 索引单元 26
- 被引用：[`design/cards/README.md`](07-design-data.md#f-5a4ae27607)
- 引用：[`design/cards/effects.py`](#f-d7d8ab7da6)、[`design/cards/pieces.py`](#f-827593ec4f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-89f6e02d27"></a>L1–6 | 语句 | `"""牌面图：python design/cards/bake.py 缓存目录 工作目录 放大程序 输出目录 [只做哪些，写牌名开头] 配方` | （待补） |  |
| <a id="u-c68b58a8f0"></a>L7 | import | `import hashlib` | （仅为副作用导入） |  |
| <a id="u-4fe63d95cf"></a>L8 | import | `import io` | （仅为副作用导入） |  |
| <a id="u-66d116571f"></a>L9 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-41b179c651"></a>L10 | import | `import random` | （仅为副作用导入） |  |
| <a id="u-d5184cb51c"></a>L11 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-dd5c2dde66"></a>L12 | import | `from concurrent.futures import ProcessPoolExecutor` | （仅为副作用导入） |  |
| <a id="u-516fe56337"></a>L13 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-f0dbee72f6"></a>L15 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-ba9d3d9c8a"></a>L16 | import | `from PIL import Image, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-5c4388b5d5"></a>L18 | import | `from effects import EFFECTS, PAINTINGS` | （仅为副作用导入） |  |
| <a id="u-58fba3dd21"></a>L19 | import | `from pieces import HIGH, WIDE, Store, emblem, enlarge, halo, place` | （仅为副作用导入） |  |
| <a id="u-ce08b322f2"></a>L21 | 赋值 | `HERE` | ⚠️（代码已改，这段说明待核对）脚本所在目录，对位结果和修正文件都放这里。 |  |
| <a id="u-3850d056e8"></a>L22 | 赋值 | `LIMIT` | （待补） |  |
| <a id="u-706a84f8e2"></a>L24–28 | 赋值 | `KINDS` | （待补） |  |
| <a id="u-75e1c1bde9"></a>L31–33 | 函数 | `ramp` | （待补） | ← [`backdrop`](#u-dfb2bad723) [`grade`](#u-b14791af29) |
| <a id="u-dfb2bad723"></a>L36–48 | 函数 | `backdrop` | （待补） | → [`ramp`](#u-75e1c1bde9)<br>← [`compose`](#u-fec3caf0dc) |
| <a id="u-4374f0a9e4"></a>L51–53 | 函数 | `blend` | （待补） | ← [`grade`](#u-b14791af29) |
| <a id="u-b14791af29"></a>L56–67 | 函数 | `grade` | （待补） | → [`blend`](#u-4374f0a9e4) [`ramp`](#u-75e1c1bde9)<br>← [`compose`](#u-fec3caf0dc) |
| <a id="u-fec3caf0dc"></a>L70–96 | 函数 | `compose` | （待补） | → [`backdrop`](#u-dfb2bad723) [`grade`](#u-b14791af29)<br>← [`work`](#u-f7b16869cd) |
| <a id="u-6dc5553a77"></a>L99–111 | 函数 | `save` | （待补） | ← [`work`](#u-f7b16869cd) |
| <a id="u-f7b16869cd"></a>L114–121 | 函数 | `work` | （待补） | → [`compose`](#u-fec3caf0dc) [`save`](#u-6dc5553a77) |
| <a id="u-3d6e3c4cd7"></a>L124–130 | 函数 | `recipes` | （待补） | ← [`main`](#u-9ae1b90742) |
| <a id="u-dc09c90716"></a>L133–139 | 函数 | `marks_of` | （待补） | ← [`main`](#u-9ae1b90742) |
| <a id="u-9ae1b90742"></a>L142–166 | 函数 | `main` | （待补） | → [`marks_of`](#u-dc09c90716) [`recipes`](#u-3d6e3c4cd7)<br>← [`if __name__ == '__main__': main()`](#u-84c605ff2d) |
| <a id="u-84c605ff2d"></a>L169–170 | 语句 | `if __name__ == '__main__': main()` | ⚠️（代码已改，这段说明待核对）直接运行脚本时执行 `main`。 | → [`main`](#u-9ae1b90742) |

### `design/cards/check.mjs` <a id="f-fb8923e108"></a>

> （小结待补）

- 类型 js · 38 行 · 1,745 字节 · blob `04f6eb2093` · 解析：acorn (module) · 索引单元 23
- 被引用：[`design/cards/README.md`](07-design-data.md#f-5a4ae27607)
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9ccf7ecab4"></a>L6 | `node:fs` | `readdirSync, readFileSync, statSync` | 外部模块 |
| <a id="u-dda99de118"></a>L7 | `node:url` | `fileURLToPath, pathToFileURL` | 外部模块 |
| <a id="u-f4ca7f515c"></a>L8 | `node:path` | `join, resolve` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1b3ecefa11"></a>L10 | const | `root` | （待补） |  |
| <a id="u-adb09e4f45"></a>L11 | const | `out` | （待补） |  |
| <a id="u-6dc1355819"></a>L12 | const | `recipes` | （待补） |  |
| <a id="u-3fa45c775d"></a>L13 | const | `content` | （待补） |  |
| <a id="u-d1fa11c6e5"></a>L14 | const | `LIMIT` | （待补） |  |
| <a id="u-fcb855c343"></a>L16 | const | `{ CARDS }` | （待补） |  |
| <a id="u-f92332c4cc"></a>L17 | const | `ids` | （待补） |  |
| <a id="u-c2481acb26"></a>L18 | const | `drawn` | （待补） |  |
| <a id="u-dfc8970b89"></a>L18 | 回调 | ↳ `readdirSync(out).map(fn) callback(file)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-918d376520"></a>L19–20 | const | `planned` | （待补） |  |
| <a id="u-f849e96dfc"></a>L20 | 回调 | ↳ `readdirSync(recipes) .flatMap(fn) callback(file)` | （内联小回调） |  |
| <a id="u-c8a68f6197"></a>L22–28 | const | `faults` 键：`缺图` `没有对应的牌` `有图没配方` `有配方没图` `超过四十千字节` | （待补） |  |
| <a id="u-304df9a122"></a>L23 | 回调 | ↳ `ids.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-5c75f3bd1a"></a>L24 | 回调 | ↳ `drawn.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-a2e344723f"></a>L25 | 回调 | ↳ `drawn.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-76188543bc"></a>L26 | 回调 | ↳ `planned.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-141adaae09"></a>L27 | 回调 | ↳ `drawn.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-4b90390be7"></a>L29 | 语句 | `console.log('牌 ${ids.length} 张，图 ${drawn.length} 张')` | （待补） |  |
| <a id="u-a52cb43d03"></a>L30–35 | 语句 | `for (… of Object.entries(faults))` | （待补） |  |
| <a id="u-9af01cdf9f"></a>L36–38 | 语句 | `if (!process.exitCode)` | （待补） |  |

### `design/cards/effects.py` <a id="f-d7d8ab7da6"></a>

> （小结待补）

- 类型 python · 260 行 · 12,733 字节 · blob `279d062a7c` · 解析：python ast · 索引单元 32
- 被引用：[`design/cards/README.md`](07-design-data.md#f-5a4ae27607)、[`design/cards/bake.py`](#f-1c90ae9fe1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f94978fbc7"></a>L1 | 语句 | `"""画出来的光效：刀光、水珠、雪、书页。都是发光层，叠加到画面上；位置和大小按牌面宽高的百分比写。"""` | （待补） |  |
| <a id="u-0829ec1e4e"></a>L2 | import | `import math` | （仅为副作用导入） |  |
| <a id="u-f02c455d0a"></a>L4 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-4258238436"></a>L5 | import | `from PIL import Image, ImageDraw, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-57cd7ed60d"></a>L7 | import | `from pieces import HIGH, WIDE` | （仅为副作用导入） |  |
| <a id="u-880d7c5aca"></a>L9 | 赋值 | `TWICE` | （待补） |  |
| <a id="u-28717c7bb7"></a>L10–14 | 赋值 | `COLORS` | （待补） |  |
| <a id="u-df0345085f"></a>L17–35 | 类 | `Sheet` | （待补） | ← [`slash`](#u-5daae1a357) [`streaks`](#u-820229b6b8) [`burst`](#u-9a6e97445d) [`rings`](#u-d6a9fbef46) [`motes`](#u-f4c5c1e94b) [`drops`](#u-8bd9b234fd) …+3 |
| <a id="u-60cae55670"></a>L20–22 | 函数 | ↳ `__init__` | （待补） |  |
| <a id="u-cb0f276c44"></a>L24–26 | 函数 | ↳ `at` | （待补） |  |
| <a id="u-347e2c0ea9"></a>L28–35 | 函数 | ↳ `finish` | （待补） |  |
| <a id="u-a8cd4ced0d"></a>L38–39 | 函数 | `shade` | （待补） | ← [`blade`](#u-0b44cf0849) [`burst`](#u-9a6e97445d) [`rings`](#u-d6a9fbef46) [`motes`](#u-f4c5c1e94b) [`drops`](#u-8bd9b234fd) [`cracks`](#u-e2a7afd011) …+1 |
| <a id="u-0b44cf0849"></a>L42–53 | 函数 | `blade` | （待补） | → [`shade`](#u-a8cd4ced0d)<br>← [`slash`](#u-5daae1a357) [`streaks`](#u-820229b6b8) [`bolts`](#u-e2284e771a) [`vortex`](#u-e67e988532) |
| <a id="u-5daae1a357"></a>L56–65 | 函数 | `slash` | （待补） | → [`Sheet`](#u-df0345085f) [`blade`](#u-0b44cf0849) |
| <a id="u-820229b6b8"></a>L68–80 | 函数 | `streaks` | （待补） | → [`Sheet`](#u-df0345085f) [`blade`](#u-0b44cf0849)<br>← [`rain`](#u-2b3951e84a) |
| <a id="u-9a6e97445d"></a>L83–93 | 函数 | `burst` | （待补） | → [`Sheet`](#u-df0345085f) [`shade`](#u-a8cd4ced0d) |
| <a id="u-d6a9fbef46"></a>L96–102 | 函数 | `rings` | （待补） | → [`Sheet`](#u-df0345085f) [`shade`](#u-a8cd4ced0d) |
| <a id="u-f4c5c1e94b"></a>L105–113 | 函数 | `motes` | （待补） | → [`Sheet`](#u-df0345085f) [`shade`](#u-a8cd4ced0d) |
| <a id="u-8bd9b234fd"></a>L116–127 | 函数 | `drops` | （待补） | → [`Sheet`](#u-df0345085f) [`shade`](#u-a8cd4ced0d) |
| <a id="u-e2284e771a"></a>L130–147 | 函数 | `bolts` | （待补） | → [`Sheet`](#u-df0345085f) [`blade`](#u-0b44cf0849) |
| <a id="u-e67e988532"></a>L150–161 | 函数 | `vortex` | （待补） | → [`Sheet`](#u-df0345085f) [`blade`](#u-0b44cf0849) |
| <a id="u-2b3951e84a"></a>L164–165 | 函数 | `rain` | （待补） | → [`streaks`](#u-820229b6b8) |
| <a id="u-e2a7afd011"></a>L168–186 | 函数 | `cracks` | （待补） | → [`Sheet`](#u-df0345085f) [`shade`](#u-a8cd4ced0d) [`walk`](#u-c49f4e0e74) |
| <a id="u-c49f4e0e74"></a>L172–181 | 函数 | ↳ `walk` | （待补） | → [`shade`](#u-a8cd4ced0d)<br>← [`cracks`](#u-e2a7afd011) |
| <a id="u-bb8cf084d6"></a>L189–192 | 函数 | `glow` | （待补） |  |
| <a id="u-813bdc3374"></a>L195 | 赋值 | `EFFECTS` | （待补） |  |
| <a id="u-8636791a00"></a>L198–221 | 函数 | `sheets` | （待补） | → [`spot`](#u-e7b0144dc9)<br>← [`pages`](#u-dc9ebaf938) |
| <a id="u-47d856bf0f"></a>L224 | 赋值 | `PAPERS` | （待补） |  |
| <a id="u-dc9ebaf938"></a>L227–228 | 函数 | `pages` | （待补） | → [`sheets`](#u-8636791a00) |
| <a id="u-9f3326cb5f"></a>L231–257 | 函数 | `quill` | （待补） | → [`spot`](#u-e7b0144dc9) |
| <a id="u-e7b0144dc9"></a>L239–241 | 函数 | ↳ `spot` | （待补） | ← [`sheets`](#u-8636791a00) [`quill`](#u-9f3326cb5f) |
| <a id="u-d14970d2a7"></a>L260 | 赋值 | `PAINTINGS` | （待补） |  |

### `design/cards/fetch.mjs` <a id="f-60314b0d9b"></a>

> （小结待补）

- 类型 js · 73 行 · 3,288 字节 · blob `7eb6ab4f2c` · 解析：acorn (module) · 索引单元 24
- 被引用：[`design/cards/README.md`](07-design-data.md#f-5a4ae27607)、[`design/icons/README.md`](07-design-data.md#f-c9ec7623fb)
- 引用：[`design/cards/arts.json`](07-design-data.md#f-b9de90548b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1f7b3a8af9"></a>L8 | `node:fs` | `fs` | 外部模块 |
| <a id="u-fb3e8617b8"></a>L9 | `node:path` | `path` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-78c5977930"></a>L11 | const | `[cache]` | （待补） |  |
| <a id="u-fc59fcdc2b"></a>L12 | const | `here` | （待补） |  |
| <a id="u-ea510fee7c"></a>L13 | const | `STORE` | （待补） |  |
| <a id="u-18a1a8b639"></a>L14 | const | `WIKI` | （待补） |  |
| <a id="u-65c4d1b7f5"></a>L15–19 | const | `FOLDERS` 键：`images` `backgrounds` `props` `skills` `items` `bands` | （待补） |  |
| <a id="u-587409d354"></a>L20 | const | `options` 键：`headers` | （待补） |  |
| <a id="u-cfd7236e07"></a>L21 | const | `arts` | （待补） |  |
| <a id="u-e5a6f6802c"></a>L22 | 函数 | `wait(ms)` | （待补） | ← [`take`](#u-8d7854f560) |
| <a id="u-ddae875b69"></a>L22 | 回调 | ↳ `Promise(fn) callback(done)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d14cfa86c8"></a>L24–29 | 函数 | `namesIn(value, found)` | （待补） | ← [`for (… of fs.readdirSync(path.join(here, 'recipes…)`](#u-cf64e10cb4) |
| <a id="u-0613eafa68"></a>L25 | 回调 | ↳ `value.forEach(fn) callback(one)` | （内联小回调） |  |
| <a id="u-f07fa08e0a"></a>L26 | 回调 | ↳ `Object.values(value).forEach(fn) callback(one)` | （内联小回调） |  |
| <a id="u-ec89059149"></a>L31–38 | 函数 | `async addressOf(name)` | （待补） | ← [`take`](#u-8d7854f560) |
| <a id="u-8d7854f560"></a>L40–58 | 函数 | `async take(name)` | ⚠️（代码已改，这段说明待核对）从列表里随机取若干位不同的干员。 | → [`addressOf`](#u-ec89059149) [`wait`](#u-e5a6f6802c)<br>← [`Promise.all(Array.from({ length: 4 }, async () => {…)`](#u-e116c1b792) |
| <a id="u-c34a7fe070"></a>L60 | const | `wanted` | （待补） |  |
| <a id="u-cf64e10cb4"></a>L61–63 | 语句 | `for (… of fs.readdirSync(path.join(here, 'recipes…)` | （待补） | → [`namesIn`](#u-d14cfa86c8) |
| <a id="u-c31dcfafdc"></a>L64 | const | `queue` | （待补） |  |
| <a id="u-6d44f293cd"></a>L65 | const | `missing` | （待补） |  |
| <a id="u-e116c1b792"></a>L66–71 | 语句 | `Promise.all(Array.from({ length: 4 }, async () => {…)` | （待补） | → [`take`](#u-8d7854f560) |
| <a id="u-e2b31dc0e7"></a>L66–71 | 回调 | ↳ `async Array.from({ length: 4 }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f896998c9e"></a>L72 | 语句 | `console.log('要 ${wanted.size} 份，缺 ${missing.length} 份')` | （待补） |  |
| <a id="u-6183a6725f"></a>L73 | 语句 | `if (missing.length)` | （待补） |  |

### `design/cards/pieces.py` <a id="f-827593ec4f"></a>

> （小结待补）

- 类型 python · 176 行 · 8,645 字节 · blob `82a7947396` · 解析：python ast · 索引单元 21
- 被引用：[`design/cards/bake.py`](#f-1c90ae9fe1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1327a2240f"></a>L1 | 语句 | `"""取料：从原图里切出一块，放大到牌面要的清晰度，按需要翻转、转角、变色、留一部分。"""` | （待补） |  |
| <a id="u-0e52eb291c"></a>L2 | import | `import hashlib` | （仅为副作用导入） |  |
| <a id="u-aa285b026f"></a>L3 | import | `import subprocess` | （仅为副作用导入） |  |
| <a id="u-88795492a8"></a>L4 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-d91dadea96"></a>L6 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-782ea1e600"></a>L7 | import | `from PIL import Image, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-cf1f6a838d"></a>L8 | import | `from scipy import ndimage` | （仅为副作用导入） |  |
| <a id="u-43fd24f98f"></a>L10 | 赋值 | `WIDE, HIGH` | （待补） |  |
| <a id="u-96d3e316a4"></a>L11 | 赋值 | `ENLARGE_FROM` | （待补） |  |
| <a id="u-36f0fc6d9f"></a>L14–26 | 赋值 | `TONES` | （待补） |  |
| <a id="u-a491c035ae"></a>L29–88 | 类 | `Store` | （待补） |  |
| <a id="u-8abc03712b"></a>L32–37 | 函数 | ↳ `__init__` | （待补） |  |
| <a id="u-9936cfe1f9"></a>L39–42 | 函数 | ↳ `path` | （待补） |  |
| <a id="u-57edb1d807"></a>L44–72 | 函数 | ↳ `cut` | （待补） |  |
| <a id="u-016a0d26d9"></a>L74–88 | 函数 | ↳ `enlarged` | （待补） |  |
| <a id="u-2edfffcc35"></a>L91–99 | 函数 | `enlarge` | （待补） |  |
| <a id="u-7c7eed7041"></a>L102–108 | 函数 | `recolor` | （待补） | ← [`place`](#u-59e9a18453) |
| <a id="u-ec73cb9796"></a>L111–116 | 函数 | `emblem` | （待补） |  |
| <a id="u-d61e28007b"></a>L119–128 | 函数 | `mask_of` | （待补） | ← [`place`](#u-59e9a18453) |
| <a id="u-59e9a18453"></a>L131–169 | 函数 | `place` | （待补） | → [`mask_of`](#u-d61e28007b) [`recolor`](#u-7c7eed7041) |
| <a id="u-c685dde29c"></a>L172–176 | 函数 | `halo` | （待补） |  |

### `design/farm/cut-art.py` <a id="f-123440f382"></a>

> 给 `draw-art.py` 画的农庄图抠底、裁切、统一大小，存成 WebP。

- 类型 python · 75 行 · 3,368 字节 · blob `6dbceb479c` · 解析：python ast · 索引单元 16
- 被引用：[`design/farm/draw-art.py`](#f-fcc787861c)
- 引用：[`design/farm/draw-art.py`](#f-fcc787861c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fa5a3bbc8a"></a>L1–8 | 语句 | `"""把 draw-art.py 画的图抠掉浅灰底，裁到主体、统一大小，存成农庄用的 webp。 pip install onnxrunti` | 文件开头的说明：做什么用、模型去哪下载、怎么运行、图片怎么命名。 |  |
| <a id="u-e27b0c6074"></a>L9 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-ecc4e4ca29"></a>L10 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-f052f993c9"></a>L12 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-4e5c30400b"></a>L13 | import | `import onnxruntime as ort` | （仅为副作用导入） |  |
| <a id="u-8e1c151bae"></a>L14 | import | `from PIL import Image, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-2ae8fb0ee8"></a>L16 | 赋值 | `OUT` | 农庄图片的目录，要在仓库根目录运行。 |  |
| <a id="u-643e889aad"></a>L17 | 赋值 | `FISH` | 三种鱼的文件名，抠好后居中放，不贴底边。 |  |
| <a id="u-7d008f6cfe"></a>L18 | 赋值 | `SIDE` | 成品边长 320 像素，三倍屏上正好够用。 |  |
| <a id="u-232f92d558"></a>L19 | 赋值 | `MEAN, SPREAD` | 抠图模型要求的颜色均值和方差。 |  |
| <a id="u-b0e2f4d781"></a>L22–25 | 函数 | `load` | 载入抠图模型，有显卡就用。 | ← [`main`](#u-d263ae652c) |
| <a id="u-4613693356"></a>L28–36 | 函数 | `matte` | 算出每个点属于主体的程度：缩到 1024 见方交给模型，再放回原来的大小。 | ← [`main`](#u-d263ae652c) |
| <a id="u-bc8fc0c7f2"></a>L39–45 | 函数 | `peel` | 去掉边上混进来的浅灰底：取主体外面的颜色作底色，按透明度减掉。 | ← [`main`](#u-d263ae652c) |
| <a id="u-bfad8345ca"></a>L48–58 | 函数 | `frame` | 裁到主体、等比放进正方形：`planted` 为真时贴着底边（植株和牲畜），否则居中（食材和鱼）。 | ← [`main`](#u-d263ae652c) |
| <a id="u-d263ae652c"></a>L61–71 | 函数 | `main` | 主流程：逐张抠图、去底色、裁切，按文件名里的“子目录-名字”存到农庄的图片目录。 | → [`frame`](#u-bfad8345ca) [`load`](#u-b0e2f4d781) [`matte`](#u-4613693356) [`peel`](#u-bc8fc0c7f2)<br>← [`if __name__ == '__main__': main(*sys.argv[1:3])`](#u-a6e6ca6410) |
| <a id="u-a6e6ca6410"></a>L74–75 | 语句 | `if __name__ == '__main__': main(*sys.argv[1:3])` | 命令行入口，参数是模型路径和图片目录。 | → [`main`](#u-d263ae652c) |

### `design/farm/draw-art.py` <a id="f-fcc787861c"></a>

> 用 Z-Image-Turbo 画农庄的作物、植株、产物、动物和鱼，所有描述都在这里。

- 类型 python · 143 行 · 8,576 字节 · blob `8610068b47` · 解析：python ast · 索引单元 18
- 被引用：[`design/farm/cut-art.py`](#f-123440f382)
- 引用：[`design/farm/cut-art.py`](#f-123440f382)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f8c9a79b1b"></a>L1–9 | 语句 | `"""画农庄的作物、动物、鱼和收成。写法统一：同一句画风 + 每样东西的描述，换描述或加新作物都在这里改。 用 Z-Image-Turbo（` | 文件开头的说明：做什么用、模型去哪下载、怎么运行、画好以后怎么交给 `cut-art.py`。 |  |
| <a id="u-aa7212654e"></a>L10 | import | `import gc` | （仅为副作用导入） |  |
| <a id="u-1a7670db66"></a>L11 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-a72c01f212"></a>L12 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-c897cfcde7"></a>L14 | import | `import torch` | （仅为副作用导入） |  |
| <a id="u-c1f79c44b0"></a>L15 | import | `from diffusers import GGUFQuantizationConfig, ZImagePipeline, ZImageTr` | （仅为副作用导入） |  |
| <a id="u-f5655b7013"></a>L17 | 赋值 | `SIDE, KIND` | 出图边长 640 像素；计算用半精度。 |  |
| <a id="u-af465fddee"></a>L18–22 | 赋值 | `STYLE` | 每张图共用的画风描述：半写实的手绘立体图标、左上柔光、浅灰纯色底，保证整套看起来是一家。 |  |
| <a id="u-9d006d752b"></a>L23 | 赋值 | `SOIL` | 植株共用的描述：长在一小堆深褐色的土上。 |  |
| <a id="u-aaaa335777"></a>L24 | 赋值 | `STAND` | 动物共用的描述：站着、全身、侧前方。 |  |
| <a id="u-c3984725ef"></a>L25 | 赋值 | `SWIM` | 鱼共用的描述：全身、侧面、像在游。 |  |
| <a id="u-4adf050e70"></a>L28–75 | 赋值 | `CROPS` | 九种作物各自的三句描述：收成、没熟的植株、熟了的植株。 |  |
| <a id="u-2999a80901"></a>L77–93 | 赋值 | `OTHERS` | 其余图的描述：共用的嫩芽和空土堆、六种产物、三种动物和蜂箱、三种鱼。 |  |
| <a id="u-0a8a876816"></a>L96–101 | 函数 | `jobs` | 依次给出每张图的名字和描述，名字就是“子目录-文件名”。 | ← [`main`](#u-575f65318c) |
| <a id="u-e11229f4ad"></a>L104–112 | 函数 | `read` | 先把所有描述交给文字模型算好，再把它放掉，画图时内存里只留画图模型。 | ← [`main`](#u-575f65318c) |
| <a id="u-e42d3bf206"></a>L115–123 | 函数 | `load` | 载入画图模型放到显存里，不带文字模型；目录里有 GGUF 量化版就用它，省显存。 | ← [`main`](#u-575f65318c) |
| <a id="u-575f65318c"></a>L126–139 | 函数 | `main` | 主流程：找出还没画的，先用 `read` 算好描述，再逐张画；每张的随机数固定，重跑结果一样。 | → [`jobs`](#u-0a8a876816) [`load`](#u-e42d3bf206) [`read`](#u-e11229f4ad)<br>← [`if __name__ == '__main__': main(*sys.argv[1:])`](#u-3de15b4875) |
| <a id="u-3de15b4875"></a>L142–143 | 语句 | `if __name__ == '__main__': main(*sys.argv[1:])` | 命令行入口，参数是模型目录、出图目录、每种几张和可选的名字开头。 | → [`main`](#u-575f65318c) |

### `design/icon/make-face.py` <a id="f-cf0edae3f3"></a>

> 做图标用的人像：从德克萨斯的精二立绘裁出头和肩膀，放大 4 倍再抠掉背景，写成 `texas.webp`。只在换人像时手动运行，需要另下两个 ONNX 模型。

- 类型 python · 65 行 · 2,292 字节 · blob `72a1987bb7` · 解析：python ast · 索引单元 17
- 被引用：[`design/icon/make-icon.mjs`](#f-2cafe55db3)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-810b58360c"></a>L1–9 | 语句 | `"""图标用的人像：从德克萨斯的精二立绘里裁出头和肩膀，放大 4 倍再抠掉背景，写成 design/icon/texas.webp。 pip` | 文件开头的说明：裁哪张立绘、用哪两个模型、怎么运行。 |  |
| <a id="u-eff65257f3"></a>L10 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-f71d5f5dc7"></a>L11 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-ea7483ab9d"></a>L13 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-72d8427040"></a>L14 | import | `import onnxruntime as ort` | （仅为副作用导入） |  |
| <a id="u-d6272cc58d"></a>L15 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-338fcde58d"></a>L17 | 赋值 | `OUT` | 成品位置 `design/icon/texas.webp`，相对仓库根目录。 |  |
| <a id="u-e5e83cbbbb"></a>L18 | 赋值 | `BUST` | 头和肩膀在精二立绘里的位置；取得够长，图标裁成圆形时底下才不会露空。 |  |
| <a id="u-1c9b458650"></a>L19 | 赋值 | `SIDE` | 存出来的人像边长，1400 像素。 |  |
| <a id="u-993983fcff"></a>L22–25 | 函数 | `load` | 用 CPU、8 个线程载入一个 ONNX 模型。 | ← [`main`](#u-a78ca43f28) |
| <a id="u-23acd3ad99"></a>L28–31 | 函数 | `on_white` | 把透明底的图铺在白底上，返回 RGB 图；放大模型只认不透明的图。 | ← [`main`](#u-a78ca43f28) |
| <a id="u-af3ddc4cb0"></a>L34–35 | 函数 | `tensor` | 把图片变成模型要的输入：0–1 的浮点数，排成 1×3×高×宽，精度由 `kind` 决定。 | ← [`enlarge`](#u-d6afc0307b) [`cut`](#u-38f3ab8c07) |
| <a id="u-2d3967b7bb"></a>L38–39 | 函数 | `picture` | 和 `tensor` 相反：把 0–1 的数组变回 8 位图片，超出范围的截掉。 | ← [`enlarge`](#u-d6afc0307b) [`cut`](#u-38f3ab8c07) |
| <a id="u-d6afc0307b"></a>L42–45 | 函数 | `enlarge` | 用放大模型把图放大 4 倍；模型要半精度时按半精度喂。 | → [`picture`](#u-2d3967b7bb) [`tensor`](#u-af3ddc4cb0)<br>← [`main`](#u-a78ca43f28) |
| <a id="u-38f3ab8c07"></a>L48–55 | 函数 | `cut` | 用抠图模型抠出人物：缩到 1024 见方算出遮罩，放大回原尺寸，只留把握大的部分（背景里的碎片认得没那么准，会被去掉），写进透明通道。 | → [`picture`](#u-2d3967b7bb) [`tensor`](#u-af3ddc4cb0)<br>← [`main`](#u-a78ca43f28) |
| <a id="u-a78ca43f28"></a>L58–61 | 函数 | `main` | 主流程：从立绘裁出头和肩膀，铺白底，放大，抠图，缩到 `SIDE` 存成 `OUT`。三个参数依次是立绘、放大模型、抠图模型的路径。 | → [`cut`](#u-38f3ab8c07) [`enlarge`](#u-d6afc0307b) [`load`](#u-993983fcff) [`on_white`](#u-23acd3ad99)<br>← [`if __name__ == '__main__': main(*sys.argv[1:4])`](#u-37bb1e8be5) |
| <a id="u-37bb1e8be5"></a>L64–65 | 语句 | `if __name__ == '__main__': main(*sys.argv[1:4])` | 命令行入口，取前三个参数交给 `main`。 | → [`main`](#u-a78ca43f28) |

### `design/icon/make-icon.mjs` <a id="f-2cafe55db3"></a>

> 图标的唯一定义：德克萨斯的面部特写，浅底加琥珀色斜带，带黑边的大字直接压在人物身上。运行一次就重新生成网页的 `favicon.png`、`face.webp`、三张 PNG 图标和安卓的底层、前景、单色三个文件；位图用本机的 Edge 或 Chrome 画（借用 `tools/browser.mjs`）。

- 类型 js · 107 行 · 6,229 字节 · blob `800c71f5d6` · 解析：acorn (module) · 索引单元 28
- 被引用：[`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0)
- 引用：[`design/icon/make-face.py`](#f-cf0edae3f3)、[`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6)、[`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-21e7ba6e91"></a>L12 | `node:fs` | `fs` | 外部模块 |
| <a id="u-9cd905f899"></a>L13 | `node:os` | `os` | 外部模块 |
| <a id="u-aade686ff8"></a>L14 | `node:path` | `path` | 外部模块 |
| <a id="u-ead998a3ad"></a>L15 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-8c2b7b180e"></a>L16 | `../../tools/browser.mjs` | `openPage` | [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9) |
| <a id="u-a20428be8b"></a>L17 | `../../public/_v024/minigames/pass/intro-title.js` | `BIG` | [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8c3071f683"></a>L19 | const | `here` | 脚本所在的 `design/icon/` 目录，用来找 `texas.webp`、推出仓库根目录。 |  |
| <a id="u-653b9ecca3"></a>L20 | const | `root` | 仓库根目录，由本文件的位置推出。 |  |
| <a id="u-9106fb20a2"></a>L21 | const | `web` | 网页素材目录 `public/_v024/minigames/pass`。 |  |
| <a id="u-0fcfbc2c61"></a>L22 | const | `droid` | 安卓资源目录 `android/res`。 |  |
| <a id="u-dcdafca87f"></a>L23 | const | `texas` | 抠好底的人像 `texas.webp`，读成 data 网址，直接嵌进 SVG。 |  |
| <a id="u-7174e65d33"></a>L25 | const | `INK` | 图标里的近黑色：字栏和斜线。 |  |
| <a id="u-53a11e0f21"></a>L26 | const | `AMBER` | 图标里的琥珀色：右侧的斜面。 |  |
| <a id="u-78eec96d80"></a>L28 | const | `FULL` 键：`view` `figure` `word` | 普通图标的构图：画出来的范围 512×512、人物的位置和边长、字的基线和缩放。 |  |
| <a id="u-f6a799a7bf"></a>L30 | const | `SAFE` 键：`view` `figure` `word` | 安卓前景的构图：四周多画一圈，字往上提、缩小一点，系统裁成圆形时不会切掉；画布是可见范围的 1.5 倍。 |  |
| <a id="u-53664b3b8e"></a>L31 | const | `MASK` 键：`...SAFE` `view` | 网页可裁切图标 `icon-mask-512.png` 的构图：和 `SAFE` 相同，只是外圈窄一些。 |  |
| <a id="u-bc33f7f96b"></a>L33 | const | `FACE` 键：`view` `figure` | 只有脸、不带字的构图，给 `favicon.png` 和 `face.webp` 用。 |  |
| <a id="u-5808279329"></a>L36–38 | const | `ground` | 图标的底：白到浅灰的渐变，右侧琥珀色斜面，交界一道深色斜线，一直画到画布外面。 |  |
| <a id="u-5921907c14"></a>L40–51 | 函数 | `svg({ view: [x, y, size], figure, word }, layers = 'all')` | 拼出一张 SVG：按构图先画底（`layers` 为 `front` 时不画，给安卓前景用），再放人像；构图里有 `word` 的，把带黑边的白字「缘缘庄」直接压在人物身上，黑边往右下多压一层，字形取自 `intro-title.js` 的 `BIG`。 | ← [`jobs`](#u-36024d9026) |
| <a id="u-81232fbd02"></a>L54–61 | const | `back` | 安卓图标底层 `icon_back.xml` 的内容：和 `ground` 一样的浅底、斜面和斜线，写成矢量图。 |  |
| <a id="u-c3d42cc55e"></a>L64–81 | 函数 | `async paint(source, size, type, mono)` | 在浏览器里运行：把 SVG 画成指定大小和格式的位图，返回 data 网址；`mono` 为真时只留形状，越黑越实，脸和字镂空，给安卓的单色图标用。 |  |
| <a id="u-36024d9026"></a>L83–91 | const | `jobs` | 要出的七张位图：保存位置、SVG、边长，最后一张另带单色标记。 | → [`svg`](#u-5921907c14) |
| <a id="u-47cf58d7c5"></a>L93 | 语句 | `fs.mkdirSync(path.join(droid, 'drawable-xxxhdpi'))` | 先建好安卓放位图的 `drawable-xxxhdpi` 目录。 |  |
| <a id="u-51363f5480"></a>L94 | 语句 | `fs.writeFileSync(path.join(droid, 'drawable/icon_back.xm…)` | 写出安卓图标的底层 `icon_back.xml`。 |  |
| <a id="u-b9a298367f"></a>L95 | const | `profile` | 浏览器用的临时用户目录。 |  |
| <a id="u-b81e10aa73"></a>L96 | const | `page` | 无头浏览器打开的空白页，用来把 SVG 画成 PNG。 | → [`openPage`](10-deploy-meta.md#u-8c343bad1b) |
| <a id="u-e340121bb0"></a>L97–106 | 语句 | `try` | 逐张画出 `jobs` 里的位图并存盘，最后关浏览器、删临时目录。 |  |
| <a id="u-04cc18b4b1"></a>L107 | 语句 | `console.log('图标已全部重新生成。')` | 提示已经全部生成。 |  |

### `design/icon/make-title.py` <a id="f-228b098c1a"></a>

> 把入场画面的大标题转成矢量轮廓，写进 `intro-title.js`；需要 fonttools 和思源黑体的可变字体。

- 类型 python · 45 行 · 2,041 字节 · blob `363ef9c3f7` · 解析：python ast · 索引单元 13
- 被引用：[`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6)
- 引用：[`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-71f0ca5236"></a>L1–7 | 语句 | `"""入场画面的大标题：把“缘缘庄”“通行证”转成矢量轮廓，写进 public/_v024/minigames/pass/intro-tit` | 文件头说明：把“缘缘庄”“通行证”转成矢量轮廓写进 `intro-title.js`，字体是思源黑体（OFL），以及安装和运行方法。 |  |
| <a id="u-74ff3e4b9b"></a>L8 | import | `import math` | （仅为副作用导入） |  |
| <a id="u-0f5a374abf"></a>L9 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-1c3fd672ea"></a>L10 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-abf4b969dc"></a>L12 | import | `from fontTools.pens.svgPathPen import SVGPathPen` | （仅为副作用导入） |  |
| <a id="u-b601fe934b"></a>L13 | import | `from fontTools.pens.transformPen import TransformPen` | （仅为副作用导入） |  |
| <a id="u-f1d8631eaa"></a>L14 | import | `from fontTools.ttLib import TTFont` | （仅为副作用导入） |  |
| <a id="u-a6a3b315b9"></a>L15 | import | `from fontTools.varLib.instancer import instantiateVariableFont` | （仅为副作用导入） |  |
| <a id="u-71b05fe05a"></a>L17 | 赋值 | `OUT` | 输出文件 `public/_v024/minigames/pass/intro-title.js`。 |  |
| <a id="u-d1addc300d"></a>L18 | 赋值 | `LEAN` | 往右斜 8 度对应的水平偏移比例。 |  |
| <a id="u-b15558aaa5"></a>L21–30 | 函数 | `outline` | 把一行字转成 SVG 路径：字高 1000、y 朝下、往右斜，`tight` 是字距收紧多少；返回路径和总宽。 | ← [`main`](#u-2443b16c3d) |
| <a id="u-2443b16c3d"></a>L33–41 | 函数 | `main` | 入口：取字体最粗的一档，生成 `BIG`（缘缘庄）和 `SMALL`（通行证）两组轮廓写进输出文件。 | → [`outline`](#u-b15558aaa5)<br>← [`if __name__ == '__main__': main()`](#u-245709e84b) |
| <a id="u-245709e84b"></a>L44–45 | 语句 | `if __name__ == '__main__': main()` | 直接运行脚本时执行 `main`。 | → [`main`](#u-2443b16c3d) |

### `design/icons/bake.py` <a id="f-941d577f67"></a>

> （小结待补）

- 类型 python · 111 行 · 5,168 字节 · blob `aa5eb36189` · 解析：python ast · 索引单元 17
- 被引用：[`design/icons/README.md`](07-design-data.md#f-c9ec7623fb)、[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)
- 引用：[`design/icons/chips.py`](#f-d392585357)、[`design/icons/icons.json`](07-design-data.md#f-63c356f954)、[`design/icons/mask.json`](07-design-data.md#f-ebb5c3db44)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7d77ec9840"></a>L1–6 | 语句 | `""" 收藏品、分队、芯片图标：裁到内容、统一大小、转成透明底 webp。 用法：python design/icons/bake.py 藏` | （待补） |  |
| <a id="u-fdbfd5db3c"></a>L7 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-7bf2af28e4"></a>L8 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-d923693ff2"></a>L9 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-e8470111f3"></a>L11 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-838ade3ad9"></a>L12 | import | `from PIL import Image, ImageChops, ImageDraw, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-7eebf85c9f"></a>L14 | import | `from chips import GLYPHS, chip` | （仅为副作用导入） |  |
| <a id="u-38f6a858da"></a>L15 | import | `from touch import touch` | （仅为副作用导入） |  |
| <a id="u-3bc142478a"></a>L17 | 赋值 | `SIDE` | （待补） |  |
| <a id="u-720e41a748"></a>L18 | 赋值 | `MASKS` | （待补） |  |
| <a id="u-a6cb5c0ed7"></a>L21–30 | 函数 | `fit` | ⚠️（代码已改，这段说明待核对）在当前队伍里加上这一位的得分。 | ← [`relic`](#u-43202ada82) [`model`](#u-e4223954b3) [`cutout`](#u-c1d93d64d2) [`band`](#u-e931b3010b) |
| <a id="u-43202ada82"></a>L33–38 | 函数 | `relic` | （待补） | → [`fit`](#u-a6cb5c0ed7)<br>← [`main`](#u-2782963ac5) |
| <a id="u-e4223954b3"></a>L41–49 | 函数 | `model` | （待补） | → [`fit`](#u-a6cb5c0ed7)<br>← [`main`](#u-2782963ac5) |
| <a id="u-c1d93d64d2"></a>L52–63 | 函数 | `cutout` | （待补） | → [`fit`](#u-a6cb5c0ed7)<br>← [`main`](#u-2782963ac5) |
| <a id="u-e931b3010b"></a>L66–77 | 函数 | `band` | （待补） | → [`fit`](#u-a6cb5c0ed7)<br>← [`main`](#u-2782963ac5) |
| <a id="u-2782963ac5"></a>L80–107 | 函数 | `main` | （待补） | → [`band`](#u-e931b3010b) [`cutout`](#u-c1d93d64d2) [`model`](#u-e4223954b3) [`relic`](#u-43202ada82)<br>← [`if __name__ == '__main__': main()`](#u-0f8dffb3db) |
| <a id="u-0f8dffb3db"></a>L110–111 | 语句 | `if __name__ == '__main__': main()` | ⚠️（代码已改，这段说明待核对）直接运行脚本时执行 `main`。 | → [`main`](#u-2782963ac5) |

### `design/icons/chips.py` <a id="f-d392585357"></a>

> （小结待补）

- 类型 python · 137 行 · 4,593 字节 · blob `afa2fac936` · 解析：python ast · 索引单元 25
- 被引用：[`design/icons/README.md`](07-design-data.md#f-c9ec7623fb)、[`design/icons/bake.py`](#f-941d577f67)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fcec36c94c"></a>L1 | 语句 | `"""芯片图标：自己画的，不用官方素材。同一块芯片外壳，中间的符号和颜色各不相同。"""` | （待补） |  |
| <a id="u-867be26eac"></a>L2 | import | `import math` | （仅为副作用导入） |  |
| <a id="u-283596674f"></a>L4 | import | `from PIL import Image, ImageChops, ImageDraw, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-64528d6065"></a>L6 | 赋值 | `SIZE` | （待补） |  |
| <a id="u-09a3ae7f44"></a>L7 | 赋值 | `MID` | （待补） |  |
| <a id="u-ad159481d1"></a>L8 | 赋值 | `THICK` | （待补） |  |
| <a id="u-ddc023db12"></a>L11–14 | 函数 | `line` | （待补） | ← [`arc`](#u-2d45ba096e) [`nimble`](#u-631d7793d3) [`circuit`](#u-97b89dfca3) [`light`](#u-d4f26577cb) [`prime`](#u-2b42084071) [`relay`](#u-f81e5b22bc) …+4 |
| <a id="u-2d45ba096e"></a>L17–19 | 函数 | `arc` | （待补） | → [`line`](#u-ddc023db12)<br>← [`hold`](#u-19f679d907) [`echo`](#u-7f1cb3ec46) [`recall`](#u-e8a02fdc0e) |
| <a id="u-9244908664"></a>L22–23 | 函数 | `dot` | （待补） | ← [`circuit`](#u-97b89dfca3) [`echo`](#u-7f1cb3ec46) [`reap`](#u-841b8c246f) |
| <a id="u-631d7793d3"></a>L26–28 | 函数 | `nimble` | （待补） | → [`line`](#u-ddc023db12) |
| <a id="u-19f679d907"></a>L31–35 | 函数 | `hold` | （待补） | → [`arc`](#u-2d45ba096e) |
| <a id="u-97b89dfca3"></a>L38–42 | 函数 | `circuit` | （待补） | → [`dot`](#u-9244908664) [`line`](#u-ddc023db12) |
| <a id="u-7f1cb3ec46"></a>L45–48 | 函数 | `echo` | （待补） | → [`arc`](#u-2d45ba096e) [`dot`](#u-9244908664) |
| <a id="u-e8a02fdc0e"></a>L51–53 | 函数 | `recall` | （待补） | → [`arc`](#u-2d45ba096e) |
| <a id="u-d4f26577cb"></a>L56–59 | 函数 | `light` | （待补） | → [`line`](#u-ddc023db12) |
| <a id="u-a97e882289"></a>L62–63 | 函数 | `over` | （待补） |  |
| <a id="u-2b42084071"></a>L66–68 | 函数 | `prime` | （待补） | → [`line`](#u-ddc023db12) |
| <a id="u-f81e5b22bc"></a>L71–74 | 函数 | `relay` | （待补） | → [`line`](#u-ddc023db12) |
| <a id="u-841b8c246f"></a>L77–80 | 函数 | `reap` | （待补） | → [`dot`](#u-9244908664) [`line`](#u-ddc023db12) |
| <a id="u-148db63feb"></a>L83–86 | 函数 | `notch` | （待补） | → [`line`](#u-ddc023db12) |
| <a id="u-2d3f0bf3bc"></a>L89–93 | 函数 | `charge` | （待补） | → [`line`](#u-ddc023db12) |
| <a id="u-200e9c817c"></a>L96–99 | 函数 | `resonate` | （待补） | → [`line`](#u-ddc023db12) |
| <a id="u-9962934f38"></a>L102–110 | 赋值 | `GLYPHS` | （待补） |  |
| <a id="u-f99634c9dc"></a>L113–116 | 函数 | `shade` | （待补） | ← [`chip`](#u-50038f8ba2) |
| <a id="u-50038f8ba2"></a>L119–137 | 函数 | `chip` | （待补） | → [`shade`](#u-f99634c9dc) |

### `design/icons/touch.py` <a id="f-8ffb0a09e5"></a>

> （小结待补）

- 类型 python · 32 行 · 1,490 字节 · blob `5938560a12` · 解析：python ast · 索引单元 7

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fb9f031bab"></a>L1 | 语句 | `"""在官方藏品图上的小改动：换颜色，或添几笔划痕、红圈。坐标按 192 见方的成图写。"""` | （待补） |  |
| <a id="u-a0e19ffcdd"></a>L2 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-f0e6b8c4f6"></a>L3 | import | `from PIL import Image, ImageDraw, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-5d1f88c96e"></a>L5 | 赋值 | `TINTS` | （待补） |  |
| <a id="u-b5b2f4e591"></a>L6–9 | 赋值 | `STROKES` | （待补） |  |
| <a id="u-b3ef926840"></a>L12–16 | 函数 | `tint` | （待补） | ← [`touch`](#u-58b17e1a34) |
| <a id="u-58b17e1a34"></a>L19–32 | 函数 | `touch` | （待补） | → [`tint`](#u-b3ef926840) |

### `design/play/make-font.py` <a id="f-48e7ccd540"></a>

> 裁出残响远征标题字体的脚本：收集会用到的字，从思源黑体里裁出粗体子集。

- 类型 python · 46 行 · 1,912 字节 · blob `5befc43059` · 解析：python ast · 索引单元 15
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`public/_v024/minigames/pass/expedition/css/frame.css`](05-frontend-css.md#f-a513db9ffa)、[`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff)、[`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](04-frontend-html.md#f-67bffa9f37)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-db279b9cb2"></a>L1–5 | 语句 | `"""裁出残响远征标题用的字体：思源黑体（Noto Sans SC，OFL 许可）取 800 粗细，只留标题会用到的字。 牌名、际遇名、敌人` | 脚本说明：用途、字从哪里收集、什么时候要重跑、需要装什么。 |  |
| <a id="u-d5db95f474"></a>L6 | import | `import re` | （仅为副作用导入） |  |
| <a id="u-9dfde54b32"></a>L7 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-f1c19563ec"></a>L9 | import | `from fontTools import subset` | （仅为副作用导入） |  |
| <a id="u-ca92fc660e"></a>L10 | import | `from fontTools.ttLib import TTFont` | （仅为副作用导入） |  |
| <a id="u-67f3f93eba"></a>L11 | import | `from fontTools.varLib import instancer` | （仅为副作用导入） |  |
| <a id="u-27783d48e7"></a>L13 | 赋值 | `ROOT` | 仓库根目录。 |  |
| <a id="u-2d73f93421"></a>L14 | 赋值 | `SOURCE` | 源字体：Windows 自带的思源黑体可变字体。 |  |
| <a id="u-45e4035353"></a>L15 | 赋值 | `TARGET` | 输出的 woff2 路径，远征页面的标题字体。 |  |
| <a id="u-75a295d4e4"></a>L16 | 赋值 | `CONTENT` | 远征内容文件所在目录，从这里收集名字和台词。 |  |
| <a id="u-aa09152a8d"></a>L17 | 赋值 | `WEIGHT` | 固定下来的字重。 |  |
| <a id="u-94398ed1d2"></a>L18 | 赋值 | `TITLES` | 页面里写死的标题和标点用到的字。 |  |
| <a id="u-69a13848d6"></a>L21–29 | 函数 | `wanted` | 收集标题会出现的全部字：`TITLES`，加上内容文件里 `name`、`line` 等字段的文字。 | ← [`main`](#u-37f84af477) |
| <a id="u-37f84af477"></a>L32–42 | 函数 | `main` | 按需要的字裁剪源字体、固定字重，写成 woff2。 | → [`wanted`](#u-69a13848d6)<br>← [`if __name__ == '__main__': main()`](#u-5241df3234) |
| <a id="u-5241df3234"></a>L45–46 | 语句 | `if __name__ == '__main__': main()` | 直接运行脚本时执行 `main`。 | → [`main`](#u-37f84af477) |

### `design/play/make-posters.py` <a id="f-bdd6eae0b6"></a>

> 从 `media/card-hd` 的精一立绘裁出首页两张海报的人物和轮播用的两人同框图，按首页露出的范围和屏幕倍率各存一张到 `media/play/home/`，另存远征大厅用的整张海报。换人或改构图时改 `POSTERS` 和 `PAIR` 再运行。

- 类型 python · 63 行 · 2,937 字节 · blob `3448cd9407` · 解析：python ast · 索引单元 21
- 被引用：[`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3)、[`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5)
- 引用：[`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3)、[`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b054d9f5de"></a>L1–4 | 语句 | `"""从放大过的精一立绘上裁玩法用的人物图，存到 media/play/。换人或改构图时改 POSTERS 和 PAIR 再运行。 首页的在` | 文件说明：什么时候运行，首页的小图和远征大厅的整张海报分别放在哪。 |  |
| <a id="u-c755e113a2"></a>L5 | import | `from concurrent.futures import ThreadPoolExecutor` | （仅为副作用导入） |  |
| <a id="u-12ef7a94fe"></a>L6 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-934a30bfca"></a>L8 | import | `from PIL import Image, ImageDraw` | （仅为副作用导入） |  |
| <a id="u-f3ba0efad0"></a>L10 | 赋值 | `MEDIA` | 前端素材目录 `media/`，按脚本位置推算，在哪运行都行。 |  |
| <a id="u-b970ff9655"></a>L13–16 | 赋值 | `POSTERS` | 两张入口海报：文件名对应干员 id 和裁切框。 |  |
| <a id="u-08c22e2d75"></a>L18 | 赋值 | `PAIR` | 轮播里同框的两位干员和各自的左右位置，后写的站在前面。 |  |
| <a id="u-038ee6c83a"></a>L19 | 赋值 | `PAIR_SIZE` | 两人同框那张图的裁切范围，按高清立绘的像素算。 |  |
| <a id="u-0310e67134"></a>L21 | 赋值 | `WIPE` | 年身后的武器会挡住旁边人的脸，按这个多边形擦掉。 |  |
| <a id="u-215046db26"></a>L22 | 赋值 | `HEIGHT` | 成品统一高 960 像素。 |  |
| <a id="u-0ace246941"></a>L25–29 | 赋值 | `HOME` | 首页上每张图露出的部分（手机、电脑各一个裁切框）和它在 `home-play.css` 里的高度，改样式尺寸时要一起改。 |  |
| <a id="u-b7bc4643de"></a>L31 | 赋值 | `SCALES` | 手机和电脑各出哪几种屏幕倍率、各用多少压缩质量，倍率要和 `play-art.js` 一致。 |  |
| <a id="u-b514959aa0"></a>L34–36 | 函数 | `save` | 等比缩到给定高度，按给定的质量和压缩档存成 `media/play/` 下的 WebP。 | ← [`with ThreadPoolExecutor(3) as pool: list(pool.map(lambda job: save(*jo`](#u-9e173af762) |
| <a id="u-5d290a5119"></a>L39–40 | 函数 | `figure` | 打开一位干员精一的高清立绘。 | ← [`pair`](#u-94fd16edc9) [`arts`](#u-30ba406b07) |
| <a id="u-94fd16edc9"></a>L43–50 | 函数 | `pair` | 把 `PAIR` 的两位干员拼成同框图，拼之前擦掉年身后的武器。 | → [`figure`](#u-5d290a5119)<br>← [`arts['modes']`](#u-efaa5d67f8) |
| <a id="u-911a965f2f"></a>L53 | 语句 | `(MEDIA / 'play/home').mkdir(parents=True, exist_ok=True)` | 建好 `media/play/home/` 目录。 |  |
| <a id="u-30ba406b07"></a>L54 | 赋值 | `arts` | 按 `POSTERS` 裁好的两张人物图。 | → [`figure`](#u-5d290a5119) |
| <a id="u-efaa5d67f8"></a>L55 | 赋值 | `arts['modes']` | 轮播用的同框图，也放进待裁的图里。 | → [`pair`](#u-94fd16edc9) |
| <a id="u-dc84e4c45e"></a>L57 | 赋值 | `jobs` | 要存的图的清单，先放远征大厅用的整张海报。 |  |
| <a id="u-8580bb4523"></a>L58–61 | 语句 | `for name, screens in HOME.items(): for screen, (box, height) in screen` | 把首页每张图的每种屏幕、每种倍率加进清单。 |  |
| <a id="u-9e173af762"></a>L62–63 | 语句 | `with ThreadPoolExecutor(3) as pool: list(pool.map(lambda job: save(*jo` | 开三个线程把清单里的图都存好。 | → [`save`](#u-b514959aa0) |

### `design/props/bake.py` <a id="f-4b0f279e09"></a>

> （小结待补）

- 类型 python · 65 行 · 2,893 字节 · blob `a53c0bfc5a` · 解析：python ast · 索引单元 13
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/render.mjs`](#f-54f8fbfdf4)
- 引用：[`design/props/official.json`](07-design-data.md#f-7b9e1f3a8a)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-823aa6d5ca"></a>L1–5 | 语句 | `""" 房间物件：渲染好的 PNG → 512 见方的透明底 webp；official.json 里的几件用官方藏品图放大。 用法：pyt` | （待补） |  |
| <a id="u-4c4aeeecf8"></a>L6 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-bebc03b0ba"></a>L7 | import | `import shutil` | （仅为副作用导入） |  |
| <a id="u-421d759975"></a>L8 | import | `import subprocess` | （仅为副作用导入） |  |
| <a id="u-bc9683959c"></a>L9 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-394bb26664"></a>L10 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-c1dbda7683"></a>L12 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-a8c0b3bde4"></a>L13 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-09550263a2"></a>L15 | 赋值 | `SIDE` | （待补） |  |
| <a id="u-4fd0ea57e4"></a>L18–40 | 函数 | `official` | （待补） | ← [`main`](#u-c7f9e8db7a) |
| <a id="u-a83013bd3a"></a>L43–50 | 函数 | `rendered` | （待补） | ← [`main`](#u-c7f9e8db7a) |
| <a id="u-c7f9e8db7a"></a>L53–61 | 函数 | `main` | （待补） | → [`official`](#u-4fd0ea57e4) [`rendered`](#u-a83013bd3a)<br>← [`if __name__ == '__main__': main()`](#u-d2dd233472) |
| <a id="u-d2dd233472"></a>L64–65 | 语句 | `if __name__ == '__main__': main()` | ⚠️（代码已改，这段说明待核对）直接运行脚本时执行 `main`。 | → [`main`](#u-c7f9e8db7a) |

### `design/props/furniture.js` <a id="f-5f802f1cd2"></a>

> （小结待补）

- 类型 js · 310 行 · 12,936 字节 · blob `2ea1be4c1c` · 解析：acorn (module) · 索引单元 47
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/keepsakes.js`](#f-689a888eaa)、[`design/props/page.js`](#f-eba893d339)、[`design/props/rooms-a.js`](#f-c56615c310)
- 引用：[`design/props/kit.js`](#f-2687ab19b3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b1937f32db"></a>L2 | `three` | `THREE` | 外部模块 |
| <a id="u-afd6d2a251"></a>L3–5 | `./kit.js` | `ball, box, cut, dice, glow, group, lathe, metal, paint, place, printed, put, ring, sheet, tube, wood` | [`design/props/kit.js`](#f-2687ab19b3) |

**导出**：[`bitingChest`](#u-a0d878fc7d)、[`cube`](#u-73882cbb65)、[`FURNITURE`](#u-d6976987ba)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7ed8270c6c"></a>L7 | const | `IRON` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-1546fa6d08"></a>L8 | const | `BRASS` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-ad6e3137b3"></a>L9 | const | `DARK` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-357191fa48"></a>L10 | const | `BOARD` | （待补） | → [`wood`](#u-334d7ae455) |
| <a id="u-925ba69c91"></a>L13 | const | `CHEST` 键：`center` `radius` | （待补） |  |
| <a id="u-f850d5c2d7"></a>L15–34 | 函数 | `chestBody()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`ball`](#u-983d586c36) [`ring`](#u-d39c4aab73)<br>← [`chest`](#u-bb20ac389f) [`mimic_body`](#u-0a307e9ff8) |
| <a id="u-b02b44543e"></a>L36–49 | 函数 | `chestLid()` | （待补） | → [`place`](#u-b2a4c2c4e9) [`wood`](#u-334d7ae455) [`put`](#u-19e134baaf) [`metal`](#u-0783aa2f7e) [`box`](#u-9830f9d23a) [`tube`](#u-cc2720687a)<br>← [`chest`](#u-bb20ac389f) [`bitingChest`](#u-a0d878fc7d) |
| <a id="u-9d186dd20b"></a>L44 | 回调 | ↳ `lid.children.forEach(fn) callback(part)` | （内联小回调） |  |
| <a id="u-ac2b41ebf3"></a>L51–61 | 函数 | `gold()` | （待补） | → [`dice`](#u-deea8b0966) [`roll`](#u-9ce310786f) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a)<br>← [`chest`](#u-bb20ac389f) |
| <a id="u-7a84fcb09c"></a>L63–85 | 函数 | `wreck()` | （待补） | → [`dice`](#u-deea8b0966) [`wood`](#u-334d7ae455) [`roll`](#u-9ce310786f) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`ball`](#u-983d586c36) …+1<br>← [`chest`](#u-bb20ac389f) |
| <a id="u-bb20ac389f"></a>L87–93 | 函数 | `chest(stage)` | （待补） | → [`wreck`](#u-7a84fcb09c) [`place`](#u-b2a4c2c4e9) [`chestLid`](#u-b02b44543e) [`group`](#u-cc4222436e) [`chestBody`](#u-f850d5c2d7) [`gold`](#u-ac2b41ebf3)<br>← [`FURNITURE.chest_closed`](#u-ffc8cf1d0c) [`FURNITURE.chest_open`](#u-aec3a39f0e) [`FURNITURE.chest_burst`](#u-e1dd4f1602) |
| <a id="u-a0d878fc7d"></a>L96–114 | 函数 | `bitingChest()` | （待补） | → [`paint`](#u-e658b54114) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) [`box`](#u-9830f9d23a) [`glow`](#u-69d086ba37) [`cut`](#u-56c7fa4027) …+3<br>← [`ROOMS_A`](#u-1cef690524) |
| <a id="u-0a307e9ff8"></a>L110 | 函数 | ↳ `mimic_body()` | （待补） | → [`group`](#u-cc4222436e) [`chestBody`](#u-f850d5c2d7) |
| <a id="u-a1c8f8e302"></a>L111 | 函数 | ↳ `mimic_lid()` | （待补） |  |
| <a id="u-f205118e71"></a>L112 | 函数 | ↳ `mimic_teeth()` | （待补） | → [`group`](#u-cc4222436e) |
| <a id="u-0db5798dbe"></a>L116–124 | 函数 | `gavel()` | （待补） | → [`lathe`](#u-a3d25a3900) [`wood`](#u-334d7ae455) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) [`place`](#u-b2a4c2c4e9) |
| <a id="u-16e14f9fbc"></a>L126–129 | 函数 | `block()` | （待补） | → [`lathe`](#u-a3d25a3900) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`wood`](#u-334d7ae455) [`tube`](#u-cc2720687a) |
| <a id="u-a630bfa03b"></a>L132–157 | 函数 | `wheel()` | （待补） | → [`sheet`](#u-1f1dda8a51) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`printed`](#u-9e31d7a9c5) [`ring`](#u-d39c4aab73) [`tube`](#u-cc2720687a) …+3 |
| <a id="u-a44e728ef4"></a>L134–143 | 回调 | ↳ `sheet(1024) callback(pen)` | （待补） |  |
| <a id="u-bfc19b9dc6"></a>L136–142 | 回调 | 　↳ `colors.forEach(fn) callback(color, i)` | （待补） |  |
| <a id="u-9c43800cf9"></a>L159–163 | 函数 | `pointer()` | （待补） | → [`cut`](#u-56c7fa4027) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`metal`](#u-0783aa2f7e) [`ball`](#u-983d586c36) |
| <a id="u-52873e7a9e"></a>L165–168 | const | `PIPS` 键：`1` `2` `3` `4` `5` `6` | （待补） |  |
| <a id="u-73882cbb65"></a>L171–189 | 函数 | `cube(top, front, side, body, pip)` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`face`](#u-109aa04d52) [`flatten`](#u-74fef070cf)<br>← [`roll`](#u-9ce310786f) [`KEEPSAKES.bone_dice`](#u-fe7ac4a298) |
| <a id="u-109aa04d52"></a>L173–176 | 函数 | ↳ `face(number, at)` | （待补） | → [`place`](#u-b2a4c2c4e9) [`put`](#u-19e134baaf) [`ball`](#u-983d586c36)<br>← [`cube`](#u-73882cbb65) |
| <a id="u-692d8912e4"></a>L173–176 | 回调 | 　↳ `PIPS[number].forEach(fn) callback([u, v])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-74fef070cf"></a>L177–181 | 函数 | ↳ `flatten(axis)` | （待补） | ← [`cube`](#u-73882cbb65) |
| <a id="u-7c0b404e0e"></a>L177–181 | 回调 | 　↳ `solid.children.slice(1).forEach(fn) callback(dot)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3b79eac6f6"></a>L182 | 回调 | ↳ `face(top) callback(u, v)` | （内联小回调） |  |
| <a id="u-0a0a8e6c8b"></a>L184 | 回调 | ↳ `face(front) callback(u, v)` | （内联小回调） |  |
| <a id="u-47770f6fbd"></a>L186 | 回调 | ↳ `face(side) callback(u, v)` | （内联小回调） |  |
| <a id="u-5bbd183c58"></a>L191 | const | `SIDES` 键：`1` `2` `3` `4` `5` `6` | （待补） |  |
| <a id="u-9ce310786f"></a>L192–195 | 函数 | `roll(top)` | （待补） | → [`cube`](#u-73882cbb65) [`paint`](#u-e658b54114)<br>← [`gold`](#u-ac2b41ebf3) [`wreck`](#u-7a84fcb09c) [`FURNITURE`](#u-d6976987ba) |
| <a id="u-7c9d72b5c3"></a>L192–195 | 回调 | ↳ `(anonymous fn)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0f4a8061a5"></a>L197–230 | 函数 | `vault(open)` | （待补） | → [`metal`](#u-0783aa2f7e) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`tube`](#u-cc2720687a) [`ball`](#u-983d586c36) …+1<br>← [`FURNITURE.safe_closed`](#u-3050b37edc) [`FURNITURE.safe_open`](#u-ff4c5c53f1) |
| <a id="u-7b370667d0"></a>L233–240 | 函数 | `cup()` | （待补） | → [`lathe`](#u-a3d25a3900) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`metal`](#u-0783aa2f7e) [`tube`](#u-cc2720687a) [`ring`](#u-d39c4aab73) |
| <a id="u-9198899b3e"></a>L242–282 | const | `BACK` | （待补） | → [`sheet`](#u-1f1dda8a51) |
| <a id="u-8c327f8b3e"></a>L242–282 | 回调 | ↳ `sheet(768) callback(pen, wide, high)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-02bcbcfd0d"></a>L284–288 | 函数 | `cardBack()` | （待补） | → [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`paint`](#u-e658b54114) [`printed`](#u-9e31d7a9c5) |
| <a id="u-d6976987ba"></a>L290–309 | const | `FURNITURE` 键：`chest_closed` `chest_open` `chest_burst` `gavel` `gavel_block` `wheel` `wheel_pointer` `dice_1` `dice_2` `dice_3` `dice_4` `dice_5` … | （待补） | → [`roll`](#u-9ce310786f) |
| <a id="u-ffc8cf1d0c"></a>L291 | 函数 | ↳ `FURNITURE.chest_closed()` | （待补） | → [`chest`](#u-bb20ac389f) |
| <a id="u-aec3a39f0e"></a>L292 | 函数 | ↳ `FURNITURE.chest_open()` | （待补） | → [`chest`](#u-bb20ac389f) |
| <a id="u-e1dd4f1602"></a>L293 | 函数 | ↳ `FURNITURE.chest_burst()` | （待补） | → [`chest`](#u-bb20ac389f) |
| <a id="u-3050b37edc"></a>L304 | 函数 | ↳ `FURNITURE.safe_closed()` | （待补） | → [`vault`](#u-0f4a8061a5) |
| <a id="u-ff4c5c53f1"></a>L305 | 函数 | ↳ `FURNITURE.safe_open()` | （待补） | → [`vault`](#u-0f4a8061a5) |
| <a id="u-f30d5b426c"></a>L307 | 函数 | ↳ `FURNITURE.cup_ball()` | （待补） | → [`put`](#u-19e134baaf) [`ball`](#u-983d586c36) [`paint`](#u-e658b54114) |

### `design/props/gear.js` <a id="f-6fa7152dff"></a>

> （小结待补）

- 类型 js · 244 行 · 12,561 字节 · blob `0545f71b6d` · 解析：acorn (module) · 索引单元 28
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/page.js`](#f-eba893d339)
- 引用：[`design/props/kit.js`](#f-2687ab19b3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-65402c346f"></a>L2 | `three` | `THREE` | 外部模块 |
| <a id="u-970cb7e665"></a>L3 | `./kit.js` | `ball, box, cut, dice, glass, glow, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, wood` | [`design/props/kit.js`](#f-2687ab19b3) |

**导出**：[`GEAR`](#u-6873dca1e2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a1cd46820e"></a>L5 | const | `IRON` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-5f9a5b4e1d"></a>L6 | const | `DARK` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-e2545e78b2"></a>L7 | const | `BRASS` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-76144cc808"></a>L8 | const | `CORD` | （待补） | → [`paint`](#u-e658b54114) |
| <a id="u-4ef906a817"></a>L10–15 | 函数 | `round(tip)` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900)<br>← [`tracerBelt`](#u-e0701e61a5) |
| <a id="u-e0701e61a5"></a>L17–26 | 函数 | `tracerBelt()` | （待补） | → [`place`](#u-b2a4c2c4e9) [`round`](#u-4ef906a817) [`glow`](#u-69d086ba37) [`metal`](#u-0783aa2f7e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) |
| <a id="u-778811f5c2"></a>L28–38 | 函数 | `rainShard()` | （待补） | → [`metal`](#u-0783aa2f7e) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`blade`](#u-c1146632fb) |
| <a id="u-c1146632fb"></a>L29 | 函数 | ↳ `blade(long, wide)` | （待补） | → [`cut`](#u-56c7fa4027)<br>← [`rainShard`](#u-778811f5c2) |
| <a id="u-5137b48051"></a>L40–52 | 函数 | `arrowhead()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`cut`](#u-56c7fa4027) [`metal`](#u-0783aa2f7e) [`tube`](#u-cc2720687a) [`wood`](#u-334d7ae455) …+3 |
| <a id="u-bc740648da"></a>L54–63 | 函数 | `icepick()` | （待补） | → [`cut`](#u-56c7fa4027) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`metal`](#u-0783aa2f7e) [`paint`](#u-e658b54114) …+2 |
| <a id="u-829900f83e"></a>L65–75 | 函数 | `nails()` | （待补） | → [`dice`](#u-deea8b0966) [`lathe`](#u-a3d25a3900) [`put`](#u-19e134baaf) [`metal`](#u-0783aa2f7e) |
| <a id="u-13c644ca6f"></a>L77–91 | 函数 | `pin()` | （待补） | → [`dice`](#u-deea8b0966) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`paint`](#u-e658b54114) [`lathe`](#u-a3d25a3900) …+2 |
| <a id="u-adbf1016d5"></a>L93–106 | 函数 | `redWire()` | （待补） | → [`paint`](#u-e658b54114) [`metal`](#u-0783aa2f7e) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`rope`](#u-4aa70a7dd6) |
| <a id="u-d29b6fa2ee"></a>L108–120 | 函数 | `cap()` | （待补） | → [`lathe`](#u-a3d25a3900) [`put`](#u-19e134baaf) [`paint`](#u-e658b54114) [`rope`](#u-4aa70a7dd6) [`box`](#u-9830f9d23a) [`tube`](#u-cc2720687a) …+1 |
| <a id="u-535fcec0c4"></a>L111–114 | 回调 | ↳ `[-0.74, 0, 0.74].forEach(fn) callback(x, i)` | （待补） |  |
| <a id="u-25529749ba"></a>L122–142 | 函数 | `lantern()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) [`tube`](#u-cc2720687a) [`ring`](#u-d39c4aab73) …+1 |
| <a id="u-a1455c8bdd"></a>L144–157 | 函数 | `sled()` | （待补） | → [`wood`](#u-334d7ae455) [`paint`](#u-e658b54114) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`rope`](#u-4aa70a7dd6) [`tube`](#u-cc2720687a) |
| <a id="u-903cf13a57"></a>L159–168 | 函数 | `anchor()` | （待补） | → [`metal`](#u-0783aa2f7e) [`put`](#u-19e134baaf) [`ring`](#u-d39c4aab73) [`place`](#u-b2a4c2c4e9) [`group`](#u-cc4222436e) |
| <a id="u-58e63e2a00"></a>L170–183 | 函数 | `geta()` | （待补） | → [`wood`](#u-334d7ae455) [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`sole`](#u-8c1460df16) [`box`](#u-9830f9d23a) …+3 |
| <a id="u-8c1460df16"></a>L172 | 函数 | ↳ `sole()` | （待补） | → [`cut`](#u-56c7fa4027)<br>← [`geta`](#u-58e63e2a00) |
| <a id="u-7ed4a608a2"></a>L185–191 | const | `PAGE` | （待补） | → [`sheet`](#u-1f1dda8a51) |
| <a id="u-769af3359f"></a>L185–191 | 回调 | ↳ `sheet(512) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-95142dcea8"></a>L193–207 | 函数 | `shredder()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`glow`](#u-69d086ba37) [`printed`](#u-9e31d7a9c5) …+2 |
| <a id="u-c00415eda0"></a>L209–217 | 函数 | `doorbell()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`ring`](#u-d39c4aab73) [`tube`](#u-cc2720687a) [`paint`](#u-e658b54114) …+3 |
| <a id="u-6873dca1e2"></a>L219–244 | const | `GEAR` 键：`tracer_belt` `rain_shard` `arrowhead` `icepick` `nails` `pin` `red_wire` `cap` `lantern` `sled` `anchor` `geta` … | （待补） |  |
| <a id="u-f6ce0bf225"></a>L234–243 | 函数 | ↳ `GEAR.vial()` | （待补） | → [`lathe`](#u-a3d25a3900) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`glass`](#u-4d4212a1d0) …+1 |

### `design/props/keepsakes.js` <a id="f-689a888eaa"></a>

> （小结待补）

- 类型 js · 259 行 · 13,107 字节 · blob `5b7f357dbc` · 解析：acorn (module) · 索引单元 38
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/page.js`](#f-eba893d339)
- 引用：[`design/props/furniture.js`](#f-5f802f1cd2)、[`design/props/kit.js`](#f-2687ab19b3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-18920a9f32"></a>L2 | `three` | `THREE` | 外部模块 |
| <a id="u-6e80f3ff8b"></a>L3 | `./furniture.js` | `cube` | [`design/props/furniture.js`](#f-5f802f1cd2) |
| <a id="u-37eebc34fe"></a>L4 | `./kit.js` | `around, ball, box, cut, dice, glass, glow, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, warp` | [`design/props/kit.js`](#f-2687ab19b3) |

**导出**：[`KEEPSAKES`](#u-36592fe022)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3a877d1795"></a>L6 | const | `GOLD` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-ec17d2983c"></a>L7 | const | `SILVER` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-f2c0565f62"></a>L8 | const | `DARK` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-e727912825"></a>L10–25 | 函数 | `domino()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`ball`](#u-983d586c36) [`place`](#u-b2a4c2c4e9) |
| <a id="u-d1568ef34e"></a>L15–23 | 回调 | ↳ `lean.forEach(fn) callback(turn, i)` | （待补） |  |
| <a id="u-1a38a08c92"></a>L27–28 | const | `WOLF` | （待补） |  |
| <a id="u-f6f78d8f50"></a>L30–42 | 函数 | `wolfTag()` | （待补） | → [`cut`](#u-56c7fa4027) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`metal`](#u-0783aa2f7e) [`dice`](#u-deea8b0966) [`box`](#u-9830f9d23a) …+3 |
| <a id="u-ad19bb8fc0"></a>L44–52 | 函数 | `monocle()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`ring`](#u-d39c4aab73) [`tube`](#u-cc2720687a) [`glass`](#u-4d4212a1d0) [`cut`](#u-56c7fa4027) …+1 |
| <a id="u-2327e2cdfa"></a>L49 | 回调 | ↳ `links.forEach(fn) callback(at, i)` | （内联小回调） |  |
| <a id="u-1c5b02dfc5"></a>L54–67 | 函数 | `sandglass()` | （待补） | → [`lathe`](#u-a3d25a3900) [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) [`glass`](#u-4d4212a1d0) …+4 |
| <a id="u-22de86d544"></a>L63 | 回调 | ↳ `around(3) callback()` | （内联小回调） |  |
| <a id="u-2d5316fa2a"></a>L69–87 | 函数 | `face(back, ink, hands)` | （待补） | → [`sheet`](#u-1f1dda8a51)<br>← [`KEEPSAKES.watch`](#u-d08cb9a8d0) [`KEEPSAKES.stopped_watch`](#u-f9097f2a40) |
| <a id="u-0ea85c4bb9"></a>L70–86 | 回调 | ↳ `sheet(1024) callback(pen)` | （待补） |  |
| <a id="u-5e92e30e68"></a>L89–104 | 函数 | `pocketWatch(texture, cracked)` | （待补） | → [`put`](#u-19e134baaf) [`printed`](#u-9e31d7a9c5) [`group`](#u-cc4222436e) [`lathe`](#u-a3d25a3900) [`ring`](#u-d39c4aab73) [`tube`](#u-cc2720687a) …+3<br>← [`KEEPSAKES.watch`](#u-d08cb9a8d0) [`KEEPSAKES.stopped_watch`](#u-f9097f2a40) |
| <a id="u-60efe0016e"></a>L100 | 回调 | ↳ `spots.map(fn) callback([x, y])` | （内联小回调） |  |
| <a id="u-f1c53a448f"></a>L106 | const | `fast` | （待补） |  |
| <a id="u-e39ef20966"></a>L107 | const | `still` | （待补） |  |
| <a id="u-6ae61ca6eb"></a>L109–126 | 函数 | `tassel()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`rope`](#u-4aa70a7dd6) [`ring`](#u-d39c4aab73) [`lathe`](#u-a3d25a3900) …+2 |
| <a id="u-2e156decd8"></a>L128–144 | 函数 | `spring()` | （待补） | → [`cut`](#u-56c7fa4027) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) [`ring`](#u-d39c4aab73) [`rope`](#u-4aa70a7dd6) |
| <a id="u-3d912b3754"></a>L146–159 | 函数 | `crown()` | （待补） | → [`paint`](#u-e658b54114) [`cut`](#u-56c7fa4027) [`put`](#u-19e134baaf) |
| <a id="u-94f45dc5fb"></a>L157 | 回调 | ↳ `model.children.forEach(fn) callback(part)` | （内联小回调） |  |
| <a id="u-be20a6c410"></a>L161–174 | 函数 | `vane()` | （待补） | → [`metal`](#u-0783aa2f7e) [`cut`](#u-56c7fa4027) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) [`box`](#u-9830f9d23a) …+1 |
| <a id="u-a0ef1869f7"></a>L176–191 | 函数 | `clapper()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) [`ring`](#u-d39c4aab73) [`dice`](#u-deea8b0966) [`warp`](#u-5bda16b15b) …+2 |
| <a id="u-5ff498fb23"></a>L189 | 回调 | ↳ `warp(ball(0.58, 18, 12)) callback(x, y, z)` | （内联小回调） |  |
| <a id="u-dcdde8d5ba"></a>L194–210 | 函数 | `plume(color, tip)` | （待补） | → [`put`](#u-19e134baaf) [`rope`](#u-4aa70a7dd6) [`spine`](#u-b820adf68d) [`paint`](#u-e658b54114) [`dice`](#u-deea8b0966)<br>← [`KEEPSAKES.feather`](#u-788de42d15) [`KEEPSAKES.bookmark`](#u-6e8d70b6c4) |
| <a id="u-b820adf68d"></a>L196 | 函数 | ↳ `spine(t)` | （待补） | ← [`plume`](#u-dcdde8d5ba) |
| <a id="u-5e3d5559c6"></a>L197 | 回调 | ↳ `[0, 0.25, 0.5, 0.75, 1].map(fn) callback(t)` | （内联小回调） |  |
| <a id="u-36592fe022"></a>L212–259 | const | `KEEPSAKES` 键：`domino` `wolf_tag` `monocle` `sandglass` `watch` `stopped_watch` `tassel` `spring` `crown` `vane` `clapper` `bone_dice` … | （待补） |  |
| <a id="u-d08cb9a8d0"></a>L217 | 函数 | ↳ `KEEPSAKES.watch()` | （待补） | → [`pocketWatch`](#u-5e92e30e68) [`face`](#u-2d5316fa2a) |
| <a id="u-f9097f2a40"></a>L218 | 函数 | ↳ `KEEPSAKES.stopped_watch()` | （待补） | → [`pocketWatch`](#u-5e92e30e68) [`face`](#u-2d5316fa2a) |
| <a id="u-fe7ac4a298"></a>L224–229 | 函数 | ↳ `KEEPSAKES.bone_dice()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`place`](#u-b2a4c2c4e9) [`cube`](#u-73882cbb65) |
| <a id="u-788de42d15"></a>L230 | 函数 | ↳ `KEEPSAKES.feather()` | （待补） | → [`place`](#u-b2a4c2c4e9) [`plume`](#u-dcdde8d5ba) |
| <a id="u-6e8d70b6c4"></a>L231–237 | 函数 | ↳ `KEEPSAKES.bookmark()` | （待补） | → [`place`](#u-b2a4c2c4e9) [`plume`](#u-dcdde8d5ba) [`put`](#u-19e134baaf) [`ring`](#u-d39c4aab73) [`ball`](#u-983d586c36) [`rope`](#u-4aa70a7dd6) …+1 |
| <a id="u-5cf9588afe"></a>L238–258 | 函数 | ↳ `KEEPSAKES.shimenawa()` | （待补） | → [`paint`](#u-e658b54114) [`put`](#u-19e134baaf) [`rope`](#u-4aa70a7dd6) [`cut`](#u-56c7fa4027) |
| <a id="u-9fcd22cf83"></a>L255 | 回调 | 　↳ `strip.map(fn) callback([u, v])` | （内联小回调） |  |

### `design/props/kit.js` <a id="f-2687ab19b3"></a>

> （小结待补）

- 类型 js · 136 行 · 5,610 字节 · blob `e0a1db66e1` · 解析：acorn (module) · 索引单元 32
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/furniture.js`](#f-5f802f1cd2)、[`design/props/gear.js`](#f-6fa7152dff)、[`design/props/keepsakes.js`](#f-689a888eaa)、[`design/props/rooms-a.js`](#f-c56615c310)、[`design/props/rooms-b.js`](#f-a2f8e5b5f8)、[`design/props/rooms-c.js`](#f-1d591464a8)、[`design/props/trinkets.js`](#f-f34c8c6b53)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-81da1ec8a8"></a>L2 | `three` | `THREE` | 外部模块 |
| <a id="u-759de4318c"></a>L3 | `three/addons/geometries/RoundedBoxGeometry.js` | `RoundedBoxGeometry` | 外部模块 |

**导出**：[`dice`](#u-deea8b0966)、[`sheet`](#u-1f1dda8a51)、[`metal`](#u-0783aa2f7e)、[`paint`](#u-e658b54114)、[`wood`](#u-334d7ae455)、[`glow`](#u-69d086ba37)、[`glass`](#u-4d4212a1d0)、[`printed`](#u-9e31d7a9c5)、[`put`](#u-19e134baaf)、[`place`](#u-b2a4c2c4e9)、[`group`](#u-cc4222436e)、[`box`](#u-9830f9d23a)、[`tube`](#u-cc2720687a)、[`ball`](#u-983d586c36)、[`ring`](#u-d39c4aab73)、[`lathe`](#u-a3d25a3900)、[`cut`](#u-56c7fa4027)、[`rope`](#u-4aa70a7dd6)、[`around`](#u-13e18cc635)、[`warp`](#u-5bda16b15b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-deea8b0966"></a>L6–12 | 函数 | `dice(seed = 7)` | （待补） | ← [`gold`](#u-ac2b41ebf3) [`wreck`](#u-7a84fcb09c) [`nails`](#u-829900f83e) [`pin`](#u-13c644ca6f) [`shredder`](#u-95142dcea8) [`wolfTag`](#u-f6f78d8f50) …+17 |
| <a id="u-5f28471dc4"></a>L8–11 | 回调 | ↳ `(returned fn)()` | （待补） |  |
| <a id="u-1f1dda8a51"></a>L14–23 | 函数 | `sheet(width, height, draw, color = true)` | （待补） | ← [`wheel`](#u-a630bfa03b) [`BACK`](#u-9198899b3e) [`PAGE`](#u-7ed4a608a2) [`face`](#u-2d5316fa2a) [`grain`](#u-e066b7cd9d) [`planks`](#u-76f236e3e9) …+7 |
| <a id="u-e066b7cd9d"></a>L25–35 | const | `grain` | （待补） | → [`sheet`](#u-1f1dda8a51) [`dice`](#u-deea8b0966) |
| <a id="u-939a057bbb"></a>L25–35 | 回调 | ↳ `sheet(512) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-76f236e3e9"></a>L37–52 | const | `planks` | （待补） | → [`sheet`](#u-1f1dda8a51) [`dice`](#u-deea8b0966) |
| <a id="u-7ae530b42b"></a>L37–52 | 回调 | ↳ `sheet(512) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0783aa2f7e"></a>L54–56 | 函数 | `metal(color = 0x9aa4b0, rough = 0.38, more = {})` | （待补） | ← [`IRON`](#u-7ed8270c6c) [`BRASS`](#u-1546fa6d08) [`DARK`](#u-ad6e3137b3) [`chestLid`](#u-b02b44543e) [`wheel`](#u-a630bfa03b) [`pointer`](#u-9c43800cf9) …+31 |
| <a id="u-e658b54114"></a>L57–59 | 函数 | `paint(color, rough = 0.55, more = {})` | ⚠️（代码已改，这段说明待核对）把立绘染成残响：换色留明暗、两侧化开、背后垫两层错开的重影，另画一张受击用的白影。 | ← [`bitingChest`](#u-a0d878fc7d) [`roll`](#u-9ce310786f) [`cardBack`](#u-02bcbcfd0d) [`FURNITURE.cup_ball`](#u-f30d5b426c) [`CORD`](#u-76144cc808) [`icepick`](#u-bc740648da) …+61 |
| <a id="u-334d7ae455"></a>L60–62 | 函数 | `wood(color = 0xffffff, more = {})` | （待补） | ← [`BOARD`](#u-357191fa48) [`chestLid`](#u-b02b44543e) [`wreck`](#u-7a84fcb09c) [`gavel`](#u-0db5798dbe) [`block`](#u-16e14f9fbc) [`arrowhead`](#u-5137b48051) …+11 |
| <a id="u-69d086ba37"></a>L63–65 | 函数 | `glow(color, power = 2.5)` | （待补） | ← [`wreck`](#u-7a84fcb09c) [`bitingChest`](#u-a0d878fc7d) [`tracerBelt`](#u-e0701e61a5) [`shredder`](#u-95142dcea8) [`doorbell`](#u-c00415eda0) [`monocle`](#u-ad19bb8fc0) …+7 |
| <a id="u-4d4212a1d0"></a>L66–68 | 函数 | `glass(color = 0xcfe8ff, opacity = 0.28)` | （待补） | ← [`GEAR.vial`](#u-f6ce0bf225) [`monocle`](#u-ad19bb8fc0) [`sandglass`](#u-1c5b02dfc5) [`terrarium`](#u-9dea4520c1) |
| <a id="u-9e31d7a9c5"></a>L69–71 | 函数 | `printed(texture, rough = 0.7)` | （待补） | ← [`wheel`](#u-a630bfa03b) [`cardBack`](#u-02bcbcfd0d) [`shredder`](#u-95142dcea8) [`pocketWatch`](#u-5e92e30e68) [`pouch`](#u-9258fa0d76) [`openBook`](#u-d8fc0a684c) …+7 |
| <a id="u-19e134baaf"></a>L74–77 | 函数 | `put(shape, material, at = [0, 0, 0], turn = [0, 0, 0])` | （待补） | → [`place`](#u-b2a4c2c4e9)<br>← [`chestBody`](#u-f850d5c2d7) [`chestLid`](#u-b02b44543e) [`gold`](#u-ac2b41ebf3) [`wreck`](#u-7a84fcb09c) [`bitingChest`](#u-a0d878fc7d) [`gavel`](#u-0db5798dbe) …+93 |
| <a id="u-b2a4c2c4e9"></a>L79–84 | 函数 | `place(thing, at = [0, 0, 0], turn = [0, 0, 0], size = 1)` | （待补） | ← [`chestLid`](#u-b02b44543e) [`chest`](#u-bb20ac389f) [`bitingChest`](#u-a0d878fc7d) [`gavel`](#u-0db5798dbe) [`face`](#u-109aa04d52) [`vault`](#u-0f4a8061a5) …+34 |
| <a id="u-cc4222436e"></a>L86 | 函数 | `group(...parts)` | （待补） | ← [`chestBody`](#u-f850d5c2d7) [`chest`](#u-bb20ac389f) [`bitingChest`](#u-a0d878fc7d) [`mimic_body`](#u-0a307e9ff8) [`mimic_teeth`](#u-f205118e71) [`gavel`](#u-0db5798dbe) …+77 |
| <a id="u-9830f9d23a"></a>L87 | 函数 | `box(x, y, z, round = 0.04)` | （待补） | ← [`chestBody`](#u-f850d5c2d7) [`chestLid`](#u-b02b44543e) [`wreck`](#u-7a84fcb09c) [`bitingChest`](#u-a0d878fc7d) [`wheel`](#u-a630bfa03b) [`cube`](#u-73882cbb65) …+40 |
| <a id="u-cc2720687a"></a>L88–89 | 函数 | `tube(top, bottom, high, sides = 64, open = false)` | （待补） | ← [`chestLid`](#u-b02b44543e) [`gold`](#u-ac2b41ebf3) [`gavel`](#u-0db5798dbe) [`block`](#u-16e14f9fbc) [`wheel`](#u-a630bfa03b) [`vault`](#u-0f4a8061a5) …+35 |
| <a id="u-983d586c36"></a>L90 | 函数 | `ball(radius, wide = 48, high = 32)` | （待补） | ← [`chestBody`](#u-f850d5c2d7) [`wreck`](#u-7a84fcb09c) [`wheel`](#u-a630bfa03b) [`pointer`](#u-9c43800cf9) [`face`](#u-109aa04d52) [`vault`](#u-0f4a8061a5) …+20 |
| <a id="u-d39c4aab73"></a>L91 | 函数 | `ring(radius, thick, arc = Math.PI * 2)` | （待补） | ← [`chestBody`](#u-f850d5c2d7) [`wheel`](#u-a630bfa03b) [`cup`](#u-7b370667d0) [`arrowhead`](#u-5137b48051) [`lantern`](#u-25529749ba) [`anchor`](#u-903cf13a57) …+25 |
| <a id="u-a3d25a3900"></a>L94–95 | 函数 | `lathe(points, sides = 72)` | （待补） | ← [`bitingChest`](#u-a0d878fc7d) [`gavel`](#u-0db5798dbe) [`block`](#u-16e14f9fbc) [`cup`](#u-7b370667d0) [`round`](#u-4ef906a817) [`arrowhead`](#u-5137b48051) …+22 |
| <a id="u-accb5384bd"></a>L95 | 回调 | ↳ `points.map(fn) callback([x, y])` | （内联小回调） |  |
| <a id="u-56c7fa4027"></a>L98–108 | 函数 | `cut(points, deep = 0.1, bevel = 0.02, smooth = false)` | （待补） | ← [`bitingChest`](#u-a0d878fc7d) [`pointer`](#u-9c43800cf9) [`blade`](#u-c1146632fb) [`arrowhead`](#u-5137b48051) [`icepick`](#u-bc740648da) [`geta`](#u-58e63e2a00) …+24 |
| <a id="u-0d5156136a"></a>L101 | 回调 | ↳ `points.map(fn) callback([x, y])` | （内联小回调） |  |
| <a id="u-cb78a238ba"></a>L101 | 回调 | ↳ `new THREE.CatmullRomCurve3( points.map(([x, y]) => new THRE…(p)` | （内联小回调） |  |
| <a id="u-3e7680888f"></a>L102 | 回调 | ↳ `points.map(fn) callback([x, y])` | （内联小回调） |  |
| <a id="u-4aa70a7dd6"></a>L111–114 | 函数 | `rope(points, thick = 0.05, closed = false)` | （待补） | ← [`icepick`](#u-bc740648da) [`redWire`](#u-adbf1016d5) [`cap`](#u-d29b6fa2ee) [`lantern`](#u-25529749ba) [`sled`](#u-a1455c8bdd) [`geta`](#u-58e63e2a00) …+19 |
| <a id="u-1cbb7e5c82"></a>L112 | 回调 | ↳ `points.map(fn) callback(point)` | （内联小回调） |  |
| <a id="u-13e18cc635"></a>L117–125 | 函数 | `around(count, make)` | （待补） | ← [`sandglass`](#u-1c5b02dfc5) [`claw`](#u-c8b7c4db50) [`herbalTea`](#u-27e095a436) |
| <a id="u-5bda16b15b"></a>L128–136 | 函数 | `warp(shape, bend)` | （待补） | ← [`clapper`](#u-a0ef1869f7) [`hand`](#u-bf95804033) [`husk`](#u-ef0644aee9) [`leafOf`](#u-f1d266fe76) [`page`](#u-45ca6b3551) [`wheat`](#u-ab1eb5c73c) …+8 |

### `design/props/page.html` <a id="f-130ff5724a"></a>

> （小结待补）

- 类型 html · 11 行 · 303 字节 · blob `3212871403` · 解析：parse5 · 索引单元 11
- 被引用：[`design/props/render.mjs`](#f-54f8fbfdf4)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-0b6647ad65"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-748faba2f2"></a>L2 | 结构 | `<html>` |  |
| <a id="u-71d3885b29"></a>L3 | 结构 | `<head>` |  |
| <a id="u-c8d5512b46"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-2efb23c019"></a>L5 | head | `title: 物件渲染` |  |
| <a id="u-87e97c3918"></a>L6 | script | `script (inline) [type=importmap]` | （待补） |
| <a id="u-90339d2b05"></a>L7 | 结构 | `</head>` |  |
| <a id="u-37ae045664"></a>L8 | 结构 | `<body>` |  |
| <a id="u-e9974499ab"></a>L9 | script | `script /page.js [type=module]` |  |
| <a id="u-deab547540"></a>L10 | 结构 | `</body>` |  |
| <a id="u-eaf967a51c"></a>L11 | 结构 | `</html>` |  |

### `design/props/page.js` <a id="f-eba893d339"></a>

> （小结待补）

- 类型 js · 73 行 · 3,374 字节 · blob `ca6b27d7a3` · 解析：acorn (module) · 索引单元 28
- 引用：[`design/props/furniture.js`](#f-5f802f1cd2)、[`design/props/gear.js`](#f-6fa7152dff)、[`design/props/keepsakes.js`](#f-689a888eaa)、[`design/props/render.mjs`](#f-54f8fbfdf4)、[`design/props/rooms-a.js`](#f-c56615c310)、[`design/props/rooms-b.js`](#f-a2f8e5b5f8)、[`design/props/rooms-c.js`](#f-1d591464a8)、[`design/props/trinkets.js`](#f-f34c8c6b53)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d3913e8d48"></a>L2 | `three` | `THREE` | 外部模块 |
| <a id="u-6beada0ad5"></a>L3 | `three/addons/environments/RoomEnvironment.js` | `RoomEnvironment` | 外部模块 |
| <a id="u-54815f6307"></a>L4 | `./furniture.js` | `FURNITURE` | [`design/props/furniture.js`](#f-5f802f1cd2) |
| <a id="u-318391ab5b"></a>L5 | `./gear.js` | `GEAR` | [`design/props/gear.js`](#f-6fa7152dff) |
| <a id="u-cc45109278"></a>L6 | `./keepsakes.js` | `KEEPSAKES` | [`design/props/keepsakes.js`](#f-689a888eaa) |
| <a id="u-615b8f2f4f"></a>L7 | `./rooms-a.js` | `ROOMS_A` | [`design/props/rooms-a.js`](#f-c56615c310) |
| <a id="u-bf8b5e5ebf"></a>L8 | `./rooms-b.js` | `ROOMS_B` | [`design/props/rooms-b.js`](#f-a2f8e5b5f8) |
| <a id="u-6e613309cd"></a>L9 | `./rooms-c.js` | `ROOMS_C` | [`design/props/rooms-c.js`](#f-1d591464a8) |
| <a id="u-793f98667d"></a>L10 | `./trinkets.js` | `TRINKETS` | [`design/props/trinkets.js`](#f-f34c8c6b53) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-baa091f5db"></a>L12 | const | `SIDE` | （待补） |  |
| <a id="u-efcac973fb"></a>L13 | const | `SETS` 键：`relics` `props` | （待补） |  |
| <a id="u-8574a92d24"></a>L14 | const | `canvas` | （待补） |  |
| <a id="u-321104993d"></a>L15 | const | `renderer` | （待补） |  |
| <a id="u-87059b18a2"></a>L16 | 语句 | `renderer.setSize(SIDE)` | （待补） |  |
| <a id="u-5348a4515e"></a>L17 | 语句 | `renderer.toneMapping =` | （待补） |  |
| <a id="u-23a9e905e5"></a>L18 | 语句 | `renderer.toneMappingExposure =` | （待补） |  |
| <a id="u-f1d4b9bf57"></a>L19 | 语句 | `renderer.shadowMap.enabled =` | （待补） |  |
| <a id="u-8aaf652cb3"></a>L20 | 语句 | `renderer.shadowMap.type =` | （待补） |  |
| <a id="u-77bdae78db"></a>L21 | const | `around` | （待补） |  |
| <a id="u-99e638bb04"></a>L23–34 | 函数 | `lights(scene, span)` | （待补） | ← [`shoot`](#u-12c7497345) |
| <a id="u-12c7497345"></a>L37–58 | 函数 | `shoot({ model, from = [0.75, 0.62, 1], frame, flat = false })` | （待补） | → [`lights`](#u-99e638bb04)<br>← [`for (… of Object.entries(SETS[asked.get('set')]))`](#u-b84c2bbd6e) |
| <a id="u-15e5c2d41f"></a>L42–45 | 回调 | ↳ `model.traverse(fn) callback(part)` | （待补） |  |
| <a id="u-ac157ffa2f"></a>L60 | const | `asked` | （待补） |  |
| <a id="u-8e7c3d5d14"></a>L61 | const | `only` | （待补） |  |
| <a id="u-e8fc7660f6"></a>L62 | const | `troubles` | （待补） |  |
| <a id="u-b84c2bbd6e"></a>L63–72 | 语句 | `for (… of Object.entries(SETS[asked.get('set')]))` | （待补） | → [`shoot`](#u-12c7497345) |
| <a id="u-15abcd4552"></a>L67 | 回调 | ↳ `Promise(fn) callback(ready)` | （内联小回调） |  |
| <a id="u-2d08a79f1d"></a>L73 | 语句 | `fetch('/done')` | （待补） |  |

### `design/props/render.mjs` <a id="f-54f8fbfdf4"></a>

> （小结待补）

- 类型 js · 56 行 · 2,315 字节 · blob `352b22e7fd` · 解析：acorn (module) · 索引单元 17
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/page.js`](#f-eba893d339)
- 引用：[`design/props/bake.py`](#f-4b0f279e09)、[`design/props/page.html`](#f-130ff5724a)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1cbfd591fc"></a>L7 | `node:child_process` | `spawn` | 外部模块 |
| <a id="u-9a03e30f72"></a>L8 | `node:fs` | `fs` | 外部模块 |
| <a id="u-fe9a4bc2d0"></a>L9 | `node:http` | `http` | 外部模块 |
| <a id="u-f17d066173"></a>L10 | `node:path` | `path` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a997da99a1"></a>L12 | const | `EDGE` | （待补） |  |
| <a id="u-cf3a9243d9"></a>L13 | const | `[three, set, out, only = '', browser = EDGE]` | （待补） |  |
| <a id="u-b88bdb1e05"></a>L14 | const | `TYPES` 键：`.js` `.html` | （待补） |  |
| <a id="u-35899aaeda"></a>L15 | 语句 | `fs.mkdirSync(out)` | （待补） |  |
| <a id="u-b8eae1a121"></a>L16 | let | `count` | ⚠️（代码已改，这段说明待核对）给每张交出去的卡编号，用来对上回来的结果。 |  |
| <a id="u-0c1e536ece"></a>L18–22 | 函数 | `async bodyOf(request)` | （待补） | ← [`server`](#u-7b0496b1b6) |
| <a id="u-92b22e5797"></a>L24–28 | 函数 | `fileOf(pathname)` | （待补） | ← [`server`](#u-7b0496b1b6) |
| <a id="u-7b0496b1b6"></a>L30–50 | const | `server` | （待补） | → [`bodyOf`](#u-0c1e536ece) [`fileOf`](#u-92b22e5797) |
| <a id="u-1c827c4ee2"></a>L30–50 | 回调 | ↳ `async http.createServer(fn) callback(request, response)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-eef9e28f33"></a>L46–49 | 回调 | 　↳ `fs.readFile(fileOf(url.pathname)) callback(error, data)` | （待补） |  |
| <a id="u-274393086b"></a>L52 | 语句 | `Promise(fn)` | （待补） |  |
| <a id="u-546d6f57e5"></a>L52 | 回调 | ↳ `Promise(fn) callback(ready)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-401f1ce3a1"></a>L53–56 | const | `child` | （待补） |  |

### `design/props/rooms-a.js` <a id="f-c56615c310"></a>

> （小结待补）

- 类型 js · 225 行 · 10,176 字节 · blob `69814c38bc` · 解析：acorn (module) · 索引单元 38
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/page.js`](#f-eba893d339)
- 引用：[`design/props/furniture.js`](#f-5f802f1cd2)、[`design/props/kit.js`](#f-2687ab19b3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-080380923b"></a>L2 | `three` | `THREE` | 外部模块 |
| <a id="u-a07d8e9ea2"></a>L3 | `./furniture.js` | `bitingChest` | [`design/props/furniture.js`](#f-5f802f1cd2) |
| <a id="u-a5768bdc0b"></a>L4 | `./kit.js` | `ball, box, cut, dice, glow, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, warp` | [`design/props/kit.js`](#f-2687ab19b3) |

**导出**：[`ROOMS_A`](#u-1cef690524)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d640b792b7"></a>L6 | const | `IRON` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-b27d510bf7"></a>L7 | const | `DARK` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-b486bca1f6"></a>L8 | const | `BRASS` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-749abfe83c"></a>L9 | const | `FRONT` | （待补） |  |
| <a id="u-9b3937abc8"></a>L11–32 | const | `KRAFT` | （待补） | → [`sheet`](#u-1f1dda8a51) [`dice`](#u-deea8b0966) |
| <a id="u-c67ecf113f"></a>L11–32 | 回调 | ↳ `sheet(900) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fe52c205d1"></a>L34 | const | `FILE` 键：`center` `radius` | （待补） |  |
| <a id="u-9258fa0d76"></a>L37–45 | 函数 | `pouch()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`printed`](#u-9e31d7a9c5) [`tube`](#u-cc2720687a) |
| <a id="u-3c23c70a0d"></a>L47–54 | 函数 | `flap()` | （待补） | → [`cut`](#u-56c7fa4027) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`paint`](#u-e658b54114) [`tube`](#u-cc2720687a) [`rope`](#u-4aa70a7dd6) |
| <a id="u-3f00b90691"></a>L56 | const | `GLOVE` 键：`sleeve` `hand` | （待补） | → [`paint`](#u-e658b54114) |
| <a id="u-3f340c8e7f"></a>L58–59 | 函数 | `bone(points, thick)` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`rope`](#u-4aa70a7dd6) [`ball`](#u-983d586c36)<br>← [`hand`](#u-bf95804033) [`rock`](#u-cce392f2ba) [`paper`](#u-71deb4cfeb) [`scissors`](#u-023c81696b) |
| <a id="u-bf95804033"></a>L62–76 | 函数 | `hand(fingers, spread)` | （待补） | → [`warp`](#u-5bda16b15b) [`ball`](#u-983d586c36) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) [`ring`](#u-d39c4aab73) …+2<br>← [`rock`](#u-cce392f2ba) [`paper`](#u-71deb4cfeb) [`scissors`](#u-023c81696b) |
| <a id="u-df9127a8fd"></a>L63 | 回调 | ↳ `warp(ball(1)) callback(x, y, z)` | （内联小回调） |  |
| <a id="u-d580e6eb47"></a>L68–74 | 回调 | ↳ `fingers.forEach(fn) callback(straight, i)` | （待补） |  |
| <a id="u-cce392f2ba"></a>L78–82 | 函数 | `rock()` | （待补） | → [`hand`](#u-bf95804033) [`bone`](#u-3f340c8e7f) |
| <a id="u-71deb4cfeb"></a>L84–88 | 函数 | `paper()` | （待补） | → [`hand`](#u-bf95804033) [`bone`](#u-3f340c8e7f) |
| <a id="u-023c81696b"></a>L90–94 | 函数 | `scissors()` | （待补） | → [`hand`](#u-bf95804033) [`bone`](#u-3f340c8e7f) |
| <a id="u-a1f83325f6"></a>L96 | const | `BOTTLE` 键：`center` `radius` | （待补） |  |
| <a id="u-fa033f5f03"></a>L99–113 | 函数 | `bottle(thick, color)` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) [`clear`](#u-908cbe404e) [`ring`](#u-d39c4aab73) [`box`](#u-9830f9d23a) …+1<br>← [`ROOMS_A.bottle_thin`](#u-bccc71b53a) [`ROOMS_A.bottle_middle`](#u-9c09e07393) [`ROOMS_A.bottle_thick`](#u-7088ffeb26) |
| <a id="u-407e201cbf"></a>L102 | 回调 | ↳ `outer.slice(1, 7).map(fn) callback([x, y], i)` | （内联小回调） |  |
| <a id="u-908cbe404e"></a>L103–105 | 函数 | ↳ `clear(opacity)` | （待补） | ← [`bottle`](#u-fa033f5f03) |
| <a id="u-14259b1172"></a>L115–128 | 函数 | `shards()` | （待补） | → [`dice`](#u-deea8b0966) [`cut`](#u-56c7fa4027) [`put`](#u-19e134baaf) |
| <a id="u-34e0931da1"></a>L130 | const | `BOMB` 键：`center` `radius` | （待补） |  |
| <a id="u-77c7e08045"></a>L133–144 | 函数 | `bombCase()` | （待补） | → [`metal`](#u-0783aa2f7e) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`paint`](#u-e658b54114) [`tube`](#u-cc2720687a) |
| <a id="u-a5a013b9a4"></a>L146–150 | 函数 | `bombPanel()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`paint`](#u-e658b54114) [`ball`](#u-983d586c36) [`glow`](#u-69d086ba37) |
| <a id="u-04f7d74880"></a>L152 | const | `STOVE` 键：`center` `radius` | （待补） |  |
| <a id="u-206114ab17"></a>L154–165 | 函数 | `furnace()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`tube`](#u-cc2720687a) [`ring`](#u-d39c4aab73) |
| <a id="u-0d4835effb"></a>L167–179 | 函数 | `furnaceFire()` | （待补） | → [`dice`](#u-deea8b0966) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) [`glow`](#u-69d086ba37) [`cut`](#u-56c7fa4027) |
| <a id="u-805852a6ce"></a>L181–187 | 函数 | `mold()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`glow`](#u-69d086ba37) [`tube`](#u-cc2720687a) |
| <a id="u-ef0644aee9"></a>L190–206 | 函数 | `husk()` | （待补） | → [`warp`](#u-5bda16b15b) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) [`glow`](#u-69d086ba37) |
| <a id="u-fc2434dea5"></a>L197 | 回调 | ↳ `warp(new THREE.SphereGeometry(size, 40, 24, …) callback(x, y, z)` | （内联小回调） |  |
| <a id="u-1cef690524"></a>L208–225 | const | `ROOMS_A` 键：`file_pouch` `file_flap` `...bitingChest()` `hand_rock` `hand_paper` `hand_scissors` `bottle_thin` `bottle_middle` `bottle_thick` `bottle_shards` `bomb_case` `bomb_panel` … | （待补） | → [`bitingChest`](#u-a0d878fc7d) |
| <a id="u-bccc71b53a"></a>L215 | 函数 | ↳ `ROOMS_A.bottle_thin()` | （待补） | → [`bottle`](#u-fa033f5f03) |
| <a id="u-9c09e07393"></a>L216 | 函数 | ↳ `ROOMS_A.bottle_middle()` | （待补） | → [`bottle`](#u-fa033f5f03) |
| <a id="u-7088ffeb26"></a>L217 | 函数 | ↳ `ROOMS_A.bottle_thick()` | （待补） | → [`bottle`](#u-fa033f5f03) |

### `design/props/rooms-b.js` <a id="f-a2f8e5b5f8"></a>

> （小结待补）

- 类型 js · 345 行 · 14,969 字节 · blob `ce0c453310` · 解析：acorn (module) · 索引单元 69
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/page.js`](#f-eba893d339)
- 引用：[`design/props/kit.js`](#f-2687ab19b3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a86f29de87"></a>L2 | `three` | `THREE` | 外部模块 |
| <a id="u-8ca8b4770a"></a>L3 | `./kit.js` | `around, ball, box, cut, dice, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, warp, wood` | [`design/props/kit.js`](#f-2687ab19b3) |

**导出**：[`ROOMS_B`](#u-6a3d80ec15)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0c1b586efd"></a>L5 | const | `IRON` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-7e233509a9"></a>L6 | const | `DARK` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-533c7010d5"></a>L7 | const | `BRASS` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-036b6e6dd1"></a>L8 | const | `PAPER` | （待补） | → [`paint`](#u-e658b54114) |
| <a id="u-e5c6640e31"></a>L9 | const | `LEAF` | （待补） | → [`paint`](#u-e658b54114) |
| <a id="u-4ecdc7e766"></a>L10 | const | `FRONT` | （待补） |  |
| <a id="u-68df294a9f"></a>L11 | 函数 | `flatly(radius, center = [0, 0, 0])` | （待补） | ← [`dialRing`](#u-1e88837893) [`MAIL`](#u-f783c1ee7c) [`DIAL`](#u-1aca877d32) [`SWORD`](#u-42e7322d6c) [`gate`](#u-b87f22019f) |
| <a id="u-057c871d3c"></a>L13–18 | const | `SIGNS` | （待补） |  |
| <a id="u-1e88837893"></a>L21–33 | 函数 | `dialRing(index)` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`metal`](#u-0783aa2f7e) [`ring`](#u-d39c4aab73) [`cut`](#u-56c7fa4027) [`flatly`](#u-68df294a9f)<br>← [`ROOMS_B.lock_ring_1`](#u-13d8500acc) [`ROOMS_B.lock_ring_2`](#u-ed01c5f776) [`ROOMS_B.lock_ring_3`](#u-fb8d073c5e) |
| <a id="u-3d1b443b0a"></a>L35–39 | 函数 | `paddle()` | （待补） | → [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`ring`](#u-d39c4aab73) [`box`](#u-9830f9d23a) …+1 |
| <a id="u-345be55660"></a>L41–54 | const | `TEXT` | （待补） | → [`sheet`](#u-1f1dda8a51) [`dice`](#u-deea8b0966) |
| <a id="u-33709414e1"></a>L41–54 | 回调 | ↳ `sheet(800) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f1d266fe76"></a>L56–62 | 函数 | `leafOf(side)` | （待补） | → [`warp`](#u-5bda16b15b)<br>← [`openBook`](#u-d8fc0a684c) |
| <a id="u-0b0794ab25"></a>L58–61 | 回调 | ↳ `warp(shape) callback(x, y)` | （待补） |  |
| <a id="u-0be30f2be2"></a>L64 | const | `BOOK` 键：`from` `frame` | （待补） |  |
| <a id="u-d8fc0a684c"></a>L66–75 | 函数 | `openBook()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`leafOf`](#u-f1d266fe76) [`printed`](#u-9e31d7a9c5) …+2 |
| <a id="u-45ca6b3551"></a>L77–80 | 函数 | `page()` | （待补） | → [`warp`](#u-5bda16b15b) [`put`](#u-19e134baaf) [`printed`](#u-9e31d7a9c5) |
| <a id="u-fb108707bb"></a>L78 | 回调 | ↳ `warp(new THREE.PlaneGeometry(1.6, 2.2, 40, 4…) callback(x, y)` | （内联小回调） |  |
| <a id="u-b6e2caf556"></a>L82 | const | `BELL` 键：`from` `frame` | （待补） |  |
| <a id="u-61a9ee3ec0"></a>L84–90 | 函数 | `bell()` | （待补） | → [`lathe`](#u-a3d25a3900) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`metal`](#u-0783aa2f7e) [`ring`](#u-d39c4aab73) |
| <a id="u-6c4f4f8126"></a>L92–95 | 函数 | `bellTongue()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) |
| <a id="u-a634c0c6b5"></a>L97–111 | 函数 | `sickle()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`cut`](#u-56c7fa4027) [`tube`](#u-cc2720687a) [`wood`](#u-334d7ae455) |
| <a id="u-ab1eb5c73c"></a>L114–129 | 函数 | `wheat(lean)` | （待补） | → [`dice`](#u-deea8b0966) [`paint`](#u-e658b54114) [`warp`](#u-5bda16b15b) [`ball`](#u-983d586c36) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) …+1<br>← [`ROOMS_B.wheat_up`](#u-4dd2504d13) [`ROOMS_B.wheat_down`](#u-7cd38ce38b) |
| <a id="u-2397902c99"></a>L118 | 回调 | ↳ `warp(ball(0.075, 10, 8)) callback(x, y, z)` | （内联小回调） |  |
| <a id="u-3172e78425"></a>L131 | const | `POT` 键：`from` `frame` | （待补） |  |
| <a id="u-0ed535ce32"></a>L133–140 | 函数 | `pot()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) |
| <a id="u-7450047a1c"></a>L142 | const | `blade` | （待补） | → [`cut`](#u-56c7fa4027) |
| <a id="u-e47e866eac"></a>L144–148 | 函数 | `sprout()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`rope`](#u-4aa70a7dd6) |
| <a id="u-8ba752b08c"></a>L151–162 | 函数 | `cardBranch()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`rope`](#u-4aa70a7dd6) [`box`](#u-9830f9d23a) [`place`](#u-b2a4c2c4e9) |
| <a id="u-c8b7c4db50"></a>L164–170 | 函数 | `claw()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`tube`](#u-cc2720687a) [`paint`](#u-e658b54114) [`cut`](#u-56c7fa4027) [`around`](#u-13e18cc635) |
| <a id="u-efcc65e453"></a>L168 | 回调 | ↳ `around(3) callback()` | （内联小回调） |  |
| <a id="u-f783c1ee7c"></a>L172 | const | `MAIL` | （待补） | → [`flatly`](#u-68df294a9f) |
| <a id="u-e23b513a2f"></a>L174–180 | 函数 | `envelope()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`paint`](#u-e658b54114) [`cut`](#u-56c7fa4027) |
| <a id="u-36733aee4a"></a>L182–195 | 函数 | `waxSeal(broken)` | （待补） | → [`dice`](#u-deea8b0966) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`cut`](#u-56c7fa4027) [`ring`](#u-d39c4aab73) [`half`](#u-91e0d570f7) …+1<br>← [`ROOMS_B.seal`](#u-a5ac297bc3) [`ROOMS_B.seal_broken`](#u-ddbe987475) |
| <a id="u-91e0d570f7"></a>L187–190 | 函数 | ↳ `half(side)` | （待补） | → [`cut`](#u-56c7fa4027)<br>← [`waxSeal`](#u-36733aee4a) |
| <a id="u-50989b56ca"></a>L189 | 回调 | 　↳ `rim.filter(fn) callback([x])` | （内联小回调） |  |
| <a id="u-5133ebd0af"></a>L189 | 回调 | 　↳ `rim.filter(([x]) => x * side > 0.12).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-43a0a0eda4"></a>L197–217 | const | `CLOCK` | （待补） | → [`sheet`](#u-1f1dda8a51) |
| <a id="u-4d9af825c4"></a>L197–217 | 回调 | ↳ `sheet(1024) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-92af8af13e"></a>L205–210 | 回调 | 　↳ `['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', '…(name, i)` | （待补） |  |
| <a id="u-1aca877d32"></a>L219 | const | `DIAL` | （待补） | → [`flatly`](#u-68df294a9f) |
| <a id="u-288d7920ef"></a>L221–225 | 函数 | `clockFace()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`printed`](#u-9e31d7a9c5) [`ring`](#u-d39c4aab73) |
| <a id="u-d02e55f5c1"></a>L227–231 | 函数 | `clockHand(long, wide, material)` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`cut`](#u-56c7fa4027) [`ball`](#u-983d586c36)<br>← [`ROOMS_B.clock_hour`](#u-0ff3516d17) [`ROOMS_B.clock_second`](#u-fa00d47f96) |
| <a id="u-ccb3e6b925"></a>L233–240 | 函数 | `tuningFork()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`rope`](#u-4aa70a7dd6) [`tube`](#u-cc2720687a) [`ball`](#u-983d586c36) |
| <a id="u-e6804d3df4"></a>L242–264 | const | `WANTED` | （待补） | → [`sheet`](#u-1f1dda8a51) |
| <a id="u-77e1f69ed9"></a>L242–264 | 回调 | ↳ `sheet(800) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d2a0ab932b"></a>L266–269 | 函数 | `poster()` | （待补） | → [`warp`](#u-5bda16b15b) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`printed`](#u-9e31d7a9c5) [`tube`](#u-cc2720687a) |
| <a id="u-5d48c7b08c"></a>L267 | 回调 | ↳ `warp(new THREE.PlaneGeometry(2, 2.6, 40, 40)) callback(x, y)` | （内联小回调） |  |
| <a id="u-6723af87cd"></a>L271–279 | 函数 | `cash()` | （待补） | → [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`paint`](#u-e658b54114) |
| <a id="u-af889f54da"></a>L281–286 | 函数 | `bill()` | （待补） | → [`warp`](#u-5bda16b15b) [`put`](#u-19e134baaf) [`ring`](#u-d39c4aab73) [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`printed`](#u-9e31d7a9c5) …+1 |
| <a id="u-c89a355497"></a>L282 | 回调 | ↳ `warp(new THREE.PlaneGeometry(1.7, 2.6, 30, 4…) callback(x, y)` | （内联小回调） |  |
| <a id="u-42e7322d6c"></a>L288 | const | `SWORD` | （待补） | → [`flatly`](#u-68df294a9f) |
| <a id="u-9f021b7343"></a>L290–297 | 函数 | `sword()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`cut`](#u-56c7fa4027) [`metal`](#u-0783aa2f7e) [`box`](#u-9830f9d23a) [`tube`](#u-cc2720687a) …+4 |
| <a id="u-e395799ca6"></a>L299–303 | 函数 | `sheath()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`paint`](#u-e658b54114) [`place`](#u-b2a4c2c4e9) |
| <a id="u-b87f22019f"></a>L305–313 | 函数 | `gate(side)` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`tube`](#u-cc2720687a) [`flatly`](#u-68df294a9f)<br>← [`ROOMS_B.gate_left`](#u-7b600e3fbb) [`ROOMS_B.gate_right`](#u-1e20778c62) |
| <a id="u-6a3d80ec15"></a>L315–345 | const | `ROOMS_B` 键：`lock_ring_1` `lock_ring_2` `lock_ring_3` `paddle` `book_open` `book_page` `bell_body` `bell_tongue` `sickle` `wheat_up` `wheat_down` `pot` … | （待补） |  |
| <a id="u-13d8500acc"></a>L316 | 函数 | ↳ `ROOMS_B.lock_ring_1()` | （待补） | → [`dialRing`](#u-1e88837893) |
| <a id="u-ed01c5f776"></a>L317 | 函数 | ↳ `ROOMS_B.lock_ring_2()` | （待补） | → [`dialRing`](#u-1e88837893) |
| <a id="u-fb8d073c5e"></a>L318 | 函数 | ↳ `ROOMS_B.lock_ring_3()` | （待补） | → [`dialRing`](#u-1e88837893) |
| <a id="u-4dd2504d13"></a>L325 | 函数 | ↳ `ROOMS_B.wheat_up()` | （待补） | → [`wheat`](#u-ab1eb5c73c) |
| <a id="u-7cd38ce38b"></a>L326 | 函数 | ↳ `ROOMS_B.wheat_down()` | （待补） | → [`wheat`](#u-ab1eb5c73c) |
| <a id="u-a5ac297bc3"></a>L332 | 函数 | ↳ `ROOMS_B.seal()` | （待补） | → [`waxSeal`](#u-36733aee4a) |
| <a id="u-ddbe987475"></a>L333 | 函数 | ↳ `ROOMS_B.seal_broken()` | （待补） | → [`waxSeal`](#u-36733aee4a) |
| <a id="u-0ff3516d17"></a>L335 | 函数 | ↳ `ROOMS_B.clock_hour()` | （待补） | → [`clockHand`](#u-d02e55f5c1) |
| <a id="u-fa00d47f96"></a>L336 | 函数 | ↳ `ROOMS_B.clock_second()` | （待补） | → [`clockHand`](#u-d02e55f5c1) [`paint`](#u-e658b54114) |
| <a id="u-7b600e3fbb"></a>L343 | 函数 | ↳ `ROOMS_B.gate_left()` | （待补） | → [`gate`](#u-b87f22019f) |
| <a id="u-1e20778c62"></a>L344 | 函数 | ↳ `ROOMS_B.gate_right()` | （待补） | → [`gate`](#u-b87f22019f) |

### `design/props/rooms-c.js` <a id="f-1d591464a8"></a>

> （小结待补）

- 类型 js · 96 行 · 4,958 字节 · blob `9e1c0cafe7` · 解析：acorn (module) · 索引单元 15
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/page.js`](#f-eba893d339)
- 引用：[`design/props/kit.js`](#f-2687ab19b3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-33f3f6890c"></a>L2 | `three` | `THREE` | 外部模块 |
| <a id="u-e605b60e08"></a>L3 | `./kit.js` | `ball, box, dice, group, lathe, metal, paint, place, put, ring, rope, tube, warp, wood` | [`design/props/kit.js`](#f-2687ab19b3) |

**导出**：[`ROOMS_C`](#u-94db2be540)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2e9367e1ad"></a>L5 | const | `BRASS` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-572f786e8d"></a>L6 | const | `CORD` | （待补） | → [`paint`](#u-e658b54114) |
| <a id="u-a330802632"></a>L9–32 | 函数 | `bountyBag()` | （待补） | → [`paint`](#u-e658b54114) [`warp`](#u-5bda16b15b) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`ring`](#u-d39c4aab73) [`rope`](#u-4aa70a7dd6) …+2 |
| <a id="u-872ca1c69e"></a>L11–17 | 函数 | ↳ `wrinkle(x, y, z)` | （待补） |  |
| <a id="u-bde862c813"></a>L19 | 回调 | ↳ `[[0, -1.1], [0.7, -1.08], [1.15, -0.75], [1.28, -0.2], [1.0…([x, y])` | （内联小回调） |  |
| <a id="u-37dce53011"></a>L35–58 | 函数 | `feedBowl()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) [`ring`](#u-d39c4aab73) [`dice`](#u-deea8b0966) …+3 |
| <a id="u-eed349edcb"></a>L46 | 回调 | ↳ `warp(ball(0.075, 10, 8)) callback(x, y, z)` | （内联小回调） |  |
| <a id="u-7cfc747c15"></a>L60 | const | `CELL` 键：`from` `frame` | （待补） |  |
| <a id="u-05b4e117fc"></a>L61 | const | `OAK` | （待补） | → [`wood`](#u-334d7ae455) |
| <a id="u-0dcd30b57a"></a>L64–69 | 函数 | `panel()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`wood`](#u-334d7ae455) [`paint`](#u-e658b54114) [`rope`](#u-4aa70a7dd6)<br>← [`drawerDoor`](#u-e47ab2afc1) [`drawerOpen`](#u-fb5bb90b98) |
| <a id="u-e47ab2afc1"></a>L72–80 | 函数 | `drawerDoor()` | （待补） | → [`wood`](#u-334d7ae455) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`paint`](#u-e658b54114) [`place`](#u-b2a4c2c4e9) …+1 |
| <a id="u-fb5bb90b98"></a>L82–89 | 函数 | `drawerOpen()` | （待补） | → [`wood`](#u-334d7ae455) [`group`](#u-cc4222436e) [`place`](#u-b2a4c2c4e9) [`panel`](#u-0dcd30b57a) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) …+1 |
| <a id="u-94db2be540"></a>L91–96 | const | `ROOMS_C` 键：`bounty_bag` `feed_bowl` `drawer_door` `drawer_open` | （待补） |  |

### `design/props/shadow.py` <a id="f-52a2cccf63"></a>

> （小结待补）

- 类型 python · 54 行 · 2,498 字节 · blob `f862814ea8` · 解析：python ast · 索引单元 11
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a93dc2dc0f"></a>L1–5 | 语句 | `""" 讨债人的黑影：官方剧情立绘取上半身，压成近乎全黑，右上方勾一道暖光。 用法：python design/props/shadow.p` | （待补） |  |
| <a id="u-14993fb13e"></a>L6 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-8afd3e967b"></a>L7 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-2e01459cfe"></a>L9 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-81644930f7"></a>L10 | import | `from PIL import Image, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-15284e5897"></a>L12 | 赋值 | `SIDE` | （待补） |  |
| <a id="u-56bc8c4c06"></a>L14–18 | 赋值 | `PEOPLE` | （待补） |  |
| <a id="u-047efe6268"></a>L19 | 赋值 | `WARM` | （待补） |  |
| <a id="u-9772688b2c"></a>L22–42 | 函数 | `shade` | （待补） | ← [`main`](#u-ac619fe1c2) |
| <a id="u-ac619fe1c2"></a>L45–50 | 函数 | `main` | （待补） | → [`shade`](#u-9772688b2c)<br>← [`if __name__ == '__main__': main()`](#u-88b33835c5) |
| <a id="u-88b33835c5"></a>L53–54 | 语句 | `if __name__ == '__main__': main()` | ⚠️（代码已改，这段说明待核对）直接运行脚本时执行 `main`。 | → [`main`](#u-ac619fe1c2) |

### `design/props/sheet.py` <a id="f-9c23037375"></a>

> （小结待补）

- 类型 python · 17 行 · 709 字节 · blob `472e0fdebb` · 解析：python ast · 索引单元 11
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1181aa9028"></a>L1 | 语句 | `"""把渲染好的 PNG 拼成一张检查图。用法：python design/props/sheet.py PNG目录 输出.jpg"""` | （待补） |  |
| <a id="u-621ceb0185"></a>L2 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-85122083f0"></a>L3 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-c50903c3da"></a>L5 | import | `from PIL import Image, ImageDraw` | （仅为副作用导入） |  |
| <a id="u-db9dec0c36"></a>L7 | 赋值 | `SIDE` | （待补） |  |
| <a id="u-5ffa30fcf4"></a>L8 | 赋值 | `WIDE` | （待补） |  |
| <a id="u-9c46affa7d"></a>L9 | 赋值 | `files` | （待补） |  |
| <a id="u-a4ac80c5ee"></a>L10 | 赋值 | `board` | （待补） |  |
| <a id="u-f48140e17c"></a>L11 | 赋值 | `pen` | （待补） |  |
| <a id="u-07e932af11"></a>L12–16 | 语句 | `for index, path in enumerate(files): left, top = index % WIDE * SIDE,` | （待补） |  |
| <a id="u-b60463b144"></a>L17 | 语句 | `board.save(sys.argv[2], quality=90)` | （待补） |  |

### `design/props/trinkets.js` <a id="f-f34c8c6b53"></a>

> （小结待补）

- 类型 js · 295 行 · 14,585 字节 · blob `afa2eef7fa` · 解析：acorn (module) · 索引单元 39
- 被引用：[`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)、[`design/props/page.js`](#f-eba893d339)
- 引用：[`design/props/kit.js`](#f-2687ab19b3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-76b89d8e07"></a>L2 | `three` | `THREE` | 外部模块 |
| <a id="u-a117a4f314"></a>L3–4 | `./kit.js` | `around, ball, box, cut, dice, glass, glow, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, warp, wood` | [`design/props/kit.js`](#f-2687ab19b3) |

**导出**：[`TRINKETS`](#u-5ce8d839bf)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-56114c6f9d"></a>L6 | const | `IRON` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-67d1553c14"></a>L7 | const | `BRASS` | （待补） | → [`metal`](#u-0783aa2f7e) |
| <a id="u-21464691a1"></a>L8 | const | `SOIL` | （待补） | → [`paint`](#u-e658b54114) |
| <a id="u-1992d9d5a0"></a>L9 | const | `LEAF` | （待补） | → [`paint`](#u-e658b54114) |
| <a id="u-e8eac017ac"></a>L11–13 | 函数 | `leaf(long = 0.7, wide = 0.24)` | （待补） | → [`cut`](#u-56c7fa4027)<br>← [`compost`](#u-327a61ab28) [`terrarium`](#u-9dea4520c1) [`herbalTea`](#u-27e095a436) |
| <a id="u-66afb6e321"></a>L15–26 | 函数 | `daypack()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`rope`](#u-4aa70a7dd6) |
| <a id="u-327a61ab28"></a>L28–43 | 函数 | `compost()` | （待补） | → [`dice`](#u-deea8b0966) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) [`metal`](#u-0783aa2f7e) [`ring`](#u-d39c4aab73) …+4 |
| <a id="u-5c5acee701"></a>L45–59 | 函数 | `ash()` | （待补） | → [`dice`](#u-deea8b0966) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) [`paint`](#u-e658b54114) [`tube`](#u-cc2720687a) …+3 |
| <a id="u-b5680a749f"></a>L61–74 | 函数 | `sandbag()` | （待补） | → [`warp`](#u-5bda16b15b) [`square`](#u-64007140df) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`paint`](#u-e658b54114) [`rope`](#u-4aa70a7dd6) …+1 |
| <a id="u-8daeef096c"></a>L64–72 | 回调 | ↳ `sacks.forEach(fn) callback([x, y, z], i)` | （待补） |  |
| <a id="u-345391e5d1"></a>L65–68 | 回调 | 　↳ `warp(new THREE.SphereGeometry(1, 48, 32)) callback(u, v, w)` | （待补） |  |
| <a id="u-64007140df"></a>L66 | 函数 | 　　↳ `square(value, power)` | （待补） | ← [`sandbag`](#u-b5680a749f) |
| <a id="u-922ddcc9c4"></a>L76–88 | 函数 | `helmet()` | （待补） | → [`warp`](#u-5bda16b15b) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`ring`](#u-d39c4aab73) [`paint`](#u-e658b54114) [`box`](#u-9830f9d23a) …+1 |
| <a id="u-3d611cc78d"></a>L79 | 回调 | ↳ `warp(new THREE.SphereGeometry(1.2, 64, 48, 0…) callback(x, y, z)` | （内联小回调） |  |
| <a id="u-a0128a1020"></a>L80 | 回调 | ↳ `warp(new THREE.SphereGeometry(1.24, 48, 24, …) callback(x, y, z)` | （内联小回调） |  |
| <a id="u-b06425da1d"></a>L81 | 回调 | ↳ `warp(new THREE.SphereGeometry(1.25, 48, 24, …) callback(x, y, z)` | （内联小回调） |  |
| <a id="u-8eed239f61"></a>L90–98 | 函数 | `popsicle()` | （待补） | → [`cut`](#u-56c7fa4027) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`wood`](#u-334d7ae455) [`lathe`](#u-a3d25a3900) [`place`](#u-b2a4c2c4e9) |
| <a id="u-a377abce66"></a>L100–111 | const | `SIGN` | （待补） | → [`sheet`](#u-1f1dda8a51) |
| <a id="u-8f4153ee34"></a>L100–111 | 回调 | ↳ `sheet(1024) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-63e2d4c6b6"></a>L113–119 | 函数 | `keepOff()` | （待补） | → [`printed`](#u-9e31d7a9c5) [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`tube`](#u-cc2720687a) …+2 |
| <a id="u-9dea4520c1"></a>L121–142 | 函数 | `terrarium()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) [`tube`](#u-cc2720687a) [`paint`](#u-e658b54114) [`wood`](#u-334d7ae455) …+5 |
| <a id="u-546ddc4dd2"></a>L144–154 | 函数 | `ripple()` | （待补） | → [`warp`](#u-5bda16b15b) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`lathe`](#u-a3d25a3900) |
| <a id="u-7320cc4ab5"></a>L145–148 | 回调 | ↳ `warp(new THREE.RingGeometry(0.001, 2, 160, 1…) callback(x, y)` | （待补） |  |
| <a id="u-27e095a436"></a>L156–167 | 函数 | `herbalTea()` | （待补） | → [`lathe`](#u-a3d25a3900) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`paint`](#u-e658b54114) [`ring`](#u-d39c4aab73) [`around`](#u-13e18cc635) …+2 |
| <a id="u-0f21bac076"></a>L162 | 回调 | ↳ `around(10) callback()` | （内联小回调） |  |
| <a id="u-f38900f0a0"></a>L169–193 | 函数 | `suitcase()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`place`](#u-b2a4c2c4e9) [`warp`](#u-5bda16b15b) |
| <a id="u-dbcb98b237"></a>L181–191 | 回调 | ↳ `cloths.forEach(fn) callback(color, i)` | （待补） |  |
| <a id="u-1d6d9fd972"></a>L182 | 回调 | 　↳ `warp(new THREE.PlaneGeometry(0.62, 1.5, 24, …) callback(x, y)` | （内联小回调） |  |
| <a id="u-dc5966f785"></a>L195–224 | const | `CARD` | （待补） | → [`sheet`](#u-1f1dda8a51) |
| <a id="u-5b31c832dc"></a>L195–224 | 回调 | ↳ `sheet(1024) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fe3b352fc2"></a>L226–233 | 函数 | `stamp()` | （待补） | → [`paint`](#u-e658b54114) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`printed`](#u-9e31d7a9c5) [`lathe`](#u-a3d25a3900) [`group`](#u-cc4222436e) …+2 |
| <a id="u-2a2513b77f"></a>L235–249 | const | `LUCK` | （待补） | → [`sheet`](#u-1f1dda8a51) |
| <a id="u-ab4e6b50b7"></a>L235–249 | 回调 | ↳ `sheet(640) callback(pen)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d121c2a19e"></a>L251–260 | 函数 | `coin()` | （待补） | → [`paint`](#u-e658b54114) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`box`](#u-9830f9d23a) [`printed`](#u-9e31d7a9c5) [`cut`](#u-56c7fa4027) …+2 |
| <a id="u-554ab9998c"></a>L262–272 | 函数 | `spareKey()` | （待补） | → [`paint`](#u-e658b54114) [`cut`](#u-56c7fa4027) [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`ring`](#u-d39c4aab73) [`tube`](#u-cc2720687a) …+2 |
| <a id="u-5ce8d839bf"></a>L274–295 | const | `TRINKETS` 键：`daypack` `compost` `ash` `sandbag` `helmet` `popsicle` `keep_off` `terrarium` `ripple` `clown_nose` `herbal_tea` `suitcase` … | （待补） |  |
| <a id="u-3823163efd"></a>L284–289 | 函数 | ↳ `TRINKETS.clown_nose()` | （待补） | → [`group`](#u-cc4222436e) [`put`](#u-19e134baaf) [`ball`](#u-983d586c36) [`rope`](#u-4aa70a7dd6) [`paint`](#u-e658b54114) |

### `design/scenes/bake.py` <a id="f-d67dc63686"></a>

> （小结待补）

- 类型 python · 86 行 · 3,294 字节 · blob `d8ed43c9a4` · 解析：python ast · 索引单元 17
- 引用：[`design/scenes/scenes.json`](07-design-data.md#f-be198ba106)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-79c45e8b51"></a>L1–6 | 语句 | `""" 场景底图：官方剧情背景 → 1920×1080 的 webp。 用法：python design/scenes/bake.py 背景` | （待补） |  |
| <a id="u-0e640b520d"></a>L7 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-bd3391ab24"></a>L8 | import | `import shutil` | （仅为副作用导入） |  |
| <a id="u-16e5bfdb2e"></a>L9 | import | `import subprocess` | （仅为副作用导入） |  |
| <a id="u-dd41399ed5"></a>L10 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-97babb93a1"></a>L11 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-62014898cb"></a>L13 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-5b14f052ae"></a>L14 | import | `from PIL import Image, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-96ada05ffa"></a>L16 | 赋值 | `SIZE` | （待补） |  |
| <a id="u-24a306cbea"></a>L17 | 赋值 | `LIMIT` | （待补） |  |
| <a id="u-28b033da97"></a>L19 | 赋值 | `CEILING` | （待补） |  |
| <a id="u-218f83a709"></a>L22–35 | 函数 | `enlarge` | （待补） | ← [`main`](#u-48151ac8f8) |
| <a id="u-d1a217204b"></a>L38–41 | 函数 | `light` | （待补） | ← [`shade`](#u-67f5a22fb1) |
| <a id="u-67f5a22fb1"></a>L44–60 | 函数 | `shade` | （待补） | → [`light`](#u-d1a217204b)<br>← [`main`](#u-48151ac8f8) |
| <a id="u-2a846a4057"></a>L63–70 | 函数 | `save` | （待补） | ← [`main`](#u-48151ac8f8) |
| <a id="u-48151ac8f8"></a>L73–82 | 函数 | `main` | （待补） | → [`enlarge`](#u-218f83a709) [`save`](#u-2a846a4057) [`shade`](#u-67f5a22fb1)<br>← [`if __name__ == '__main__': main()`](#u-707ab946f8) |
| <a id="u-707ab946f8"></a>L85–86 | 语句 | `if __name__ == '__main__': main()` | ⚠️（代码已改，这段说明待核对）直接运行脚本时执行 `main`。 | → [`main`](#u-48151ac8f8) |

### `design/scenes/boss.py` <a id="f-e5188f1d80"></a>

> （小结待补）

- 类型 python · 66 行 · 2,760 字节 · blob `f9cb56d69c` · 解析：python ast · 索引单元 13
- 引用：[`design/scenes/bosses.json`](07-design-data.md#f-da2966d367)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c5d238e585"></a>L1–4 | 语句 | `""" 首领大图：PRTS 维基上的官方剧情立绘，裁掉空边、放大到 1400 高、透明底 webp。 用法：python design/sc` | （待补） |  |
| <a id="u-945e6b28dd"></a>L5 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-3ff3fc72a5"></a>L6 | import | `import shutil` | （仅为副作用导入） |  |
| <a id="u-21d89f8401"></a>L7 | import | `import subprocess` | （仅为副作用导入） |  |
| <a id="u-b3733cf17f"></a>L8 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-99009eb0d4"></a>L9 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-0298b17cad"></a>L11 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-b10a3f5cc5"></a>L12 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-cb16d46c16"></a>L14 | 赋值 | `HIGH` | （待补） |  |
| <a id="u-3b8aa9b935"></a>L15 | 赋值 | `LIMIT` | （待补） |  |
| <a id="u-c1a4d86df7"></a>L18–32 | 函数 | `bleed` | （待补） | ← [`main`](#u-c0554734cb) |
| <a id="u-c0554734cb"></a>L35–62 | 函数 | `main` | （待补） | → [`bleed`](#u-c1a4d86df7)<br>← [`if __name__ == '__main__': main()`](#u-b4f96be906) |
| <a id="u-b4f96be906"></a>L65–66 | 语句 | `if __name__ == '__main__': main()` | ⚠️（代码已改，这段说明待核对）直接运行脚本时执行 `main`。 | → [`main`](#u-c0554734cb) |

### `design/scenes/field.py` <a id="f-191dedd559"></a>

> （小结待补）

- 类型 python · 65 行 · 2,890 字节 · blob `49f8695a9e` · 解析：python ast · 索引单元 13
- 引用：[`design/scenes/fields.json`](07-design-data.md#f-6bc40b46e2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-13dbfcf521"></a>L1–6 | 语句 | `""" 作战背景：官方剧情背景压暗、降对比、染成这一层的主色，地平线放在 55% 高处。 用法：python design/scenes/f` | （待补） |  |
| <a id="u-b1ad7f5a11"></a>L7 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-fabdc0d98a"></a>L8 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-ada01bf7c9"></a>L9 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-bdf5afc9a3"></a>L11 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-3aad46f842"></a>L12 | import | `from PIL import Image, ImageFilter` | （仅为副作用导入） |  |
| <a id="u-9efe81d3b9"></a>L14 | import | `from bake import SIZE, enlarge, save` | （仅为副作用导入） |  |
| <a id="u-99f18e1e91"></a>L16 | 赋值 | `HORIZON` | （待补） |  |
| <a id="u-850b9c6fe7"></a>L18 | 赋值 | `DEEP, BRIGHT` | （待补） |  |
| <a id="u-67994e8278"></a>L21–29 | 函数 | `frame` | ⚠️（代码已改，这段说明待核对）战斗画面的骨架：背景、敌人区、我方、费用、牌堆、手牌、指向线和特效层。 | ← [`main`](#u-e38aae5658) |
| <a id="u-26d51b3607"></a>L32–47 | 函数 | `grade` | （待补） | ← [`main`](#u-e38aae5658) |
| <a id="u-e38aae5658"></a>L50–61 | 函数 | `main` | （待补） | → [`frame`](#u-67994e8278) [`grade`](#u-26d51b3607)<br>← [`if __name__ == '__main__': main()`](#u-521b1dc782) |
| <a id="u-521b1dc782"></a>L64–65 | 语句 | `if __name__ == '__main__': main()` | ⚠️（代码已改，这段说明待核对）直接运行脚本时执行 `main`。 | → [`main`](#u-e38aae5658) |

### `design/units/bake.mjs` <a id="f-56f39c379c"></a>

> （小结待补）

- 类型 js · 97 行 · 4,958 字节 · blob `9c194f3a9e` · 解析：acorn (module) · 索引单元 29
- 被引用：[`design/units/README.md`](07-design-data.md#f-68e9500b30)
- 引用：[`design/units/encode.mjs`](#f-aa39d868f6)、[`design/units/moves.mjs`](#f-3645087bd9)、[`design/units/roster.mjs`](#f-e81525df9f)、[`design/units/sample.mjs`](#f-5f89cc4c25)、[`design/units/spine.mjs`](#f-0666531aca)、[`design/units/texture.py`](#f-6128f99536)、[`public/_v024/minigames/pass/media/units/index.json`](10-deploy-meta.md#f-746751d881)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f542dac761"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-54c1d0b840"></a>L6 | `node:path` | `path` | 外部模块 |
| <a id="u-e19a59975f"></a>L7 | `node:zlib` | `zlib` | 外部模块 |
| <a id="u-4942c4a0c2"></a>L8 | `./encode.mjs` | `collectParts, encode` | [`design/units/encode.mjs`](#f-aa39d868f6) |
| <a id="u-c020a0cd81"></a>L9 | `./moves.mjs` | `handHits, movesOf` | [`design/units/moves.mjs`](#f-3645087bd9) |
| <a id="u-fd05c1ed47"></a>L10 | `./roster.mjs` | `roster` | [`design/units/roster.mjs`](#f-e81525df9f) |
| <a id="u-68c00cc989"></a>L11 | `./sample.mjs` | `createSampler` | [`design/units/sample.mjs`](#f-5f89cc4c25) |
| <a id="u-b4f95d1147"></a>L12 | `./spine.mjs` | `loadRuntime, readModel` | [`design/units/spine.mjs`](#f-0666531aca) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-641a2a0890"></a>L14 | const | `[step, cache, work, runtime, ...only]` | （待补） |  |
| <a id="u-0da7ff845a"></a>L15 | const | `OUT` | （待补） |  |
| <a id="u-580e97b72c"></a>L16 | const | `spine` | （待补） | → [`loadRuntime`](#u-ca1c52c56a) |
| <a id="u-1f7340f9ae"></a>L17 | 语句 | `fs.mkdirSync(work)` | （待补） |  |
| <a id="u-b3f85f5662"></a>L18 | 语句 | `fs.mkdirSync(OUT)` | （待补） |  |
| <a id="u-20ef8cc2e2"></a>L21–36 | 函数 | `prepare(unit)` | （待补） | → [`readModel`](#u-be77cfa8f4) [`createSampler`](#u-777c21beeb) [`movesOf`](#u-407b86588d) [`handHits`](#u-595b571b15) [`collectParts`](#u-5a6dcc2e1b)<br>← [`writeRegions`](#u-e620ce748a) [`pack`](#u-b03b3d24f1) |
| <a id="u-7deee5d3da"></a>L29 | 回调 | ↳ `clips[move].hits.map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-7451206316"></a>L33 | 回调 | ↳ `collectParts(sampler.skeleton, clips).map(fn) callback(part)` | （内联小回调） |  |
| <a id="u-253d1bdcab"></a>L34 | 回调 | ↳ `regions.forEach(fn) callback(region, i)` | （内联小回调） |  |
| <a id="u-e620ce748a"></a>L38–46 | 函数 | `writeRegions(unit)` | （待补） | → [`prepare`](#u-20ef8cc2e2)<br>← [`for (… of everyone.filter((one) => !only.length \|…)`](#u-df0267bfd9) |
| <a id="u-35ed6880c3"></a>L40 | 回调 | ↳ `regions.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-e778cca8af"></a>L49–66 | 函数 | `bodyBox(sampler, frame)` | （待补） | ← [`pack`](#u-b03b3d24f1) |
| <a id="u-c1d2189f74"></a>L51–64 | 回调 | ↳ `sampler.skeleton.slots.forEach(fn) callback(slot, i)` | （待补） |  |
| <a id="u-b03b3d24f1"></a>L68–87 | 函数 | `pack(unit)` | （待补） | → [`prepare`](#u-20ef8cc2e2) [`movesOf`](#u-407b86588d) [`bodyBox`](#u-e778cca8af) [`encode`](#u-d572646456)<br>← [`for (… of everyone.filter((one) => !only.length \|…)`](#u-df0267bfd9) |
| <a id="u-cc627fa76b"></a>L72–76 | 回调 | ↳ `['idle', 'idle2', 'idle3'].map(fn) callback(name)` | （待补） |  |
| <a id="u-9980e0582a"></a>L85 | 回调 | ↳ `Object.entries(clips).map(fn) callback([move, { frames }])` | （内联小回调） |  |
| <a id="u-897eaa17d9"></a>L89 | const | `everyone` | （待补） | → [`roster`](#u-ba3474f3f2) |
| <a id="u-df0267bfd9"></a>L90–93 | 语句 | `for (… of everyone.filter((one) => !only.length \|…)` | （待补） | → [`writeRegions`](#u-e620ce748a) [`pack`](#u-b03b3d24f1) |
| <a id="u-1dc05547d9"></a>L90 | 回调 | ↳ `everyone.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-f14f88f99f"></a>L94–97 | 语句 | `if (step === 'pack')` | （待补） |  |
| <a id="u-4ade98ef84"></a>L95 | 回调 | ↳ `everyone.map(fn) callback({ id, ...rest })` | （内联小回调） |  |

### `design/units/bytes.mjs` <a id="f-59b02179b5"></a>

> （小结待补）

- 类型 js · 53 行 · 1,708 字节 · blob `df20069a6d` · 解析：acorn (module) · 索引单元 10
- 被引用：[`design/units/encode.mjs`](#f-aa39d868f6)

**导出**：[`Bytes`](#u-5da7a4f333)、[`join`](#u-3dcb8596bb)、[`thin`](#u-4b5a5f7581)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5da7a4f333"></a>L2–23 | 类 | `class Bytes` | （待补） | ← [`encode`](#u-d572646456) |
| <a id="u-bd4576b573"></a>L3–5 | 方法 | ↳ `Bytes.constructor()` | （待补） |  |
| <a id="u-51fae37698"></a>L8–16 | 方法 | ↳ `Bytes.u(value)` | （待补） |  |
| <a id="u-6568ed904b"></a>L19–22 | 方法 | ↳ `Bytes.s(value)` | （待补） |  |
| <a id="u-3dcb8596bb"></a>L26–30 | 函数 | `join(streams)` | （待补） | ← [`encode`](#u-d572646456) |
| <a id="u-4cb40cd213"></a>L28 | 回调 | ↳ `streams.forEach(fn) callback(stream, i)` | （内联小回调） |  |
| <a id="u-4b5fcc13aa"></a>L29 | 回调 | ↳ `streams.map(fn) callback(stream)` | （内联小回调） |  |
| <a id="u-4b5a5f7581"></a>L33–53 | 函数 | `thin(values, slack)` | （待补） | ← [`writeCurve`](#u-fafcdc4ba4) |
| <a id="u-9e10cf5886"></a>L52 | 回调 | ↳ `[...keep].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-6b10834afb"></a>L52 | 回调 | ↳ `[...keep].sort((a, b) => a - b).map(fn) callback(i)` | （内联小回调） |  |

### `design/units/encode.mjs` <a id="f-aa39d868f6"></a>

> （小结待补）

- 类型 js · 272 行 · 11,358 字节 · blob `2d4bcffad1` · 解析：acorn (module) · 索引单元 56
- 被引用：[`design/units/README.md`](07-design-data.md#f-68e9500b30)、[`design/units/bake.mjs`](#f-56f39c379c)、[`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f)
- 引用：[`design/units/bytes.mjs`](#f-59b02179b5)、[`design/units/sample.mjs`](#f-5f89cc4c25)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d0aa687346"></a>L2 | `./bytes.mjs` | `Bytes, join, thin` | [`design/units/bytes.mjs`](#f-59b02179b5) |
| <a id="u-1df74814cb"></a>L3 | `./sample.mjs` | `CHANNELS` | [`design/units/sample.mjs`](#f-5f89cc4c25) |

**导出**：[`VERSION`](#u-9f9f4e2362)、[`MOVES`](#u-898cf3f291)、[`GRAIN`](#u-868bca6dbf)、[`collectParts`](#u-5a6dcc2e1b)、[`encode`](#u-d572646456)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-9f9f4e2362"></a>L5 | const | `VERSION` | （待补） |  |
| <a id="u-898cf3f291"></a>L7–10 | const | `MOVES` | （待补） |  |
| <a id="u-868bca6dbf"></a>L11 | const | `GRAIN` 键：`xy` `turn` `weight` `uv` `color` | （待补） |  |
| <a id="u-4e37c2eebc"></a>L13 | const | `SLACK` | （待补） |  |
| <a id="u-1674cd998d"></a>L14 | const | `COLOR_SLACK` | （待补） |  |
| <a id="u-051a2d8ae7"></a>L15 | const | `[STATIC, GAPS, TURNS, PLACES, WARPS]` | （待补） |  |
| <a id="u-023f6d9b39"></a>L18–37 | 函数 | `meshOf(slot, attachment)` | （待补） | ← [`collectParts`](#u-5a6dcc2e1b) |
| <a id="u-8544debeed"></a>L20 | 回调 | ↳ `[0, 1, 2, 3].map(fn) callback(i)` | （内联小回调） |  |
| <a id="u-5a6dcc2e1b"></a>L40–55 | 函数 | `collectParts(skeleton, clips)` | （待补） | → [`meshOf`](#u-023f6d9b39)<br>← [`prepare`](#u-20ef8cc2e2) [`encode`](#u-d572646456) |
| <a id="u-024ab98502"></a>L44–51 | 回调 | ↳ `slots.forEach(fn) callback(state, slot)` | ⚠️（代码已改，这段说明待核对）没换人就只改选中标记，换了人才重画这一格。 |  |
| <a id="u-3ecfd56405"></a>L54 | 回调 | ↳ `[...parts.values()].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-5d650a2f22"></a>L58–74 | 函数 | `reaches(skeleton, parts)` | （待补） | ← [`encode`](#u-d572646456) |
| <a id="u-c3d3a1d9d4"></a>L77–85 | 函数 | `usedBones(skeleton, parts)` | （待补） | ← [`encode`](#u-d572646456) |
| <a id="u-8f3a8522d3"></a>L84 | 回调 | ↳ `[...used].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-d572646456"></a>L87–125 | 函数 | `encode({ skeleton, clips, hits, atlas, boxes })` | （待补） | → [`collectParts`](#u-5a6dcc2e1b) [`usedBones`](#u-c3d3a1d9d4) [`reaches`](#u-5d650a2f22) [`Bytes`](#u-5da7a4f333) [`writePart`](#u-31600b102c) [`writeBones`](#u-b825a9a15f) …+4<br>← [`pack`](#u-b03b3d24f1) |
| <a id="u-01b14cedf7"></a>L90 | 回调 | ↳ `parts.map(fn) callback(part)` | （内联小回调） |  |
| <a id="u-5a49b8991f"></a>L90 | 回调 | ↳ `parts.map((part) => part.attachment.endSlot?.index).filter(…(slot)` | （内联小回调） |  |
| <a id="u-683ade11be"></a>L91 | 回调 | ↳ `parts.map(fn) callback(part)` | （内联小回调） |  |
| <a id="u-89feae9c2a"></a>L91 | 回调 | ↳ `[...new Set([...parts.map((part) => part.slot), ...ends])].…(a, b)` | （内联小回调） |  |
| <a id="u-d94aea7d85"></a>L93 | 回调 | ↳ `Array.from({ length: 5 }) callback()` | （内联小回调） |  |
| <a id="u-4032f263b3"></a>L99 | 回调 | ↳ `boxes.flat().forEach(fn) callback(value)` | （内联小回调） |  |
| <a id="u-7ea6b72c8e"></a>L103 | 回调 | ↳ `bones.flatMap(fn) callback(index)` | （内联小回调） |  |
| <a id="u-68ebc9a7e8"></a>L103 | 回调 | 　↳ `grains.map(fn) callback(grain, c)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-05a949b2c8"></a>L104 | 回调 | ↳ `rest.forEach(fn) callback(value)` | （内联小回调） |  |
| <a id="u-8f9334b36b"></a>L111 | 回调 | ↳ `MOVES.filter(fn) callback(name)` | （内联小回调） |  |
| <a id="u-31600b102c"></a>L127–163 | 函数 | `writePart(base, { slot, region, mesh, attachment }, slots, bones, atlas)` | （待补） | ← [`encode`](#u-d572646456) |
| <a id="u-3af2e42cc6"></a>L133 | 回调 | ↳ `mesh.points.every(fn) callback(list)` | （内联小回调） |  |
| <a id="u-fafcdc4ba4"></a>L166–175 | 函数 | `writeCurve(out, stream, values, slack, start)` | （待补） | → [`thin`](#u-4b5a5f7581)<br>← [`writeBones`](#u-b825a9a15f) [`writeSlots`](#u-d25218a3cc) [`writeWarps`](#u-070c67ceb7) |
| <a id="u-a7f642493a"></a>L170–174 | 回调 | ↳ `keys.forEach(fn) callback([at, value], i)` | （待补） |  |
| <a id="u-b825a9a15f"></a>L177–198 | 函数 | `writeBones(out, frames, bones, grains, rest, reach)` | （待补） | → [`writeCurve`](#u-fafcdc4ba4)<br>← [`encode`](#u-d572646456) |
| <a id="u-2c5d58d056"></a>L178–197 | 回调 | ↳ `bones.forEach(fn) callback(index, b)` | （待补） |  |
| <a id="u-f181d0cdb0"></a>L184 | 回调 | 　↳ `frames.map(fn) callback(frame)` | （内联小回调） |  |
| <a id="u-2ca5aedb51"></a>L189 | 回调 | 　↳ `values.forEach(fn) callback(value, i)` | （内联小回调） |  |
| <a id="u-fea2d36a76"></a>L191 | 回调 | 　↳ `values.every(fn) callback(value)` | （内联小回调） |  |
| <a id="u-d25218a3cc"></a>L201–226 | 函数 | `writeSlots(out, frames, slots, parts)` | （待补） | → [`writeCurve`](#u-fafcdc4ba4)<br>← [`encode`](#u-d572646456) |
| <a id="u-1328b9b9e1"></a>L203 | 回调 | ↳ `frames.map(fn) callback(frame)` | （内联小回调） |  |
| <a id="u-ccdb6be32e"></a>L204 | 回调 | ↳ `shown.flatMap(fn) callback(part, i)` | （内联小回调） |  |
| <a id="u-0ba3fb3025"></a>L206–209 | 回调 | ↳ `changes.forEach(fn) callback([at, part], i)` | （待补） |  |
| <a id="u-cb0276ae20"></a>L212 | 回调 | ↳ `frames.find(fn) callback(frame)` | （内联小回调） |  |
| <a id="u-370d103fa8"></a>L213–216 | 回调 | ↳ `frames.map(fn) callback(frame)` | （待补） |  |
| <a id="u-7967bf20ff"></a>L218 | 回调 | ↳ `colors.map(fn) callback(color)` | （内联小回调） |  |
| <a id="u-11bcee3f02"></a>L219 | 回调 | ↳ `values.every(fn) callback(value)` | （内联小回调） |  |
| <a id="u-9131852806"></a>L228–241 | 函数 | `writeOrder(out, frames, slots)` | （待补） | ← [`encode`](#u-d572646456) |
| <a id="u-f7e0fd26db"></a>L229 | 回调 | ↳ `frames.map(fn) callback(frame)` | （内联小回调） |  |
| <a id="u-1a458a25e7"></a>L229 | 回调 | 　↳ `frame.order.filter(fn) callback(slot)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-13a444c0b2"></a>L229 | 回调 | 　↳ `frame.order.filter((slot) => slots.includes(slot)).map(fn) …(slot)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8d65a8529e"></a>L230 | 回调 | ↳ `orders.flatMap(fn) callback(order, i)` | （内联小回调） |  |
| <a id="u-6a800f3a48"></a>L232–240 | 回调 | ↳ `changes.forEach(fn) callback([at, order], i)` | （待补） |  |
| <a id="u-070c67ceb7"></a>L244–272 | 函数 | `writeWarps(out, frames, parts)` | （待补） | → [`writeCurve`](#u-fafcdc4ba4)<br>← [`encode`](#u-d572646456) |
| <a id="u-99a592b38c"></a>L245 | 回调 | ↳ `parts.filter(fn) callback(part)` | （内联小回调） |  |
| <a id="u-53a11261b9"></a>L245 | 回调 | 　↳ `frames.some(fn) callback(frame)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c6a1c2f864"></a>L248 | 回调 | ↳ `part.mesh.points.reduce(fn) callback(sum, list)` | （内联小回调） |  |
| <a id="u-4c5e7966e5"></a>L252–256 | 回调 | ↳ `frames.map(fn) callback(frame)` | （待补） |  |
| <a id="u-a160533069"></a>L257 | 回调 | ↳ `values.some(fn) callback(value)` | （内联小回调） |  |

### `design/units/face.py` <a id="f-8fbac5b4bc"></a>

> （小结待补）

- 类型 python · 48 行 · 1,972 字节 · blob `5a97fd1a96` · 解析：python ast · 索引单元 12
- 被引用：[`design/units/README.md`](07-design-data.md#f-68e9500b30)
- 引用：[`design/units/face.json`](07-design-data.md#f-0e6bb6dab3)、[`design/units/still.mjs`](#f-778af1707a)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-85338dea26"></a>L1–5 | 语句 | `"""敌人、召唤物的静态半身图：python design/units/face.py 定格目录 输出目录 定格由 still.mjs 画好` | （待补） |  |
| <a id="u-b183aeb3b1"></a>L6 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-0312f0efd8"></a>L7 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-69bc5fcc57"></a>L8 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-89d9fd342c"></a>L10 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-430129292d"></a>L11 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-637ac79b2c"></a>L13 | 赋值 | `SIZE` | （待补） |  |
| <a id="u-cf8c09d46c"></a>L15 | 赋值 | `FIX` | （待补） |  |
| <a id="u-9eabbcef5a"></a>L18–21 | 函数 | `head_top` | （待补） | ← [`crop`](#u-815d2e64b6) |
| <a id="u-815d2e64b6"></a>L24–34 | 函数 | `crop` | （待补） | → [`head_top`](#u-9eabbcef5a)<br>← [`main`](#u-38a2f45ef3) |
| <a id="u-38a2f45ef3"></a>L37–45 | 函数 | `main` | （待补） | → [`crop`](#u-815d2e64b6)<br>← [`main()`](#u-a6b9cdb84a) |
| <a id="u-a6b9cdb84a"></a>L48 | 语句 | `main()` | ⚠️（代码已改，这段说明待核对）直接运行时执行 `main`。 | → [`main`](#u-38a2f45ef3) |

### `design/units/fetch.mjs` <a id="f-e0a7b5257b"></a>

> （小结待补）

- 类型 js · 77 行 · 3,335 字节 · blob `a6c2c3d82f` · 解析：acorn (module) · 索引单元 25
- 被引用：[`design/units/README.md`](07-design-data.md#f-68e9500b30)
- 引用：[`design/units/roster.mjs`](#f-e81525df9f)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-0916ef4247"></a>L3 | `node:fs` | `fs` | 外部模块 |
| <a id="u-2a248bd5b1"></a>L4 | `node:path` | `path` | 外部模块 |
| <a id="u-f312908d3f"></a>L5 | `./roster.mjs` | `roster` | [`design/units/roster.mjs`](#f-e81525df9f) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-261c1339cd"></a>L7 | const | `[cache, listFile, ...only]` | （待补） |  |
| <a id="u-2b0cee391f"></a>L8 | const | `SITE` | （待补） |  |
| <a id="u-26cd995f43"></a>L9 | const | `REPO` | （待补） |  |
| <a id="u-0fc4e96610"></a>L10 | const | `LANES` | （待补） |  |
| <a id="u-9f03f32c3f"></a>L11 | const | `REST` | ⚠️（代码已改，这段说明待核对）休整的场景。 |  |
| <a id="u-e92c1afbb3"></a>L12 | 函数 | `sleep(ms)` | （待补） | ← [`get`](#u-7fdd115897) [`save`](#u-1bf5e6b5b9) |
| <a id="u-b12cd8518a"></a>L12 | 回调 | ↳ `Promise(fn) callback(done)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7fdd115897"></a>L15–25 | 函数 | `async get(url)` | （待补） | → [`sleep`](#u-e92c1afbb3)<br>← [`save`](#u-1bf5e6b5b9) |
| <a id="u-1bf5e6b5b9"></a>L28–36 | 函数 | `async save(url, file)` | （待补） | → [`get`](#u-7fdd115897) [`sleep`](#u-e92c1afbb3)<br>← [`fromSite`](#u-3a746d48a3) [`fetchOne`](#u-3f04e4e0f3) |
| <a id="u-3a746d48a3"></a>L39–46 | 函数 | `async fromSite(kind, id, dir)` | （待补） | → [`save`](#u-1bf5e6b5b9)<br>← [`fetchOne`](#u-3f04e4e0f3) |
| <a id="u-3f04e4e0f3"></a>L48–60 | 函数 | `async fetchOne(unit, models)` | （待补） | → [`fromSite`](#u-3a746d48a3) [`save`](#u-1bf5e6b5b9)<br>← [`Promise.all(Array.from({ length: LANES }, async () …)`](#u-fc46ab354f) |
| <a id="u-378c374032"></a>L62 | const | `models` | （待补） |  |
| <a id="u-85cae72c28"></a>L63 | const | `jobs` | （待补） | → [`roster`](#u-ba3474f3f2) |
| <a id="u-08854a2fd7"></a>L63 | 回调 | ↳ `roster().filter(fn) callback(unit)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3414d69896"></a>L64 | const | `total` | （待补） |  |
| <a id="u-55ffc90301"></a>L65 | const | `failed` | （待补） |  |
| <a id="u-8b6df8305e"></a>L66 | let | `done` | ⚠️（代码已改，这段说明待核对）已经画好几张。 |  |
| <a id="u-fc46ab354f"></a>L67–75 | 语句 | `Promise.all(Array.from({ length: LANES }, async () …)` | （待补） | → [`fetchOne`](#u-3f04e4e0f3) |
| <a id="u-9693c33f17"></a>L67–75 | 回调 | ↳ `async Array.from({ length: LANES }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-56d564434e"></a>L70 | 回调 | 　↳ `fetchOne(unit, models).catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-09806fb5dd"></a>L76 | 语句 | `console.log('完成 ${done - failed.length}，失败 ${failed.length}')` | （待补） |  |
| <a id="u-c92538482b"></a>L77 | 语句 | `if (failed.length)` | （待补） |  |

### `design/units/moves.mjs` <a id="f-3645087bd9"></a>

> （小结待补）

- 类型 js · 30 行 · 1,628 字节 · blob `50c60f08d4` · 解析：acorn (module) · 索引单元 11
- 被引用：[`design/units/bake.mjs`](#f-56f39c379c)
- 引用：[`design/units/moves.json`](07-design-data.md#f-9909ef3fb0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-209ef12a39"></a>L3 | `node:fs` | `fs` | 外部模块 |

**导出**：[`movesOf`](#u-407b86588d)、[`handHits`](#u-595b571b15)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6c838e03be"></a>L5 | const | `table` | （待补） |  |
| <a id="u-b16e581572"></a>L6 | const | `FORM` | （待补） |  |
| <a id="u-80b254655a"></a>L8–15 | 函数 | `parse(text, data, where)` | （待补） | ← [`movesOf`](#u-407b86588d) |
| <a id="u-97855719b4"></a>L9–14 | 回调 | ↳ `text.split(' ').map(fn) callback(word)` | （待补） |  |
| <a id="u-233dcec61d"></a>L11 | 回调 | 　↳ `names.split('\|').find(fn) callback(one)` | （内联小回调） |  |
| <a id="u-b60fff6179"></a>L12 | 回调 | 　↳ `data.animations.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-407b86588d"></a>L18–28 | 函数 | `movesOf(unit, data)` | （待补） | → [`parse`](#u-80b254655a)<br>← [`prepare`](#u-20ef8cc2e2) [`pack`](#u-b03b3d24f1) |
| <a id="u-5af67ca190"></a>L23 | 回调 | ↳ `segments.reduce(fn) callback(sum, one)` | （内联小回调） |  |
| <a id="u-c3403cff79"></a>L25 | 回调 | ↳ `segments.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-595b571b15"></a>L30 | 函数 | `handHits(id, move)` | （待补） | ← [`prepare`](#u-20ef8cc2e2) |

### `design/units/roster.mjs` <a id="f-e81525df9f"></a>

> （小结待补）

- 类型 js · 12 行 · 630 字节 · blob `3a468074ab` · 解析：acorn (module) · 索引单元 5
- 被引用：[`design/units/bake.mjs`](#f-56f39c379c)、[`design/units/fetch.mjs`](#f-e0a7b5257b)、[`design/units/seen.mjs`](#f-862ab9fcaa)、[`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742)
- 引用：[`design/units/roster.json`](07-design-data.md#f-cce9ea1f3f)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-cdf82c53b2"></a>L2 | `node:fs` | `fs` | 外部模块 |

**导出**：[`roster`](#u-ba3474f3f2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ba3474f3f2"></a>L5–12 | 函数 | `roster()` | （待补） | ← [`everyone`](#u-897eaa17d9) [`jobs`](#u-85cae72c28) [`if (import.meta.url === pathToFileURL(process.argv[1]…)`](#u-78077f8131) [`test('名单里每个小人都有素材，动作齐全，单个不超过 420 KB')`](10-deploy-meta.md#u-c1d0b902e5) [`test('对照表和素材一一对应，没有多余的文件')`](10-deploy-meta.md#u-7b0dddf00f) [`test('敌人和召唤物都有静态半身图')`](10-deploy-meta.md#u-e9459b182e) …+1 |
| <a id="u-2a2b161492"></a>L8 | 回调 | ↳ `Object.entries(operators).map(fn) callback([id, name])` | （内联小回调） |  |
| <a id="u-b089a9f25a"></a>L9 | 回调 | ↳ `Object.entries(tokens).map(fn) callback([id, token])` | （内联小回调） |  |
| <a id="u-f514248679"></a>L10 | 回调 | ↳ `Object.entries(enemies).map(fn) callback([id, name])` | （内联小回调） |  |

### `design/units/sample.mjs` <a id="f-5f89cc4c25"></a>

> （小结待补）

- 类型 js · 116 行 · 5,531 字节 · blob `e47f339f5b` · 解析：acorn (module) · 索引单元 17
- 被引用：[`design/units/bake.mjs`](#f-56f39c379c)、[`design/units/encode.mjs`](#f-aa39d868f6)

**导出**：[`FPS`](#u-f3a73b8fa3)、[`CHANNELS`](#u-d674b7539d)、[`createSampler`](#u-777c21beeb)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f3a73b8fa3"></a>L3 | const | `FPS` | （待补） |  |
| <a id="u-d674b7539d"></a>L4 | const | `CHANNELS` | （待补） |  |
| <a id="u-0b68b426cd"></a>L6 | const | `TURN` | （待补） |  |
| <a id="u-9d972ccd4a"></a>L7 | 函数 | `nearest(angle, ref)` | （待补） | ← [`split`](#u-37df47693f) |
| <a id="u-a41b64bc4d"></a>L10–29 | 函数 | `localMatrix(bone)` | （待补） | ← [`frame`](#u-ed57c4fcd4) |
| <a id="u-37df47693f"></a>L32–39 | 函数 | `split([a, b, c, d, x, y], last)` | （待补） | → [`nearest`](#u-9d972ccd4a)<br>← [`frame`](#u-ed57c4fcd4) |
| <a id="u-b015a7758c"></a>L42–46 | 函数 | `deformOf(slot, attachment)` | （待补） | ← [`clipOf`](#u-038a91e016) [`frame`](#u-ed57c4fcd4) |
| <a id="u-bd008602b6"></a>L45 | 回调 | ↳ `Float32Array.from(slot.deform) callback(value, i)` | （内联小回调） |  |
| <a id="u-777c21beeb"></a>L48–116 | 函数 | `createSampler(spine, data)` | （待补） | ← [`prepare`](#u-20ef8cc2e2) |
| <a id="u-80b7cd5d65"></a>L53 | 函数 | ↳ `drawable(attachment)` | （待补） | ← [`frame`](#u-ed57c4fcd4) |
| <a id="u-038a91e016"></a>L56–63 | 函数 | ↳ `clipOf(slot, attachment)` | （待补） | → [`deformOf`](#u-b015a7758c)<br>← [`frame`](#u-ed57c4fcd4) |
| <a id="u-60bfa5e3be"></a>L65–69 | 函数 | ↳ `pose(animation, time)` | （待补） | ← [`clip`](#u-5567d9b903) |
| <a id="u-ed57c4fcd4"></a>L71–87 | 函数 | ↳ `frame(last)` | （待补） | → [`split`](#u-37df47693f) [`localMatrix`](#u-a41b64bc4d) [`clipOf`](#u-038a91e016) [`drawable`](#u-80b7cd5d65) [`deformOf`](#u-b015a7758c)<br>← [`clip`](#u-5567d9b903) |
| <a id="u-289cad125c"></a>L73–76 | 回调 | 　↳ `skeleton.bones.forEach(fn) callback(bone, i)` | （待补） |  |
| <a id="u-b27e1c9f39"></a>L77–85 | 回调 | 　↳ `skeleton.slots.map(fn) callback(slot)` | （待补） |  |
| <a id="u-0170d3b113"></a>L86 | 回调 | 　↳ `skeleton.drawOrder.map(fn) callback(slot)` | （内联小回调） |  |
| <a id="u-5567d9b903"></a>L90–113 | 函数 | ↳ `clip(segments)` | （待补） | → [`pose`](#u-60bfa5e3be) [`frame`](#u-ed57c4fcd4) |

### `design/units/seen.mjs` <a id="f-862ab9fcaa"></a>

> （小结待补）

- 类型 js · 86 行 · 3,542 字节 · blob `307158aae6` · 解析：acorn (module) · 索引单元 20
- 被引用：[`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742)
- 引用：[`design/units/roster.mjs`](#f-e81525df9f)、[`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f)、[`public/_v024/minigames/pass/expedition/js/units/paint.js`](03-frontend-js.md#f-8201409994)、[`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5d91df4509"></a>L6 | `node:fs` | `fs` | 外部模块 |
| <a id="u-04fe6dee8b"></a>L7 | `node:url` | `pathToFileURL` | 外部模块 |
| <a id="u-a5c3c280e5"></a>L8 | `node:zlib` | `zlib` | 外部模块 |
| <a id="u-d5f855b578"></a>L9 | `../../public/_v024/minigames/pass/expedition/js/units/model.js` | `decode` | [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f) |
| <a id="u-88631193b6"></a>L10 | `../../public/_v024/minigames/pass/expedition/js/units/pose.js` | `createPose` | [`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce) |
| <a id="u-b47a031e91"></a>L11 | `./roster.mjs` | `roster` | [`design/units/roster.mjs`](#f-e81525df9f) |

**导出**：[`GONE`](#u-538ddee863)、[`open`](#u-c6d53a038e)、[`seen`](#u-d85ec560b2)、[`gaps`](#u-3b67148cc6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fb1bf96275"></a>L13 | const | `MEDIA` | （待补） |  |
| <a id="u-a09b4f3ac8"></a>L14 | const | `STEP` | （待补） |  |
| <a id="u-538ddee863"></a>L16 | const | `GONE` | （待补） |  |
| <a id="u-c6d53a038e"></a>L18–21 | 函数 | `open(id)` | （待补） | → [`decode`](03-frontend-js.md#u-68a5abcb48)<br>← [`if (import.meta.url === pathToFileURL(process.argv[1]…)`](#u-78077f8131) [`test('干员打人、放技能时人一直在画面里')`](10-deploy-meta.md#u-0571ce64fb) |
| <a id="u-328a902d30"></a>L24–30 | 函数 | `sheet()` | （待补） | ← [`seen`](#u-d85ec560b2) |
| <a id="u-2564272d59"></a>L28 | 函数 | ↳ `mesh.reserve()` | （待补） |  |
| <a id="u-94796f20fe"></a>L32–42 | 函数 | `areaOf(mesh, stride)` | （待补） | ← [`at`](#u-d0669e71fc) |
| <a id="u-d85ec560b2"></a>L45–59 | 函数 | `seen(model, move)` | （待补） | → [`createPose`](03-frontend-js.md#u-5758eaf373) [`sheet`](#u-328a902d30) [`at`](#u-d0669e71fc)<br>← [`gaps`](#u-3b67148cc6) [`if (import.meta.url === pathToFileURL(process.argv[1]…)`](#u-78077f8131) |
| <a id="u-d0669e71fc"></a>L48–54 | 函数 | ↳ `at(clip, seconds)` | （待补） | → [`areaOf`](#u-94796f20fe)<br>← [`seen`](#u-d85ec560b2) |
| <a id="u-87520584aa"></a>L58 | 回调 | ↳ `Array.from({ length: frames + 1 }) callback(_, i)` | （内联小回调） |  |
| <a id="u-3b67148cc6"></a>L62–71 | 函数 | `gaps(model, move)` | （待补） | → [`seen`](#u-d85ec560b2)<br>← [`if (import.meta.url === pathToFileURL(process.argv[1]…)`](#u-78077f8131) [`test('干员打人、放技能时人一直在画面里')`](10-deploy-meta.md#u-0571ce64fb) |
| <a id="u-b33afa7402"></a>L64–69 | 回调 | ↳ `seen(model, move).forEach(fn) callback(share, i)` | （待补） |  |
| <a id="u-78077f8131"></a>L73–86 | 语句 | `if (import.meta.url === pathToFileURL(process.argv[1]…)` | （待补） | → [`roster`](#u-ba3474f3f2) [`open`](#u-c6d53a038e) [`seen`](#u-d85ec560b2) [`gaps`](#u-3b67148cc6) |
| <a id="u-6fc624c229"></a>L80 | 回调 | ↳ `gaps(model, move).map(fn) callback({ from, to })` | （内联小回调） |  |

### `design/units/spine.mjs` <a id="f-0666531aca"></a>

> （小结待补）

- 类型 js · 31 行 · 1,504 字节 · blob `e806d85d28` · 解析：acorn (module) · 索引单元 10
- 被引用：[`design/units/bake.mjs`](#f-56f39c379c)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d284aca873"></a>L2 | `node:fs` | `fs` | 外部模块 |
| <a id="u-a635d0da23"></a>L3 | `node:vm` | `vm` | 外部模块 |

**导出**：[`loadRuntime`](#u-ca1c52c56a)、[`readModel`](#u-be77cfa8f4)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-dfde5fc848"></a>L5 | let | `core` | （待补） |  |
| <a id="u-ca1c52c56a"></a>L8–15 | 函数 | `loadRuntime(file)` | （待补） | ← [`spine`](#u-580e97b72c) |
| <a id="u-be77cfa8f4"></a>L18–31 | 函数 | `readModel(spine, base)` | （待补） | ← [`prepare`](#u-20ef8cc2e2) |
| <a id="u-0e33873868"></a>L22–24 | 回调 | ↳ `` spine.TextureAtlas(fs.readFileSync(`${base}.atlas`, 'utf8')…() `` | （待补） |  |
| <a id="u-8b0448abd9"></a>L23 | 函数 | 　↳ `setFilters()` | （待补） |  |
| <a id="u-cb539b2f17"></a>L23 | 函数 | 　↳ `setWraps()` | （待补） |  |
| <a id="u-aa5da92d6c"></a>L23 | 函数 | 　↳ `dispose()` | （待补） |  |
| <a id="u-8a42bd40e4"></a>L23 | 函数 | 　↳ `getImage()` | （待补） |  |

### `design/units/still.html` <a id="f-baf09d3b49"></a>

> （小结待补）

- 类型 html · 83 行 · 3,060 字节 · blob `97eef20b6d` · 解析：parse5 · 索引单元 28
- 被引用：[`design/units/still.mjs`](#f-778af1707a)
- 引用：[`design/units/still.mjs`](#f-778af1707a)、[`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f)、[`public/_v024/minigames/pass/expedition/js/units/paint.js`](03-frontend-js.md#f-8201409994)、[`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-2da7c4278d"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-1288a9b296"></a>L2 | 结构 | `<html>` |  |
| <a id="u-bb1bf89ecb"></a>L3 | 结构 | `<head>` |  |
| <a id="u-38ce0a8ab0"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-8a446a5d4e"></a>L5 | head | `title: 小人定格` |  |
| <a id="u-70c54e12a7"></a>L6 | 结构 | `</head>` |  |
| <a id="u-adf3d006e5"></a>L7 | 结构 | `<body>` |  |
| <a id="u-fac7bb88e7"></a>L8–81 | script | `script (inline) [type=module]` | （待补） |
| <a id="u-bff5e2dfe3"></a>L82 | 结构 | `</body>` |  |
| <a id="u-eb280e9dc8"></a>L83 | 结构 | `</html>` |  |

**内联脚本**

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-785a1c16b6"></a>L10 | const | ↳ `base` | （待补） |  |
| <a id="u-ffacb21d48"></a>L11–13 | const | ↳ `[{ loadModel }, { createPose }, { createMesh, createPainter }]` | （待补） |  |
| <a id="u-6022bacd2f"></a>L12 | 回调 | 　↳ `['model.js', 'pose.js', 'paint.js'].map(fn) callback(name)` | （内联小回调） |  |
| <a id="u-9345b075c8"></a>L14 | const | ↳ `canvas` | （待补） |  |
| <a id="u-a12b283fd5"></a>L15 | 语句 | ↳ `canvas.width =` | （待补） |  |
| <a id="u-ef19a1b415"></a>L16 | 语句 | ↳ `canvas.height =` | （待补） |  |
| <a id="u-6bea8b004f"></a>L17 | const | ↳ `painter` | （待补） |  |
| <a id="u-b97278177f"></a>L18 | const | ↳ `mesh` | （待补） |  |
| <a id="u-397e56a0b1"></a>L19 | const | ↳ `models` | （待补） |  |
| <a id="u-987183971d"></a>L21–27 | 函数 | ↳ `async modelOf(id)` | （待补） | ← [`draw`](#u-6956cf5ba7) |
| <a id="u-cbdec41fba"></a>L30–43 | 函数 | ↳ `boundsOf(pen)` | （待补） | ← [`draw`](#u-6956cf5ba7) |
| <a id="u-6956cf5ba7"></a>L45–72 | 函数 | ↳ `async draw(job)` | （待补） | → [`modelOf`](#u-987183971d) [`boundsOf`](#u-cbdec41fba)<br>← [`for (… of jobs)`](#u-682fdd046b) |
| <a id="u-4b54da835c"></a>L69 | 回调 | 　↳ `Promise(fn) callback(done)` | （内联小回调） |  |
| <a id="u-af56b66ee0"></a>L74 | const | ↳ `jobs` | （待补） |  |
| <a id="u-e87c0ba141"></a>L75 | const | ↳ `troubles` | （待补） |  |
| <a id="u-682fdd046b"></a>L76–79 | 语句 | ↳ `for (… of jobs)` | （待补） | → [`draw`](#u-6956cf5ba7) |
| <a id="u-bd25ac14bd"></a>L77 | 回调 | 　↳ `draw(job).catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-e088780ff2"></a>L80 | 语句 | ↳ `fetch('/done')` | （待补） |  |

### `design/units/still.mjs` <a id="f-778af1707a"></a>

> （小结待补）

- 类型 js · 56 行 · 2,367 字节 · blob `cf04351e3b` · 解析：acorn (module) · 索引单元 17
- 被引用：[`design/cards/README.md`](07-design-data.md#f-5a4ae27607)、[`design/icons/README.md`](07-design-data.md#f-c9ec7623fb)、[`design/units/README.md`](07-design-data.md#f-68e9500b30)、[`design/units/face.py`](#f-8fbac5b4bc)、[`design/units/still.html`](#f-baf09d3b49)
- 引用：[`design/units/still.html`](#f-baf09d3b49)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5e85b25398"></a>L7 | `node:child_process` | `spawn` | 外部模块 |
| <a id="u-41f684dddc"></a>L8 | `node:fs` | `fs` | 外部模块 |
| <a id="u-de1757890d"></a>L9 | `node:http` | `http` | 外部模块 |
| <a id="u-1aef0e7364"></a>L10 | `node:path` | `path` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a8770b5415"></a>L12 | const | `EDGE` | （待补） |  |
| <a id="u-259282a1db"></a>L13 | const | `[list, out, browser = EDGE]` | （待补） |  |
| <a id="u-74e1dc3984"></a>L14 | const | `root` | （待补） |  |
| <a id="u-487668928d"></a>L15 | const | `TYPES` 键：`.js` `.html` | （待补） |  |
| <a id="u-c00c5004c6"></a>L16 | const | `roots` 键： | （待补） |  |
| <a id="u-6461945820"></a>L17 | 语句 | `fs.mkdirSync(out)` | （待补） |  |
| <a id="u-8705d2b5c0"></a>L19–23 | 函数 | `async bodyOf(request)` | （待补） | ← [`server`](#u-ef92aef538) |
| <a id="u-ef92aef538"></a>L25–50 | const | `server` | （待补） | → [`bodyOf`](#u-8705d2b5c0) |
| <a id="u-480b773167"></a>L25–50 | 回调 | ↳ `async http.createServer(fn) callback(request, response)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c32c1fe990"></a>L46–49 | 回调 | 　↳ `fs.readFile(file) callback(error, data)` | （待补） |  |
| <a id="u-88fc37d038"></a>L52 | 语句 | `Promise(fn)` | （待补） |  |
| <a id="u-4d8f1083f4"></a>L52 | 回调 | ↳ `Promise(fn) callback(ready)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-eec86016c8"></a>L53–56 | const | `child` | （待补） |  |

### `design/units/texture.py` <a id="f-6128f99536"></a>

> （小结待补）

- 类型 python · 151 行 · 6,754 字节 · blob `80005f14a9` · 解析：python ast · 索引单元 22
- 被引用：[`design/units/README.md`](07-design-data.md#f-68e9500b30)、[`design/units/bake.mjs`](#f-56f39c379c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-95abc63f4e"></a>L1–6 | 语句 | `"""贴图：只留用到的部件，离线放大到够高分屏用，重新排紧，存成 webp。 官方贴图里一位干员只有两百来像素高，直接放到手机上是糊的，所以` | （待补） |  |
| <a id="u-955e7b58a4"></a>L7 | import | `import json` | （仅为副作用导入） |  |
| <a id="u-76df77770a"></a>L8 | import | `import subprocess` | （仅为副作用导入） |  |
| <a id="u-97f3a9b247"></a>L9 | import | `import sys` | （仅为副作用导入） |  |
| <a id="u-d33d84a4e6"></a>L10 | import | `from pathlib import Path` | （仅为副作用导入） |  |
| <a id="u-45ff8053b8"></a>L12 | import | `import numpy as np` | （仅为副作用导入） |  |
| <a id="u-1c86a3ba46"></a>L13 | import | `from PIL import Image` | （仅为副作用导入） |  |
| <a id="u-2eb366fb14"></a>L14 | import | `from scipy import ndimage` | （仅为副作用导入） |  |
| <a id="u-6c32be382f"></a>L16 | 赋值 | `SCALE` | （待补） |  |
| <a id="u-3409b8360c"></a>L17 | 赋值 | `PAD` | （待补） |  |
| <a id="u-f0c4da36b0"></a>L18 | 赋值 | `QUALITY` | （待补） |  |
| <a id="u-dba4e2e962"></a>L19 | 赋值 | `ALPHA` | （待补） |  |
| <a id="u-9c5e27e0ea"></a>L20 | 赋值 | `SOFT_ALPHA` | （待补） |  |
| <a id="u-0257193508"></a>L23–34 | 函数 | `straight` | （待补） | ← [`enlarge`](#u-a0116286b4) [`pack`](#u-12f06c5265) |
| <a id="u-a0116286b4"></a>L37–55 | 函数 | `enlarge` | （待补） | → [`straight`](#u-0257193508)<br>← [`main`](#u-30b4033196) |
| <a id="u-dc5707c086"></a>L58–82 | 函数 | `arrange` | （待补） | ← [`pack`](#u-12f06c5265) |
| <a id="u-5a9857316c"></a>L85–89 | 函数 | `soft` | （待补） |  |
| <a id="u-12f06c5265"></a>L92–129 | 函数 | `pack` | （待补） | → [`arrange`](#u-dc5707c086) [`straight`](#u-0257193508) |
| <a id="u-c4adc37091"></a>L132–135 | 函数 | `stale` | （待补） | ← [`main`](#u-30b4033196) |
| <a id="u-30b4033196"></a>L138–147 | 函数 | `main` | （待补） | → [`enlarge`](#u-a0116286b4) [`stale`](#u-c4adc37091)<br>← [`if __name__ == "__main__": main()`](#u-5b535a03ed) |
| <a id="u-37a7c63245"></a>L139 | import | ↳ `from concurrent.futures import ProcessPoolExecutor` | （仅为副作用导入） |  |
| <a id="u-5b535a03ed"></a>L150–151 | 语句 | `if __name__ == "__main__": main()` | （待补） | → [`main`](#u-30b4033196) |

