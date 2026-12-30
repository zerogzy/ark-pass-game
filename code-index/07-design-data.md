# 设计数据与文档（design/）

卡面生成流程产出的数据文件（JSON / 数据型 JS / CSV / 列表）、说明文档与预览压缩包分卷。JSON 的「路径」一列用 `$` 表示根、`[]` 表示数组元素、`.*` 表示映射表的值。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`design/bust/fixes.json`](#f-67c89ccf13) | 5 | 11 | 半身像的手动修正，键是「干员id_阶段」：`box` 直接给裁切框，`above` 给官方全身原图在立绘上的位置，用来补画布外被切掉的耳朵。 |
| [`design/bust/requirements.txt`](#f-4eebe9715b) | 4 | 1 | 生成半身像用的 Python 依赖：numpy、Pillow 和 4.x 的 opencv（5 去掉了找脸用的分类器）。 |
| [`design/bust/spots.json`](#f-93ba20fbbc) | 786 | 7 | 全部半身像的对位记录，由 `make-bust.py` 写入，有记录的不再下载和对位。键是「干员id_阶段」。 |
| [`design/card3d-all/PREVIEW-README.txt`](#f-f311b32ff3) | 32 | 1 | 随预览 ZIP `ark-pass-card-v6.1-previews.zip` 一起分发的简版中文说明（32 行纯文本），面向拿到压缩包的人而不是开发者。说明包内有什么（`c… |
| [`design/card3d-all/README.md`](#f-f173d66589) | 66 | 7 | `design/card3d-all/` 目录的开发者说明，标题为「v6.1 全卡面导出源文件（居中/全身修复）」，开头声明只是预览导出、未改动线上 `server/ui`、未部… |
| [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](#f-39f2b7eb54) | — | 1 | 预览合集 `ark-pass-card-v6.1-previews.zip` 按字节硬切出的第 1 分卷（94,371,840 字节 = 90 MiB），因为完整 ZIP 超过 … |
| [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](#f-c2cf671d37) | — | 1 | 同一预览 ZIP 的第 2（最后）分卷，81,275,265 字节，包含后半部分卡面 JPEG 以及 ZIP 的中央目录和结尾记录，单独无法解压。与 `.part-00` 拼接后… |
| [`design/card3d-all/art-list.txt`](#f-7ff3a37f97) | 535 | 1 | 卡面 2D 立绘文件名清单：535 行、每行一个 `{id}_{stage}.webp`，无重复，是 784 张卡去重后实际用到的素材文件集合。它与线上 `public/_v02… |
| [`design/card3d-all/card-assets.json`](#f-0189182de6) | 6,374 | 7 | （与 `data/card-assets.json` 内容完全相同的副本。）卡片 key（`<干员id>:<stage>`）到卡面资源的映射，共 1062 条、多行格式化 JSO… |
| [`design/card3d-all/cards-print.json`](#f-95590cf659) | 16,466 | 22 | 印刷图解析的遗留中间数据：784 项，前 17 个字段与 `cards-resolved.json` 逐项相同（`art`/`artKind` 仍是 full/portrait … |
| [`design/card3d-all/cards-resolved-print.js`](#f-c5a9674f84) | 1 | 22 | v6.1 当前使用的数据型 JS：单行把 784 张卡的数组赋给全局 `window.CARDS`，内容与 `cards-resolved-print.json` 相同，结构比 … |
| [`design/card3d-all/cards-resolved-print.json`](#f-c98537b68b) | 16,466 | 22 | 当前（v6.1）实际使用的卡面数据：在 `cards-resolved.json` 基础上把 `art`/`artKind` 换成源站 1:2 印刷图（`print` 534、`… |
| [`design/card3d-all/cards-resolved.js`](#f-452fde6c62) | 1 | 20 | v6 历史素材方案的数据型 JS：单行把 784 张卡（56 期 × 14 张）的数组赋给全局 `window.CARDS`，内容与 `cards-resolved.json` … |
| [`design/card3d-all/cards-resolved.json`](#f-eac0e4846e) | 14,898 | 20 | 管线第二步产物：`resolve-art.mjs` 读 `cards.json`，对源站 `https://ark.rainfall.asia` 做 HEAD 探测，为每张卡补上… |
| [`design/card3d-all/cards.json`](#f-51a3e31ac8) | 12,546 | 17 | 卡面导出管线的第一步产物：`build-cards.mjs` 请求服务端 `GET /api/catalog`（基址取 `ARK_PASS_API_BASE`，默认 `http:… |
| [`design/card3d-all/manifest.csv`](#f-8804eb764f) | 785 | 13 | `manifest.json` 的 CSV 版本，由 `render-cards.mjs` 同时写出：带 UTF-8 BOM，1 行表头加 784 行数据，12 列（`seria… |
| [`design/card3d-all/manifest.json`](#f-561339371f) | 10,978 | 15 | 784 张导出卡面的映射清单（2 空格缩进的 JSON 数组，每条 12 个字段：编号、期数、卡片 key、英文名、阶段、品质、图片文件名、素材 URL 与类型）。写出它的是 `… |
| [`design/card3d-all/requirements.txt`](#f-47abd9913c) | 4 | 1 | 做卡脚本的 Python 依赖清单，用 `pip install -r` 安装；网站运行时用不到。 |
| [`design/card3d/README.md`](#f-dad68a20dc) | 54 | 6 | 3D 检视视觉提案的说明文档，开头声明状态为「仅设计稿 / mockup，未修改线上前端、未部署」。内容包括 v6 修订要点（主名改官方英文 `AMIYA`、卡面删除 `.fro… |
| [`design/cards/README.md`](#f-5a4ae27607) | 45 | 5 |  |
| [`design/cards/arts.json`](#f-b9de90548b) | 47 | 3 |  |
| [`design/cards/poses.json`](#f-0262de9d78) | 135 | 9 |  |
| [`design/cards/recipes/any.json`](#f-addf0c71c9) | 23 | 31 |  |
| [`design/cards/recipes/bluep.json`](#f-f55d65c841) | 23 | 33 |  |
| [`design/cards/recipes/chen.json`](#f-bc65b9a43d) | 23 | 28 |  |
| [`design/cards/recipes/crow.json`](#f-3962838e10) | 22 | 37 |  |
| [`design/cards/recipes/exusiai.json`](#f-1430b4e775) | 24 | 28 |  |
| [`design/cards/recipes/foe.json`](#f-74b28932f1) | 10 | 102 |  |
| [`design/cards/recipes/heyak.json`](#f-7f82978037) | 22 | 41 |  |
| [`design/cards/recipes/hoshiguma.json`](#f-10468ee444) | 23 | 31 |  |
| [`design/cards/recipes/link.json`](#f-50199ad041) | 26 | 34 |  |
| [`design/cards/recipes/mlyss.json`](#f-d742f6f4f0) | 22 | 38 |  |
| [`design/cards/recipes/necras.json`](#f-9e9748c3f2) | 22 | 31 |  |
| [`design/cards/recipes/sbell.json`](#f-4ff740dc68) | 23 | 35 |  |
| [`design/cards/recipes/surtr.json`](#f-6ac6622cd8) | 23 | 27 |  |
| [`design/cards/recipes/texas.json`](#f-acf08d2834) | 26 | 30 |  |
| [`design/cards/recipes/w.json`](#f-55e9c99ebb) | 23 | 26 |  |
| [`design/icons/README.md`](#f-c9ec7623fb) | 13 | 1 |  |
| [`design/icons/icons.json`](#f-63c356f954) | 143 | 27 |  |
| [`design/icons/mask.json`](#f-ebb5c3db44) | 21 | 13 |  |
| [`design/props/README.md`](#f-5a6c6b68f2) | 22 | 2 |  |
| [`design/props/official.json`](#f-7b9e1f3a8a) | 9 | 9 |  |
| [`design/scenes/bosses.json`](#f-da2966d367) | 8 | 8 |  |
| [`design/scenes/fields.json`](#f-6bc40b46e2) | 14 | 50 |  |
| [`design/scenes/scenes.json`](#f-be198ba106) | 95 | 20 |  |
| [`design/units/README.md`](#f-68e9500b30) | 54 | 7 |  |
| [`design/units/face.json`](#f-0e6bb6dab3) | 19 | 33 |  |
| [`design/units/faces.json`](#f-178ca0c435) | 52 | 9 |  |
| [`design/units/moves.json`](#f-9909ef3fb0) | 93 | 56 |  |
| [`design/units/roster.json`](#f-cce9ea1f3f) | 83 | 33 |  |

## 逐文件索引

### `design/bust/fixes.json` <a id="f-67c89ccf13"></a>

> 半身像的手动修正，键是「干员id_阶段」：`box` 直接给裁切框，`above` 给官方全身原图在立绘上的位置，用来补画布外被切掉的耳朵。

- 类型 json · 5 行 · 170 字节 · blob `3930bf6e7e` · 解析：JSON.parse + 结构推断 · 索引单元 11
- 被引用：[`design/bust/make-bust.py`](06-design-code.md#f-a962737481)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-f86b8c1c79"></a>L1–5 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-5ba1b95e0b"></a>`$` | object | 1 | 3 个键 | 旧文件的超标记录：键是仓库相对路径，值是该文件允许保留的超标量。由 `tools/code-style.mjs --tighten` 写出，`report` 读取。 |
| <a id="u-9afe9db743"></a>`$.char_130_doberm_1` | object | 1 | 1 个键 | 这张半身像的手动修正项。 |
| <a id="u-28554ee31c"></a>`$.char_130_doberm_1.above` | array | 1 | 长度 3 | 官方全身原图在立绘上的位置，用来补上画布以外的一截。 |
| <a id="u-b189f49854"></a>`$.char_130_doberm_1.above[]` | number | 3 | `1.188`×1 `30.026`×1 `-120.423`×1 | 官方全身原图在立绘上的缩放、横向和纵向平移。 |
| <a id="u-87acc5104f"></a>`$.char_4198_christ_2` | object | 1 | 1 个键 | 这张半身像的手动修正项。 |
| <a id="u-6641c9676a"></a>`$.char_4198_christ_2.box` | array | 1 | 长度 3 | 这张半身像手动指定的裁切框，自动对位不合适时用它。 |
| <a id="u-c785bf27db"></a>`$.char_4198_christ_2.box[]` | number | 3 | `215`×1 `25`×1 `430`×1 | 手动裁切框的左、上、宽，按立绘宽 700 算。 |
| <a id="u-caca1ae1ad"></a>`$.char_496_wildmn_1` | object | 1 | 1 个键 | 这张半身像的手动修正项。 |
| <a id="u-bf19947ee7"></a>`$.char_496_wildmn_1.above` | array | 1 | 长度 3 | 官方全身原图在立绘上的位置，用来补上画布以外的一截。 |
| <a id="u-c9c562c31a"></a>`$.char_496_wildmn_1.above[]` | number | 3 | `1.992`×1 `-669.898`×1 `-547.691`×1 | 官方全身原图在立绘上的缩放、横向和纵向平移。 |

### `design/bust/requirements.txt` <a id="f-4eebe9715b"></a>

> 生成半身像用的 Python 依赖：numpy、Pillow 和 4.x 的 opencv（5 去掉了找脸用的分类器）。

- 类型 text · 4 行 · 92 字节 · blob `d3f62c5e41` · 解析：整文件 · 索引单元 1
- 被引用：[`design/bust/make-bust.py`](06-design-code.md#f-a962737481)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-8c638cb199"></a>L1–4 | 文件 | `(整个文件)` | numpy、Pillow 和限定在 4.x 的 opencv-python-headless。 |

### `design/bust/spots.json` <a id="f-93ba20fbbc"></a>

> 全部半身像的对位记录，由 `make-bust.py` 写入，有记录的不再下载和对位。键是「干员id_阶段」。

- 类型 json · 786 行 · 65,203 字节 · blob `f62db602a3` · 解析：JSON.parse + 结构推断 · 索引单元 7
- 被引用：[`design/bust/make-bust.py`](06-design-code.md#f-a962737481)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-6b5ede0d5c"></a>L1–786 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-eab446b359"></a>`$` | object | 1 | 映射表，键例：`char_002_amiya_1` `char_002_amiya_2` `char_003_kalts_1` | 对位记录的根对象，每张半身像一项，含 `place` 和 `face`。 |
| <a id="u-53bf2efa0c"></a>`$.*` | object | 784 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-0dfe587942"></a>`$.*.place` | array×783 null×1 | 784 | 长度 3（共 2349 项） | 官方半身像在立绘上的缩放和平移，对不上时是空。 |
| <a id="u-606148b15d"></a>`$.*.place[]` | number | 2349 | 例：`1.3` `201.843` `180.207`（不同值 >40）；范围 -237.034–634.532 | 依次是缩放、横向平移、纵向平移。 |
| <a id="u-bd1e3b8284"></a>`$.*.face` | array×541 null×243 | 784 | 长度 3（共 1623 项） | 半身像里脸的位置和宽度，没找到时是空。 |
| <a id="u-150da4de94"></a>`$.*.face[]` | number | 1623 | 例：`98.2` `138.2` `117.5`（不同值 >40）；范围 40.5–199 | 依次是脸中心的横坐标、纵坐标和脸宽，按半身像像素算。 |

### `design/card3d-all/PREVIEW-README.txt` <a id="f-f311b32ff3"></a>

> 随预览 ZIP `ark-pass-card-v6.1-previews.zip` 一起分发的简版中文说明（32 行纯文本），面向拿到压缩包的人而不是开发者。说明包内有什么（`cards/` 784 张 700×1400 JPEG、`gallery.html`、`manifest.*`、`cards-resolved-print.js`）、v6.1 修正了什么（改用 print 图、249 张精一回退精二、Bellone E2 兜底）以及解压后打开 `gallery.html` 的用法。ZIP 里的副本与仓库这份内容相同，被 `design/card3d-all/README.md` 引用。

- 类型 text · 32 行 · 1,456 字节 · blob `68254cfbae` · 解析：整文件 · 索引单元 1
- 被引用：[`design/card3d-all/README.md`](#f-f173d66589)
- 引用：[`design/card3d-all/cards-resolved-print.js`](#f-c5a9674f84)、[`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534)、[`design/card3d-all/manifest.csv`](#f-8804eb764f)、[`design/card3d-all/manifest.json`](#f-561339371f)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-3972eee1c1"></a>L1–32 | 文件 | `(整个文件)` | 随预览 ZIP 分发的简版说明全文：声明本包只是设计预览、不含也未改动线上程序，列出包内 `cards/`（784 张 700×1400 JPEG）、`gallery.html`（可按期数/阶段/品质/英文名筛选）、`manifest.csv`/`manifest.json`、`cards-resolved-print.js`。记录 v6.1 修正：主图统一改用 1:2 的 print 图（768×1536），249 张精一卡回退使用同干员精二 print（`art_kind` 为 `print-e2-fallback`），1 张 Bellone E2 保留 `full` 图兜底。另注明 784 = 56 期 × 14 张、只显示官方英文 `title`、副标固定 `RHODES ISLAND`、卡面不标磨损，以及底部 `NO.` 0001–0784 只是预览序号，正式实装要换成抽到的实际序列号。 |

### `design/card3d-all/README.md` <a id="f-f173d66589"></a>

> `design/card3d-all/` 目录的开发者说明，标题为「v6.1 全卡面导出源文件（居中/全身修复）」，开头声明只是预览导出、未改动线上 `server/ui`、未部署。内容包括导出范围（784 张 = 56 期 × 14，700×1400 JPEG）、v6.1 的素材策略（534 张同阶段 print、249 张 `print-e2-fallback`、1 张 Bellone E2 用 full 兜底）、目录内各脚本与数据文件的职责、预览 ZIP 的结构，以及复现命令 `node resolve-art.mjs` → `node resolve-print.mjs` → `node render-cards.mjs` 和运行时要能访问的三个 `ark.rainfall.asia` 素材路径。

- 类型 markdown · 66 行 · 3,775 字节 · blob `7485924e81` · 解析：Markdown 标题 · 索引单元 7
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)
- 引用：[`design/card3d-all/PREVIEW-README.txt`](#f-f311b32ff3)、[`design/card3d-all/cards-resolved-print.js`](#f-c5a9674f84)、[`design/card3d-all/cards-resolved-print.json`](#f-c98537b68b)、[`design/card3d-all/cards-resolved.js`](#f-452fde6c62)、[`design/card3d-all/cards-resolved.json`](#f-eac0e4846e)、[`design/card3d-all/cards.json`](#f-51a3e31ac8)、[`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2)、[`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a)、[`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534)、[`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e)、[`design/card3d-all/manifest.csv`](#f-8804eb764f)、[`design/card3d-all/manifest.json`](#f-561339371f)、[`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca)、[`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54)、[`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459)、[`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935)、[`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d)、[`design/card3d-all/render.html`](06-design-code.md#f-7783149c18)、[`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee)、[`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990)、[`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480)、[`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a)

- <a id="u-181e51e9d9"></a>L1–66 `# 缘缘庄通行证 · v6.1 全卡面导出源文件（居中/全身修复）`
  - <a id="u-914d3ae6d5"></a>L5–16 `## 范围`
  - <a id="u-43dcf9ae94"></a>L17–26 `## 素材与居中修复`
  - <a id="u-e560f99b18"></a>L27–39 `## 文件说明`
  - <a id="u-e8cf775d85"></a>L40–48 `## 预览 ZIP 结构`
  - <a id="u-ca39ff695d"></a>L49–61 `## 复现（有 Playwright 的机器）`
  - <a id="u-4af54115d2"></a>L62–66 `## 设计来源`

### `design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00` <a id="f-39f2b7eb54"></a>

> 预览合集 `ark-pass-card-v6.1-previews.zip` 按字节硬切出的第 1 分卷（94,371,840 字节 = 90 MiB），因为完整 ZIP 超过 GitHub 单文件 100 MB 限制才拆分。它不是独立的 ZIP，必须与 `.part-01` 顺序拼接后才能解压（合并命令和 SHA-256 写在仓库根 `README.md`，合并产物被 `.gitignore` 忽略）。没有任何代码引用，纯属分发用的二进制制品。

- 类型 binary · 94,371,840 字节 · blob `4d8e76a23c` · 索引单元 1
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)
- 分卷所属压缩包：`ark-pass-card-v6.1-previews.zip`（合并后内容见 [交叉引用 · 预览压缩包](13-xref.md#预览压缩包分卷)）

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-f1bdac3083"></a>L1 | 文件 | `(整个文件)` | 预览 ZIP 的第 1 分卷（二进制，94,371,840 字节，恰为 90 MiB）：以 ZIP 本地文件头签名 `PK` 开头，第一个条目是 `ark-pass-card-v6.1-previews/gallery.html`，随后是其余 6 个文本文件和 `cards/` 下的 JPEG，切点落在 `cards/0432_issue-31_gitano_e2.jpg` 的数据中间。需按顺序与 `.part-01` 拼接（`cat part-00 part-01 > zip`，或 Windows 下 `copy /b`）后才能解压，单独打开会报损坏。 |

### `design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01` <a id="f-c2cf671d37"></a>

> 同一预览 ZIP 的第 2（最后）分卷，81,275,265 字节，包含后半部分卡面 JPEG 以及 ZIP 的中央目录和结尾记录，单独无法解压。与 `.part-00` 拼接后得到 175,647,105 字节的完整 ZIP：791 个条目全部不压缩存储，即 784 张 700×1400 的卡面 JPEG 加 `gallery.html/.css/.js`、`cards-resolved-print.js`、`manifest.csv`、`manifest.json`、`PREVIEW-README.txt`。没有代码引用它。

- 类型 binary · 81,275,265 字节 · blob `bb85dbc442` · 索引单元 1
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)
- 分卷所属压缩包：`ark-pass-card-v6.1-previews.zip`（合并后内容见 [交叉引用 · 预览压缩包](13-xref.md#预览压缩包分卷)）

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d1a3621104"></a>L1 | 文件 | `(整个文件)` | 预览 ZIP 的第 2 分卷（81,275,265 字节）：从 `0432_issue-31_gitano_e2.jpg` 的后半段接续到 `cards/0784_issue-56_herdbells_e2.jpg`，末尾是中央目录（整包偏移 175,561,015、长 86,068 字节，登记 791 个条目）和结尾记录。两卷拼接后共 175,647,105 字节，实测 SHA-256 为 `205413556660495ffbc3ab6ca1cf33ec3095a4b29979fbcc2c4721239120975b`，与根 `README.md` 记载一致。包内 784 张 JPEG 全部是 700×1400、单张约 126–325 KB，7 个文本文件与仓库同名文件内容相同（仅换行符差异）。 |

### `design/card3d-all/art-list.txt` <a id="f-7ff3a37f97"></a>

> 卡面 2D 立绘文件名清单：535 行、每行一个 `{id}_{stage}.webp`，无重复，是 784 张卡去重后实际用到的素材文件集合。它与线上 `public/_v024/minigames/pass/media/card-art/` 目录的 535 个文件完全一致，顺序等于 `cards-resolved-print.js` 中 `art` 的首次出现顺序。仓库内没有任何脚本读写它，是整理素材时留下的参考清单。

- 类型 text · 535 行 · 12,242 字节 · blob `e8c77aedeb` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-ebcdc651f7"></a>L1–535 | 文件 | `(整个文件)` | 纯文本清单，每行一个立绘文件名 `{id}_{stage}.webp`（如 `char_002_amiya_1.webp`），共 535 行且无重复：158 个 `_1`（精一图）、377 个 `_2`（精二图），因为 249 张精一卡借用精二图所以远少于 784。顺序等于 `cards-resolved-print.js` 中 `art` 去重后的首次出现顺序（也等于 `cards-resolved.js` 里 `full` 素材的去重文件名），集合与线上 `public/_v024/minigames/pass/media/card-art/` 的 535 个文件完全一致。仓库里没有脚本读取或生成它，推测是下载/核对卡面素材时手工导出的。 |

### `design/card3d-all/card-assets.json` <a id="f-0189182de6"></a>

> （与 `data/card-assets.json` 内容完全相同的副本。）卡片 key（`<干员id>:<stage>`）到卡面资源的映射，共 1062 条、多行格式化 JSON，为每张卡补上成品卡面 `face`、立绘 `art`、立绘类型 `artKind` 和预览序号 `previewSerial`。`app/catalog.js` 启动时从 `config.dataDir` 可选加载（读不到就当空对象），把每条记录摊平进卡片元数据，再经 `GET /api/catalog` 的 `cards[]` 和展示接口下发给前端 `app.js`、`card-viewer.js`、`showcase.js`。所有路径都相对前端目录 `public/_v024/minigames/pass/`；`design/card3d-all/card-assets.json` 是内容完全相同的副本。

- 类型 json · 6,374 行 · 212,646 字节 · blob `e7ba7ef13e` · 解析：JSON.parse + 结构推断 · 索引单元 7
- 被引用：[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)
- 内容完全相同的副本：[`data/card-assets.json`](08-data.md#f-38644af639)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-34c6a480b4"></a>L1–6374 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-baa3bbf303"></a>`$` | object | 1 | 映射表，键例：`char_002_amiya:1` `char_002_amiya:2` `char_113_cqbw:1` | 顶层是一个对象映射：键为卡片 key `<干员id>:<stage>`（如 `char_002_amiya:1`，`stage` 1 为精一、2 为精二、3、4 为 6 星卡的红色版和白色棱彩版），值为该卡的卡面资源记录，共 1062 条，与 `data/catalog.json` 展开后的卡片一一对应；6 星的 278 条由 `make-stars.py` 写在最后。`app/catalog.js` 模块加载时读取它（可选：读取或解析失败就用空对象 `{}`，服务照常启动），并把每条记录合并进卡片元数据，随 `GET /api/catalog` 的 `cards[]` 下发。 |
| <a id="u-b34617ff45"></a>`$.*` | object | 1062 | 4 个键 | 单张卡的资源记录，固定 4 个字符串字段 `face`、`art`、`artKind`、`previewSerial`。`app/catalog.js` 把它摊平到卡片对象上，并给 `face`、`art` 加上版本号，所以前端直接读 `card.face`、`card.art`；列表和格子里显示的是另外画的小图 `card.thumb`，`face` 只给 3D 画法当原画，或在小图取不到地址时顶上。 |
| <a id="u-ce1407c6a7"></a>`$.*.face` | string | 1062 | 例：`./media/card-faces/0001_issue-01_amiya_e1.jpg` `./media/card-faces/0002_issue-01_amiya_e2.jpg` `./media/card-faces/0003_issue-01_w_e1.jpg`（不同值 >40） | 预渲染成品卡面（700×1400 的 JPG，已含边框、星星标、英文名和 `NO.` 编号）的路径，相对前端目录 `public/_v024/minigames/pass/`，指向 `media/card-faces/`，命名为 `<previewSerial>_issue-<两位期号>_<英文名 slug>_e<stage>.jpg`，1062 条互不重复；英文名是西里尔字母等非拉丁字符时 slug 为空（如 `0029_issue-03__e1.jpg`，共 38 条）。前端 `app.js` 的 `cardFaceSrc()`/`cardFaceHtml()` 用它渲染小卡片、图鉴格子、展示通行证预览和自定义展示候选项，`card-viewer.js` 用它做 3D 卡的正面，`app/showcase.js` 的 `showcasePayload` 原样返回。 |
| <a id="u-10b8e6256b"></a>`$.*.art` | string | 1062 | 例：`./media/card-art/char_002_amiya_1.webp` `./media/card-art/char_002_amiya_2.webp` `./media/card-art/char_113_cqbw_1.webp`（不同值 >40） | 不带卡框和文字的立绘路径，形如 `./media/card-art/<干员id>_<stage>.webp`，1062 条各指向自己的文件：精一 407 张是 `make-cutout.py` 从成品卡面抠出的 700×1400 透明图，精二除 `char_4037_demetr_2.webp`（2048×2048，唯一 `artKind` 为 `full`）外是 768×1536，6 星 278 张是 `make-stars.py` 做的 700×1400 图：`_3` 是红色背景版，`_4` 是棱彩版，场景提亮、人物不变，没画东西的地方透明。前端把它当作 `cutout` 传给 `box-art.js` 的 `passLayers`，用来把卡面拆成能前后错开的几层；检视器和展示页缺 `face` 时也用它垫底。`app/showcase.js` 的 `showcasePayload` 原样透传。 |
| <a id="u-6828d65054"></a>`$.*.artKind` | string | 1062 | `print`×1062 | 立绘来源类型，现在全部是 `print`（1:2 的立绘；`char_4037_demetr:2` 原来是方形的 `full`，用 `make-figure.py` 按卡面对好以后也改了）。取值最初由 `design/card3d-all/` 下的 `resolve-art.mjs`、`resolve-print.mjs` 标注；运行时只由 `app/showcase.js` 的 `showcasePayload` 透传给展示页，前端不据此分支。 |
| <a id="u-f054222b05"></a>`$.*.previewSerial` | string | 1062 | 例：`0001` `0002` `0003`（不同值 >40） | 四位补零的预览序号字符串，取值 `0001`~`0784`，即该卡在整个目录中的顺序号，与 `face` 文件名前缀以及成品卡面上印的 `NO.` 一致。`card-viewer.js` 在没有实际持有实例（图鉴预览）时用它充当卡面编号，有实例时改用实例自己的 `serial_number`；它不是全服铸造编号（后者由 `pass_serials` 表在抽卡时分配）。 |

### `design/card3d-all/cards-print.json` <a id="f-95590cf659"></a>

> 印刷图解析的遗留中间数据：784 项，前 17 个字段与 `cards-resolved.json` 逐项相同（`art`/`artKind` 仍是 full/portrait 原值），另加 `printArt`/`printKind` 记录 1:2 print 素材的解析结果。仓库内没有任何脚本读或写这个文件名（现有 `resolve-print.mjs` 直接输出 `cards-resolved-print.json`），应是早期版本解析脚本的输出；`cards-resolved-print.json` 相当于把它的 `printArt`/`printKind` 覆盖到 `art`/`artKind` 上。适合用来对照同一张卡 full/portrait 与 print 两套素材。

- 类型 json · 16,466 行 · 457,394 字节 · blob `3215054b43` · 解析：JSON.parse + 结构推断 · 索引单元 22

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-a6d9d499a2"></a>L1–16466 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-083c992351"></a>`$` | array | 1 | 长度 784 | 顶层数组，固定 784 项（56 期 × 14 张），顺序与 `cards-resolved.json` 完全一致：期号升序、期内按 catalog 顺序，`serial` 等于下标 + 1。仓库内没有脚本读写 `cards-print.json`，它是 print 素材解析留下的中间产物。 |
| <a id="u-bc4399be06"></a>`$[]` | object | 784 | 19 个键 | 一张卡面（干员 × 精英阶段）的记录，共 19 个字段：前 17 个与 `cards-resolved.json` 同位置的项逐字段相同（`art`/`artKind` 保留 full/portrait 原值），另加 `printArt`/`printKind` 存放 1:2 印刷图的解析结果。 |
| <a id="u-d1c1bc1ba5"></a>`$[].key` | string | 784 | 例：`char_002_amiya:1` `char_002_amiya:2` `char_113_cqbw:1`（不同值 >40） | 卡面唯一键，格式 `{id}:{stage}`（如 `char_002_amiya:1`），784 个互不重复，与服务端 `app/catalog.js` 给卡生成的 key 同源。本文件无脚本读取；同名字段在 `cards-resolved-print.json` 里才被 `render.js` 写进 `data-key`。 |
| <a id="u-5875c5b851"></a>`$[].id` | string | 784 | 例：`char_002_amiya` `char_113_cqbw` `char_400_weedy`（不同值 >40） | 干员 ID，形如 `char_<数字>_<代号>`，共 407 个不同值；每个 id 对应 2 条记录，只有 30 名 1~3 星干员仅有 `stage` 1 的 1 条。`art`、`printArt` 的文件名都由它加阶段号拼成。 |
| <a id="u-2d4561bab5"></a>`$[].name` | string | 784 | 例：`阿米娅` `W` `温蒂`（不同值 >40） | 干员中文名（如 `阿米娅`），407 个不同值，源自 `data/catalog.json` 的 `operator.name`（缺省时服务端回退为 id）。卡面只显示 `title`，本字段在设计脚本里没有被用到。 |
| <a id="u-0808d13511"></a>`$[].title` | string | 784 | 例：`Amiya` `W` `Weedy`（不同值 >40） | 官方英文/外文名（如 `Amiya`、`Skadi the Corrupting Heart`，还有 `Роса`、`Młynar` 这类非 ASCII 名），407 个不同值、无空值。在卡面管线中它被转大写作主标题，并用于生成导出文件名的 slug。 |
| <a id="u-c21b566c4f"></a>`$[].number` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 服务端卡元数据里的期号（`app/catalog.js` 取 `Number(issue.number)`），范围 1–56。784 行都与 `issue` 相等，属于冗余字段，设计脚本只读 `issue`。 |
| <a id="u-6f864971c3"></a>`$[].stage` | number | 784 | `1`×407 `2`×377 | 精英阶段：`1` = 精英一（407 张）、`2` = 精英二（377 张）；差出的 30 张来自只有一个 edition 的低星干员。与 `id` 一起构成 `key`，也决定素材 URL 里的 `_{stage}` 后缀。 |
| <a id="u-1af4d979ce"></a>`$[].rarity` | string | 784 | `epic`×139 `legendary`×139 `common`×268 `rare`×238 | 品质档，由 `app/catalog.js` 按 `TIERS[(core ? 2 : 0) + stage - 1]` 推出：非核心 E1 = `common`（268）、E2 = `rare`（238），核心 E1 = `epic`（139）、E2 = `legendary`（139）。 |
| <a id="u-25d21f75d8"></a>`$[].core` | boolean | 784 | `true`×278 `false`×506 | 是否为所在期的核心干员：`true` 278 张（139 名干员 × 2 阶段，其中 134 名六星、5 名五星），`false` 506 张；每期核心卡为 2/4/6/8 张。它只通过 `rarity` 的计算公式起作用，设计脚本不直接读取。 |
| <a id="u-8eef1bfdee"></a>`$[].stars` | number | 784 | `5`×366 `6`×268 `4`×120 `3`×17 `2`×5 `1`×8 | 干员星级 1–6（6 星 268、5 星 366、4 星 120、3 星 17、2 星 5、1 星 8 张）；1~3 星干员只有 `stage` 1。卡面渲染不使用该字段。 |
| <a id="u-88ebe46686"></a>`$[].profession` | string | 784 | `caster`×112 `sniper`×105 `special`×91 `support`×91 `warrior`×150 `medic`×71 `pioneer`×75 `tank`×89 | 职业代号，共 8 种：`warrior` 150、`caster` 112、`sniper` 105、`special` 91、`support` 91、`tank` 89、`pioneer` 75、`medic` 71。来自 catalog 的 `operator.profession`，卡面管线未使用。 |
| <a id="u-e16d74bb92"></a>`$[].team` | string | 784 | 例：`rhodes` `babel` `siracusa`（不同值 34） | 所属阵营代号，34 种取值（`rhodes` 126 最多，其次 `victoria` 62、`columbia` 52、`sargon` 44 等）。来自 catalog 的 `operator.team`，卡面管线未使用。 |
| <a id="u-533379a6cc"></a>`$[].tint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | 所属期的主题色（7 位小写 hex，如 `#ff7f7e`），是服务端把 `issue.tint` 抄到每张卡上的值（缺省 `#888888`），全表共 13 种。与 `issueTint` 逐行相同。 |
| <a id="u-997f81f328"></a>`$[].issue` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 期号 1–56，每期恰好 14 张，由 `build-cards.mjs` 从 `catalog.issues[].number` 写入，记录按它升序排列。导出文件名里的 `issue-NN` 和渲染页的 `?issue=N` 过滤都基于这个字段。 |
| <a id="u-02cedac7e1"></a>`$[].issueTint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | `build-cards.mjs` 追加的期主题色（取 `issue.tint`），784 行都等于 `tint`。仓库里没有脚本读取这个字段。 |
| <a id="u-1d0b2e63b5"></a>`$[].serial` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–784 | 预览用流水号，等于数组下标 + 1（1–784），由 `resolve-art.mjs` 赋值；卡面上显示为 4 位补零的 `NO.0001`，也是导出文件名前缀。README 注明正式实装时应换成实际抽到的序列号。 |
| <a id="u-946ee82a04"></a>`$[].art` | string | 784 | 例：`https://ark.rainfall.asia/_v024/minigames/pass/full/char_00…` `https://ark.rainfall.asia/_v024/minigames/pass/full/char_00…` `https://ark.rainfall.asia/assets/char/portrait/char_113_cqb…`（不同值 >40） | v6 阶段解析出的主图 URL，与 `cards-resolved.json` 的 `art` 逐行相同：535 张为 `https://ark.rainfall.asia/_v024/minigames/pass/full/{id}_{stage}.webp`，249 张精一卡为 `https://ark.rainfall.asia/assets/char/portrait/{id}_1.webp`。784 个值互不重复。 |
| <a id="u-77645208b4"></a>`$[].artKind` | string | 784 | `full`×535 `portrait`×249 | `art` 的素材类别：`full`（535，全幅立绘）或 `portrait`（249，全部是 `stage` 1 的半身图）。在本文件中 `portrait` 的行恰好就是 `printKind` 为 `print-e2-fallback` 的那 249 行。 |
| <a id="u-e2d31d76cb"></a>`$[].printArt` | string | 784 | 例：`https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_1…`（不同值 >40） | 1:2 卡面印刷图 URL，形如 `https://ark.rainfall.asia/_v024/minigames/pass/print/{id}_{stage}.webp`；249 张精一卡因源站没有 E1 print 而指向同干员的 `{id}_2.webp`，另有 1 张（`char_4037_demetr:2`）退回 `full/` 图。共 536 个不同 URL，与 `cards-resolved-print.json` 的 `art`/`printArt` 逐行相同。 |
| <a id="u-05f6437b30"></a>`$[].printKind` | string | 784 | `print`×534 `print-e2-fallback`×249 `full`×1 | `printArt` 的来源类别：`print`（534，同阶段印刷图）、`print-e2-fallback`（249，全部是 `stage` 1，借用同干员精二印刷图）、`full`（1，即 `char_4037_demetr:2` Bellone E2，沿用 full 图）。README 称这 1 张是源站缺 print，但同文件 `char_4037_demetr:1` 的 `print-e2-fallback` 正指向 `print/char_4037_demetr_2.webp`，两者矛盾，更可能是探测该 URL 时偶发失败（脚本把超时/非 200 一律当缺失）。取值与 `cards-resolved-print.json` 的 `artKind` 逐行一致。 |

### `design/card3d-all/cards-resolved-print.js` <a id="f-c5a9674f84"></a>

> v6.1 当前使用的数据型 JS：单行把 784 张卡的数组赋给全局 `window.CARDS`，内容与 `cards-resolved-print.json` 相同，结构比 `cards-resolved.js` 多 `printArt`/`printKind`，且 `art` 换成源站 1:2 印刷图（`print` 534、`print-e2-fallback` 249、`full` 1）。被 `gallery.html`（`gallery.js` 做筛选预览）、`render-print.html`、`render-print-sheet.html`（`render.js` 渲染卡面）以 `<script>` 加载，并原样打进预览 ZIP；`resolve-print.mjs` 和 `download-print-art.mjs` 都会重写它。

- 类型 js（数据型 JS） · 1 行 · 368,133 字节 · blob `69c9129844` · 解析：acorn (module) · 索引单元 22
- 被引用：[`design/card3d-all/PREVIEW-README.txt`](#f-f311b32ff3)、[`design/card3d-all/README.md`](#f-f173d66589)、[`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639)、[`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534)、[`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459)、[`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935)、[`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ad1b6390f3"></a>L1 | 语句 | `window.CARDS =` | 文件唯一的一条语句：把 784 个卡片对象的数组字面量（单行约 368 KB）赋给全局 `window.CARDS`，让页面用普通 `<script>` 标签在 `file://` 下不经 `fetch` 就能取到数据。`gallery.html`（`gallery.js` 复制一份做筛选）、`render-print.html`、`render-print-sheet.html`（`render.js` 按 URL 参数 `?issue=` 过滤后渲染）加载它；由 `resolve-print.mjs` 以 `window.CARDS = ` 加 `JSON.stringify(resolved)` 加分号的形式写出，`download-print-art.mjs` 结尾也会重写。 |  |

**数据结构**（右值按 JSON 解析后推断）

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-967495595c"></a>`window.CARDS $` | array | 1 | 长度 784 | 数组本体，固定 784 个元素 = 56 期 × 每期 14 张，按期数升序、期内沿用线上 `/api/catalog` 的 `issues[].cards` 顺序，`serial` 恰为下标加 1。内容与 `cards-resolved-print.json` 完全相同；`render-cards-print.mjs` 等 Playwright 脚本读那份 JSON，并按同一顺序给页面上第 N 个 `.render-card` 截图命名，所以 `.js` 与 `.json` 两份必须同序同内容。 |
| <a id="u-0c6e4de81f"></a>`window.CARDS $[]` | object | 784 | 19 个键 | 一张卡面（某干员的某个精英阶段）的记录，共 19 个字段：`key` 到 `tint` 这 12 个照搬后端 `app/catalog.js` 的卡片元数据，`issue`/`issueTint` 由 `build-cards.mjs` 追加，`serial`、`art`、`artKind` 由 `resolve-art.mjs`/`resolve-print.mjs` 写入，另有与 `art`/`artKind` 同值的 `printArt`/`printKind`。`render.js` 只读 `key`、`title`、`issue`、`stage`、`rarity`、`serial`、`art`、`artKind`，`gallery.js` 读 `title`、`key`、`issue`、`stage`、`rarity`、`serial`，其余字段在本目录没有被使用。 |
| <a id="u-b700707106"></a>`window.CARDS $[].key` | string | 784 | 例：`char_002_amiya:1` `char_002_amiya:2` `char_113_cqbw:1`（不同值 >40） | 卡片主键，格式 `{id}:{stage}`（如 `char_113_cqbw:1`），784 个互不重复，与后端 `app/catalog.js` 生成的卡片 key 以及 `data/card-assets.json` 的键相同。`render.js` 把它写进 `.render-card` 的 `data-key`，`gallery.js` 的搜索框按 `title` 加 `key` 做不区分大小写的子串匹配。 |
| <a id="u-470024e776"></a>`window.CARDS $[].id` | string | 784 | 例：`char_002_amiya` `char_113_cqbw` `char_400_weedy`（不同值 >40） | 干员 ID（游戏内 `char_数字_代号` 形式，如 `char_002_amiya`），共 407 个不同值：377 名干员有精一、精二两条记录，30 名一至三星干员只有精一。上游 `resolve-print.mjs` 用它拼素材地址 `print/{id}_{stage}.webp`；本目录的 `render.js`/`gallery.js` 不直接读取。 |
| <a id="u-06c4b0bde4"></a>`window.CARDS $[].name` | string | 784 | 例：`阿米娅` `W` `温蒂`（不同值 >40） | 干员中文名（如 `阿米娅`、`W`、`温蒂`），407 个不同值，源自 `data/catalog.json` 的 `operators[].name`。v6 卡面只印英文 `title`，`render.js` 和 `gallery.js` 都不读这个字段，留着只是方便人工对照。 |
| <a id="u-c5cc79178f"></a>`window.CARDS $[].title` | string | 784 | 例：`Amiya` `W` `Weedy`（不同值 >40） | 干员官方英文名，407 个不同值，含空格、撇号、变音符甚至西里尔字母（如 `Noir Corne`、`Ch'en`、`Młynar`、`Роса`），最长的是 `Skadi the Corrupting Heart`。`render.js` 转成大写后作为卡面主标题 `[data-name]` 并由 `fitNames()` 从 27px 起自动缩字；`gallery.js` 用它做瓦片标题和搜索，并与导出脚本一样把它规整成文件名 slug（去变音符、非 ASCII 字母数字变下划线，纯西里尔名的 slug 为空）。 |
| <a id="u-a8ecbc808a"></a>`window.CARDS $[].number` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 卡片所属期数（1–56），原样来自后端卡片元数据的 `number` 字段；本文件 784 条都与 `issue` 相等。本目录脚本统一读 `issue`，没有任何地方读 `number`。 |
| <a id="u-7e20af69f1"></a>`window.CARDS $[].stage` | number | 784 | `1`×407 `2`×377 | 精英阶段：`1` = 精英一（E1，407 张，每名干员都有），`2` = 精英二（E2，377 张）。`render.js` 据此输出「精英一阶段/精英二阶段」和 `E{stage}` 角标，`gallery.js` 用它做阶段筛选并拼出文件名后缀 `_e1`/`_e2`；阶段同时决定品质，同一干员的 E2 比 E1 高一档。 |
| <a id="u-c1b50599e3"></a>`window.CARDS $[].rarity` | string | 784 | `epic`×139 `legendary`×139 `common`×268 `rare`×238 | 品质档位：`common` 268、`rare` 238、`epic` 139、`legendary` 139，规则来自 `app/catalog.js` 的 `TIERS[(core ? 2 : 0) + stage - 1]`，即非核心 E1 为 common、E2 为 rare，核心 E1 为 epic、E2 为 legendary。`render.js` 映射成中文标签（普通/稀有/史诗/传说）并加样式类 `rarity-{rarity}`，`gallery.js` 用它做品质下拉筛选。 |
| <a id="u-e2fe1d1dbf"></a>`window.CARDS $[].core` | boolean | 784 | `true`×278 `false`×506 | 该干员是否为当期的「核心」干员：`true` 278 张（139 名干员 × 两个阶段，其中 134 名六星、5 名五星如阿米娅），`false` 506 张。核心卡占 epic/legendary 两档、非核心占 common/rare，每期核心卡为 2、4、6 或 8 张；它只在后端决定 `rarity`，本目录页面脚本不读取。 |
| <a id="u-44ab54e326"></a>`window.CARDS $[].stars` | number | 784 | `5`×366 `6`×268 `4`×120 `3`×17 `2`×5 `1`×8 | 干员星级 1–6：六星 268 张、五星 366、四星 120、三星 17、二星 5、一星 8。一至三星的 30 名干员只有精一卡，四星及以上都有两个阶段；源自 `data/catalog.json` 的 `operators[].stars`，卡面渲染和预览页都没有用到。 |
| <a id="u-d925d87978"></a>`window.CARDS $[].profession` | string | 784 | `caster`×112 `sniper`×105 `special`×91 `support`×91 `warrior`×150 `medic`×71 `pioneer`×75 `tank`×89 | 干员职业的英文标识，8 种取值：`warrior` 150、`caster` 112、`sniper` 105、`special` 91、`support` 91、`tank` 89、`pioneer` 75、`medic` 71（对应近卫、术师、狙击、特种、辅助、重装、先锋、医疗）。源自 catalog，本目录的 `render.js`/`gallery.js` 不读取。 |
| <a id="u-8dec2938d0"></a>`window.CARDS $[].team` | string | 784 | 例：`rhodes` `babel` `siracusa`（不同值 34） | 干员所属阵营/势力的英文标识，共 34 种，最多的是 `rhodes`（126 张），其次 `victoria` 62、`columbia` 52、`sargon` 44，最少的 `followers`、`sweep` 各 6 张。源自 catalog 的 `operators[].team`；卡面副标固定印 `RHODES ISLAND`，并不按这个字段渲染。 |
| <a id="u-f3a358e86c"></a>`window.CARDS $[].tint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | 所属期的主题色（`#rrggbb`），由 `app/catalog.js` 把期的 `tint` 复制到每张卡上，同一期 14 张相同，全表只有 13 种取值（如 `#ff7f7e`、`#7fffff`、`#feff7f`）。在本文件中恒等于 `issueTint`；v6 卡面渲染没有用它，线上前端用它给对应期的盒子和卡池标签上色（经 `poolInfo()` 传给 `box-art.js` 的 `coatOf`）。 |
| <a id="u-fad64f3cb8"></a>`window.CARDS $[].issue` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 期数 1–56，由 `build-cards.mjs` 遍历 `catalog.issues` 时写入，每期恰好 14 张。`render.js` 用 URL 参数 `?issue=N` 按它筛出整期卡面并显示在顶栏 `PASS ARCHIVE / NN`；`gallery.js` 用它生成「第 NN 期」下拉、做筛选并拼进文件名的 `issue-NN`。 |
| <a id="u-b8d6425b76"></a>`window.CARDS $[].issueTint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | `build-cards.mjs` 从 `catalog.issues[].tint` 追加的期主题色，784 条都与同一条记录的 `tint` 相同（13 种取值）。属于冗余字段，本目录没有脚本读取。 |
| <a id="u-6e0c40986a"></a>`window.CARDS $[].serial` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–784 | 预览用流水号 1–784，由 `resolve-art.mjs` 按数组下标加 1 写入。`render.js` 补零成 4 位印在卡面底部 `NO.` 并写入 `data-serial`，`gallery.js` 和各导出脚本把它作为图片文件名前缀（`0001_issue-01_…`）；线上 `data/card-assets.json` 的 `previewSerial` 与它补零 4 位后的值逐条相同，正式抽到卡时应显示实际序列号。 |
| <a id="u-d4683aa5dd"></a>`window.CARDS $[].art` | string | 784 | 例：`https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_1…`（不同值 >40） | 卡面主图 URL，`render.js` 直接用作 `.front-hero` 里 `<img>` 的 `src`。783 条指向源站 1:2 印刷图 `https://ark.rainfall.asia/_v024/minigames/pass/print/{id}_{stage}.webp`（其中 249 张精一卡用的是同干员的 `_2` 图），只有 `char_4037_demetr:2`（Bellone E2）是 `…/pass/full/char_4037_demetr_2.webp`；去重后 536 个 URL，全是远程地址，渲染时需要联网（`download-print-art.mjs` 可把它们改写为本地 `./art-print/` 路径，但当前文件未被改写）。 |
| <a id="u-114b2391e8"></a>`window.CARDS $[].artKind` | string | 784 | `print`×534 `print-e2-fallback`×249 `full`×1 | 主图类型：`print` 534（同阶段印刷图）、`print-e2-fallback` 249（全是精一卡，源站没有精一 print 而借用精二 print）、`full` 1（Bellone E2）。`render.js` 把 `print` 和 `print-e2-fallback` 都映射为样式类 `art-print`（`render.css` 里铺满卡面、`object-fit: cover` 顶部对齐），其余值走 `art-full`。数据里 Bellone 的精一卡却回退到了 `print/char_4037_demetr_2.webp`，与「E2 缺 print」的记录矛盾，很可能只是解析时那次 HEAD 探测失败。 |
| <a id="u-67ca716516"></a>`window.CARDS $[].printArt` | string | 784 | 例：`https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_1…`（不同值 >40） | 印刷图 URL 的副本：784 条全部与同条记录的 `art` 逐字相同。仓库里的 `resolve-print.mjs` 只改写 `art`/`artKind`，并不产生这个字段；它同样出现在中间文件 `cards-print.json`（那里 `art` 仍是 full/portrait 图，`printArt` 才是印刷图）。`render.js`/`gallery.js` 都不读取。 |
| <a id="u-eaefa797c3"></a>`window.CARDS $[].printKind` | string | 784 | `print`×534 `print-e2-fallback`×249 `full`×1 | `printArt` 对应的素材类型，784 条都与 `artKind` 相等（`print` 534、`print-e2-fallback` 249、`full` 1）。和 `printArt` 一样也存在于 `cards-print.json`，属于冗余字段，没有任何脚本读取。 |

### `design/card3d-all/cards-resolved-print.json` <a id="f-c98537b68b"></a>

> 当前（v6.1）实际使用的卡面数据：在 `cards-resolved.json` 基础上把 `art`/`artKind` 换成源站 1:2 印刷图（`print` 534、`print-e2-fallback` 249、`full` 1），由 `resolve-print.mjs` 写出；`download-print-art.mjs` 读它下载素材到 `art-print/` 并可能把 `art` 回写成 `./art-print/…` 本地路径（当前文件里 784 行仍全是远程 URL）。被 `render-cards-print.mjs`、`render-print-sheets.mjs` 读取，其孪生文件 `cards-resolved-print.js` 供 `render-print.html`、`render-print-sheet.html`、`gallery.html` 使用。文件里多出的 `printArt`/`printKind` 两列与 `art`/`artKind` 逐行相同，现有 `resolve-print.mjs` 并不会写它们，重跑脚本后会消失。

- 类型 json · 16,466 行 · 462,197 字节 · blob `c6c5e82378` · 解析：JSON.parse + 结构推断 · 索引单元 22
- 被引用：[`design/card3d-all/README.md`](#f-f173d66589)、[`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639)、[`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca)、[`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6)、[`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-72948272c6"></a>L1–16466 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-fa55b89d3a"></a>`$` | array | 1 | 长度 784 | 顶层数组，784 项，顺序同 `cards-resolved.json`（期号升序，`serial` = 下标 + 1）。`render-cards-print.mjs` 和 `render-print-sheets.mjs` 整体读入后按 `issue` 分组逐期截图，`download-print-art.mjs` 遍历它收集去重后的 `art` URL 并可能整体回写本文件。 |
| <a id="u-c7000cb5fa"></a>`$[]` | object | 784 | 19 个键 | 一张卡面记录，19 个字段 = `cards.json` 的 14 个基础字段 + `serial` + 已换成 print 素材的 `art`/`artKind` + 冗余的 `printArt`/`printKind`。同内容的单行版本在 `cards-resolved-print.js` 里以 `window.CARDS` 暴露给 `render.js` 和 `gallery.js`。 |
| <a id="u-1f03055e90"></a>`$[].key` | string | 784 | 例：`char_002_amiya:1` `char_002_amiya:2` `char_113_cqbw:1`（不同值 >40） | 卡面唯一键 `{id}:{stage}`，784 个互不重复。`render.js` 的 `cardMarkup` 把它写到 `.render-card` 的 `data-key`，`gallery.js` 的搜索框按 `title + key` 做子串匹配，现存 `manifest.csv`/`manifest.json` 也有同名列。 |
| <a id="u-5bdf74835f"></a>`$[].id` | string | 784 | 例：`char_002_amiya` `char_113_cqbw` `char_400_weedy`（不同值 >40） | 干员 ID（`char_<数字>_<代号>`），407 个不同值，同一干员的 E1/E2 两条共用。`resolve-print.mjs` 用它拼 `print/{id}_{stage}.webp` 做 HEAD 探测，`art` 的文件名也由它构成。 |
| <a id="u-a0adf73220"></a>`$[].name` | string | 784 | 例：`阿米娅` `W` `温蒂`（不同值 >40） | 干员中文名，407 个不同值，源自 catalog 的 `operator.name`。v6.1 卡面不显示中文名（README 明确只用 `title`），`render.js`、`gallery.js` 都不读它。 |
| <a id="u-5d4ba9f6d1"></a>`$[].title` | string | 784 | 例：`Amiya` `W` `Weedy`（不同值 >40） | 官方英文/外文名。`render.js` 转大写后作为 `[data-name]` 主标题，`fitNames` 从 27px 起每次减 0.5px 缩字（必要时把字距归零，最小 9px）；`gallery.js` 用它显示和搜索。`fileName()` 把它 NFKD 归一化、非字母数字替换成 `_` 作文件名 slug，西里尔文名（如 `Роса`）的 slug 为空，得到 `0029_issue-03__e1.jpg` 这样的文件名。 |
| <a id="u-bced9cf0a6"></a>`$[].number` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 服务端卡元数据里的期号，1–56，784 行都与 `issue` 相等。渲染、画廊、导出脚本都只读 `issue`，本字段未被使用。 |
| <a id="u-fed7eaacff"></a>`$[].stage` | number | 784 | `1`×407 `2`×377 | 精英阶段 `1`（407 张）或 `2`（377 张）。`render.js` 据此显示「精英一阶段 / 精英二阶段」和 `E1`/`E2`，`gallery.js` 的阶段下拉按它筛选，导出文件名以 `_e1`/`_e2` 结尾；`resolve-print.mjs` 只对 `stage === 1` 的卡尝试 E2 print 回退。 |
| <a id="u-d9e6000573"></a>`$[].rarity` | string | 784 | `epic`×139 `legendary`×139 `common`×268 `rare`×238 | 品质档：`common` 268、`rare` 238、`epic` 139、`legendary` 139，由服务端按 `core` 和 `stage` 推出。`render.js` 经 `RARITY_LABEL` 显示为 普通/稀有/史诗/传说 并加 `rarity-<值>` class，`gallery.js` 的品质下拉按它筛选。 |
| <a id="u-1bcd3e51ea"></a>`$[].core` | boolean | 784 | `true`×278 `false`×506 | 是否为所在期的核心干员（`true` 278 / `false` 506）；核心干员占 `epic`/`legendary` 两档，其余占 `common`/`rare`。设计侧脚本不直接读取。 |
| <a id="u-67f09395c3"></a>`$[].stars` | number | 784 | `5`×366 `6`×268 `4`×120 `3`×17 `2`×5 `1`×8 | 干员星级 1–6（6 星 268、5 星 366、4 星 120、3 星 17、2 星 5、1 星 8 张），来自 catalog 的 `operator.stars`。卡面与画廊均不显示，设计脚本未使用。 |
| <a id="u-d89ff2fc3a"></a>`$[].profession` | string | 784 | `caster`×112 `sniper`×105 `special`×91 `support`×91 `warrior`×150 `medic`×71 `pioneer`×75 `tank`×89 | 职业代号，8 种（`warrior`、`caster`、`sniper`、`special`、`support`、`tank`、`pioneer`、`medic`），其中 `warrior` 最多为 150 张。v6.1 卡面不展示职业，设计脚本未使用。 |
| <a id="u-9034cf3f5f"></a>`$[].team` | string | 784 | 例：`rhodes` `babel` `siracusa`（不同值 34） | 阵营代号，34 种取值（如 `rhodes`、`babel`、`siracusa`、`victoria`）。卡面副标固定写 `RHODES ISLAND` 而不取自本字段，设计脚本未使用。 |
| <a id="u-de57e7ebf9"></a>`$[].tint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | 所属期主题色（小写 hex，共 13 种），由服务端从 `issue.tint` 复制到卡上，与 `issueTint` 逐行相同。`render.js` 生成卡面时不使用它。 |
| <a id="u-a49ab7683a"></a>`$[].issue` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 期号 1–56，每期 14 张。`render.js` 读 URL 参数 `?issue=N` 并以 `String(card.issue) === issue` 过滤，同时在卡面顶栏显示 `PASS ARCHIVE / NN`；`render-cards-print.mjs`、`render-print-sheets.mjs` 按它去重排序后逐期打开渲染页（前者支持 `START_ISSUE` 起始期），`gallery.js` 用它生成「第 NN 期」下拉。 |
| <a id="u-d7edfb780c"></a>`$[].issueTint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | `build-cards.mjs` 追加的期主题色，784 行都等于 `tint`，没有任何脚本读取。 |
| <a id="u-7dd6861022"></a>`$[].serial` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–784 | 预览流水号 1–784（= 数组下标 + 1，继承自 `cards-resolved.json`）。`render.js` 以 4 位补零显示在卡面底部 `NO.` 处并写入 `data-serial`；`fileName()` 把它作为导出 JPEG 文件名的前缀，从而保证文件名唯一。 |
| <a id="u-fabc3a68c7"></a>`$[].art` | string | 784 | 例：`https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_1…`（不同值 >40） | 当前卡面实际使用的主图 URL，`render.js` 把它填进 `.front-hero img` 的 `src`。783 行是 `https://ark.rainfall.asia/_v024/minigames/pass/print/{id}_{1\|2}.webp`，1 行（`char_4037_demetr:2`）是 `full/` 图；因精一回退共用精二图，只有 536 个不同值。`download-print-art.mjs` 按它下载到 `art-print/`，下载成功的行会被改写成 `./art-print/<文件名>`，但当前文件里全是远程 URL。 |
| <a id="u-b6bd078b68"></a>`$[].artKind` | string | 784 | `print`×534 `print-e2-fallback`×249 `full`×1 | `art` 的来源类别：`print` 534（同阶段印刷图）、`print-e2-fallback` 249（全部是 `stage` 1，借用同干员 E2 印刷图）、`full` 1（`char_4037_demetr:2`，README 称 Bellone E2 源站缺 print；但 `char_4037_demetr:1` 的回退图正是 `print/char_4037_demetr_2.webp`，更可能是 `resolve-print.mjs` 探测偶发失败后原样保留了 full 图）。`render.js` 把前两者映射为 `art-print` class、`full` 映射为 `art-full`；现存 `manifest.csv`/`manifest.json` 的 `art_kind` 列与它逐行一致。 |
| <a id="u-fcee2631f7"></a>`$[].printArt` | string | 784 | 例：`https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_1…`（不同值 >40） | 印刷图 URL 的副本，784 行都与本文件的 `art` 相同。没有脚本读取它，现有 `resolve-print.mjs` 也不产生该字段（它直接覆盖 `art`），是早期解析脚本版本留下的冗余列。 |
| <a id="u-11e3e4459d"></a>`$[].printKind` | string | 784 | `print`×534 `print-e2-fallback`×249 `full`×1 | 印刷图来源类别的副本（`print` 534 / `print-e2-fallback` 249 / `full` 1），784 行都与 `artKind` 相同。同 `printArt` 一样无人读取，重跑 `resolve-print.mjs` 后不会再出现。 |

### `design/card3d-all/cards-resolved.js` <a id="f-452fde6c62"></a>

> v6 历史素材方案的数据型 JS：单行把 784 张卡（56 期 × 14 张）的数组赋给全局 `window.CARDS`，内容与 `cards-resolved.json` 完全相同，由 `resolve-art.mjs` 生成（`cards.json` 的元数据加 `serial`、`art`、`artKind`，主图为 `full` 535 张、`portrait` 249 张）。只有 `render.html` 用 `<script>` 加载它，交给 `render.js` 渲染卡面供 `render-cards*.mjs` 截图；v6.1 起主图改用印刷图，当前实际使用的是 `cards-resolved-print.js`。

- 类型 js（数据型 JS） · 1 行 · 274,960 字节 · blob `aa03c4b4ce` · 解析：acorn (module) · 索引单元 20
- 被引用：[`design/card3d-all/README.md`](#f-f173d66589)、[`design/card3d-all/render.html`](06-design-code.md#f-7783149c18)、[`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-640b0d6994"></a>L1 | 语句 | `window.CARDS =` | 文件唯一的语句：把 784 张卡的数组字面量（单行约 275 KB）赋给全局 `window.CARDS`。由 `resolve-art.mjs` 在写 `cards-resolved.json` 的同时输出，只有 `render.html` 用 `<script>` 加载，交给 `render.js` 渲染 v6（full/portrait 素材）卡面；它与 `cards-resolved-print.js` 定义的是同一个全局名，同一页面只能加载其中之一。 |  |

**数据结构**（右值按 JSON 解析后推断）

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-da1e143cd8"></a>`window.CARDS $` | array | 1 | 长度 784 | 784 个元素的数组（56 期 × 14 张），顺序、`serial` 以及除 `art`/`artKind` 外的全部字段都与 `cards-resolved-print.js` 逐条相同，内容等同 `cards-resolved.json`。`render-cards.mjs`、`render-cards-fast.mjs`、`render-cards-skip.mjs` 读那份 JSON，并按相同顺序对 `render.html` 里的 `.render-card` 逐个截图。 |
| <a id="u-15f83dec4a"></a>`window.CARDS $[]` | object | 784 | 17 个键 | 一张卡面的记录，17 个字段：`cards.json` 的 14 个（后端 catalog 元数据加 `issue`、`issueTint`）再加 `resolve-art.mjs` 写入的 `serial`、`art`、`artKind`，比 print 版少 `printArt`/`printKind`。`render.js` 实际读取的是 `key`、`title`、`issue`、`stage`、`rarity`、`serial`、`art`、`artKind`。 |
| <a id="u-9936c1508e"></a>`window.CARDS $[].key` | string | 784 | 例：`char_002_amiya:1` `char_002_amiya:2` `char_113_cqbw:1`（不同值 >40） | 卡片主键 `{id}:{stage}`（如 `char_002_amiya:2`），784 个唯一值，与线上 `/api/catalog` 返回的卡片 key 一致。`render.js` 把它输出到 `.render-card` 的 `data-key` 属性，便于在导出页里定位某张卡。 |
| <a id="u-8cd3e69ff3"></a>`window.CARDS $[].id` | string | 784 | 例：`char_002_amiya` `char_113_cqbw` `char_400_weedy`（不同值 >40） | 干员 ID（如 `char_400_weedy`），407 个不同值，同一干员的精一、精二两张卡共用。`resolve-art.mjs` 用它拼 `full/{id}_{stage}.webp` 和 `portrait/{id}_1.webp` 去探测素材；渲染页不读取。 |
| <a id="u-d731d62767"></a>`window.CARDS $[].name` | string | 784 | 例：`阿米娅` `W` `温蒂`（不同值 >40） | 干员中文名（`阿米娅`、`W`、`温蒂` 等），407 个不同值，来自 catalog 的 `operators[].name`。卡面不显示中文名，`render.js` 不读它。 |
| <a id="u-4b6308e8bf"></a>`window.CARDS $[].title` | string | 784 | 例：`Amiya` `W` `Weedy`（不同值 >40） | 干员官方英文名（`Amiya`、`W`、`Weedy` 等），407 个不同值。`render.js` 把它 `toUpperCase()` 后填入卡面主标题 `[data-name]`，`render-cards.mjs` 用它生成导出文件名的 slug 和清单里的 `title`/`display_title`。 |
| <a id="u-20240afcf9"></a>`window.CARDS $[].number` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 期数 1–56，直接取自后端卡片元数据的 `number`，在本文件里与 `issue` 逐条相等。渲染与导出脚本都只读 `issue`，这个字段没有被使用。 |
| <a id="u-ec7b1ad067"></a>`window.CARDS $[].stage` | number | 784 | `1`×407 `2`×377 | 精英阶段，`1`（精一，407 张）或 `2`（精二，377 张）。`render.js` 用它输出「精英一阶段/精英二阶段」和 `E1`/`E2`，导出文件名以 `_e{stage}` 结尾；在这份历史数据里，阶段还决定了素材类型——所有 `portrait` 都出现在精一卡上。 |
| <a id="u-a700804922"></a>`window.CARDS $[].rarity` | string | 784 | `epic`×139 `legendary`×139 `common`×268 `rare`×238 | 品质档位：`common` 268、`rare` 238、`epic` 139、`legendary` 139，由后端按「是否核心 + 阶段」算出（非核心 E1/E2 为 common/rare，核心 E1/E2 为 epic/legendary）。`render.js` 显示对应中文标签并加类名 `rarity-{rarity}`，由 `render.css` 给不同品质上色。 |
| <a id="u-0e03d3f7bf"></a>`window.CARDS $[].core` | boolean | 784 | `true`×278 `false`×506 | 是否核心干员：`true` 278 张、`false` 506 张，与 print 版数据完全一致。它决定卡片落在高两档还是低两档品质，渲染页不直接读取。 |
| <a id="u-a9c9a01041"></a>`window.CARDS $[].stars` | number | 784 | `5`×366 `6`×268 `4`×120 `3`×17 `2`×5 `1`×8 | 干员星级 1–6（六星 268 张、五星 366、四星 120、三星 17、二星 5、一星 8），一至三星干员只有精一卡。仅作元数据保留，`render.js` 不使用。 |
| <a id="u-46a5c9f4ba"></a>`window.CARDS $[].profession` | string | 784 | `caster`×112 `sniper`×105 `special`×91 `support`×91 `warrior`×150 `medic`×71 `pioneer`×75 `tank`×89 | 干员职业标识，8 种：`warrior` 150、`caster` 112、`sniper` 105、`special` 91、`support` 91、`tank` 89、`pioneer` 75、`medic` 71。来自 catalog，卡面渲染不使用。 |
| <a id="u-f9d0d66c02"></a>`window.CARDS $[].team` | string | 784 | 例：`rhodes` `babel` `siracusa`（不同值 34） | 干员阵营标识，34 种取值（`rhodes` 126 张最多，另有 `babel`、`siracusa`、`victoria`、`columbia` 等）。来自 catalog 的 `operators[].team`，卡面上的 `RHODES ISLAND` 是写死的文案，与本字段无关。 |
| <a id="u-9cbf91d467"></a>`window.CARDS $[].tint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | 所属期的主题色（`#rrggbb`，共 13 种取值，如 `#ff7f7e`），同期 14 张相同，由后端从期配置复制到每张卡。与 `issueTint` 恒等，`render.js` 不读取。 |
| <a id="u-3237375e01"></a>`window.CARDS $[].issue` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 期数 1–56（每期 14 张），由 `build-cards.mjs` 按 `catalog.issues` 顺序写入。`render.js` 通过 `?issue=N` 只渲染该期卡面并在顶栏显示 `PASS ARCHIVE / NN`，`render-cards*.mjs` 也按它逐期开页截图，可用环境变量 `START_ISSUE` 从某一期续跑。 |
| <a id="u-5f2e62a122"></a>`window.CARDS $[].issueTint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | `build-cards.mjs` 追加的期主题色，取自 `catalog.issues[].tint`，784 条都与 `tint` 相同。冗余字段，无脚本读取。 |
| <a id="u-0ba1b5b18d"></a>`window.CARDS $[].serial` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–784 | 预览流水号 1–784，`resolve-art.mjs` 以「下标 + 1」写入，是后续 print 版数据和清单沿用的编号来源。`render.js` 补零 4 位印在卡面 `NO.` 处并写入 `data-serial`，`render-cards-skip.mjs` 还用它在一期内定位缺失的卡。 |
| <a id="u-02c6e6f685"></a>`window.CARDS $[].art` | string | 784 | 例：`https://ark.rainfall.asia/_v024/minigames/pass/full/char_00…` `https://ark.rainfall.asia/_v024/minigames/pass/full/char_00…` `https://ark.rainfall.asia/assets/char/portrait/char_113_cqb…`（不同值 >40） | v6 历史方案的主图 URL：535 条是源站全身立绘 `https://ark.rainfall.asia/_v024/minigames/pass/full/{id}_{stage}.webp`（精一 158、精二 377），249 条精一卡因为没有 full 图而用半身图 `https://ark.rainfall.asia/assets/char/portrait/{id}_1.webp`（README 称其为 180×360 的 bust 图）。由 `resolve-art.mjs` 逐个 HEAD 探测后写入，784 个 URL 互不相同；`render.js` 用作 `.front-hero img` 的 `src`。 |
| <a id="u-de0285ccbe"></a>`window.CARDS $[].artKind` | string | 784 | `full`×535 `portrait`×249 | 主图类型：`full` 535、`portrait` 249（全部是精一卡）。`render.js` 把 `portrait` 映射成样式类 `art-portrait`（`render.css` 中铺满卡面、`object-fit: cover` 顶部对齐），`full` 走默认的 `art-full`。`resolve-art.mjs` 还定义了第三种兜底值 `print`（本地 `media/cards/{id}.jpg`），但这份数据里没有出现。 |

### `design/card3d-all/cards-resolved.json` <a id="f-eac0e4846e"></a>

> 管线第二步产物：`resolve-art.mjs` 读 `cards.json`，对源站 `https://ark.rainfall.asia` 做 HEAD 探测，为每张卡补上 `serial`（数组下标 + 1）、`art`、`artKind`（`full` 535 / `portrait` 249）后写出，同时写同内容的 `cards-resolved.js`（`window.CARDS = …`，供 `render.html` 加载）。它是 `resolve-print.mjs` 的输入，也被 `render-cards.mjs`、`render-cards-fast.mjs`、`render-cards-skip.mjs` 读取，用来按期截图导出 `cards/*.jpg`。README 把它归为「full 素材解析数据（历史数据）」，v6.1 的卡面已改用 print 版。

- 类型 json · 14,898 行 · 359,616 字节 · blob `d4a75e8a2f` · 解析：JSON.parse + 结构推断 · 索引单元 20
- 被引用：[`design/card3d-all/README.md`](#f-f173d66589)、[`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653)、[`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f)、[`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54)、[`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990)、[`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-363e2a8a70"></a>L1–14898 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-7014f48695"></a>`$` | array | 1 | 长度 784 | 顶层数组，784 项。`resolve-art.mjs` 用 18 个并发 worker 按原下标回填结果，所以顺序与 `cards.json` 相同（期号升序）。被 `resolve-print.mjs`、`render-cards.mjs`、`render-cards-fast.mjs`、`render-cards-skip.mjs` 整体读入。 |
| <a id="u-c0269e4fd6"></a>`$[]` | object | 784 | 17 个键 | 一张卡面记录，17 个字段 = `cards.json` 的 14 个基础字段 + `resolve-art.mjs` 追加的 `serial`、`art`、`artKind`。同内容的单行版本在 `cards-resolved.js` 里以 `window.CARDS` 提供给 `render.html` 加载的 `render.js`。 |
| <a id="u-9e2cbcaa00"></a>`$[].key` | string | 784 | 例：`char_002_amiya:1` `char_002_amiya:2` `char_113_cqbw:1`（不同值 >40） | 卡面唯一键 `{id}:{stage}`（如 `char_113_cqbw:1`），784 个互不重复，原样继承自 `cards.json`。`render.js` 写入 `data-key`，`render-cards.mjs` 把它写进 manifest 的 `key` 列。 |
| <a id="u-09dd7dad5c"></a>`$[].id` | string | 784 | 例：`char_002_amiya` `char_113_cqbw` `char_400_weedy`（不同值 >40） | 干员 ID（`char_<数字>_<代号>`），407 个不同值。`resolve-art.mjs` 用它拼 `full/{id}_{stage}.webp`、`portrait/{id}_1.webp` 等候选素材 URL，`resolve-print.mjs` 再用它拼 `print/` URL；`render-cards.mjs` 写入 manifest 的 `id` 列。 |
| <a id="u-ceafb32dfb"></a>`$[].name` | string | 784 | 例：`阿米娅` `W` `温蒂`（不同值 >40） | 干员中文名，407 个不同值，其中 13 行与 `title` 相同（如 `W`）。渲染和导出脚本都不读取它。 |
| <a id="u-74fb2eef3f"></a>`$[].title` | string | 784 | 例：`Amiya` `W` `Weedy`（不同值 >40） | 官方英文/外文名，407 个不同值。`render.js` 转大写作卡面主标题；`render-cards.mjs` 等脚本的 `fileName()` 用它生成 `NNNN_issue-NN_<slug>_eN.jpg` 的 slug，并在 manifest 里输出 `title` 与大写的 `display_title`。 |
| <a id="u-bf114fe085"></a>`$[].number` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 服务端卡元数据里的期号 1–56，784 行都等于 `issue`，属冗余字段，没有设计脚本读取。 |
| <a id="u-d083a76279"></a>`$[].stage` | number | 784 | `1`×407 `2`×377 | 精英阶段 `1`（407）或 `2`（377）。`resolve-art.mjs` 用它选 `full/{id}_{stage}.webp`，并且只在 `stage === 2` 时才尝试回退到 `{id}_1` 的 full 图；`render.js` 显示阶段标签，导出文件名以 `_e{stage}` 结尾。 |
| <a id="u-8379ba5d6d"></a>`$[].rarity` | string | 784 | `epic`×139 `legendary`×139 `common`×268 `rare`×238 | 品质档：`common` 268、`rare` 238、`epic` 139、`legendary` 139（由服务端按 `core`、`stage` 推出）。`render.js` 映射为中文标签和 `rarity-<值>` class，`render-cards.mjs` 在 manifest 里写 `rarity` 与 `rarity_label`。 |
| <a id="u-e907da1ab1"></a>`$[].core` | boolean | 784 | `true`×278 `false`×506 | 是否核心干员（`true` 278 / `false` 506）；`true` 的卡品质为 `epic`/`legendary`，`false` 的为 `common`/`rare`。素材解析和渲染脚本都不读取它。 |
| <a id="u-8163be3f98"></a>`$[].stars` | number | 784 | `5`×366 `6`×268 `4`×120 `3`×17 `2`×5 `1`×8 | 干员星级 1–6。可用来解释素材分布：`stage` 1 中 134 张六星全是 `portrait`，1~3 星的 30 张全是 `full`，四、五星则两种都有。脚本本身不读取该字段。 |
| <a id="u-cfab615ffa"></a>`$[].profession` | string | 784 | `caster`×112 `sniper`×105 `special`×91 `support`×91 `warrior`×150 `medic`×71 `pioneer`×75 `tank`×89 | 职业代号，8 种（`caster` 112、`sniper` 105、`special` 91、`support` 91、`warrior` 150、`medic` 71、`pioneer` 75、`tank` 89），原样继承自 `cards.json`，设计脚本未使用。 |
| <a id="u-6464669f29"></a>`$[].team` | string | 784 | 例：`rhodes` `babel` `siracusa`（不同值 34） | 阵营代号，34 种取值（`rhodes` 126 最多），原样继承自 `cards.json`，设计脚本未使用。 |
| <a id="u-fbb39a3493"></a>`$[].tint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | 所属期主题色（小写 hex，13 种），与 `issueTint` 逐行相同。素材解析与卡面渲染都不使用。 |
| <a id="u-8ef48ef298"></a>`$[].issue` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 期号 1–56，每期 14 张。`render-cards.mjs`、`render-cards-fast.mjs`、`render-cards-skip.mjs` 按它去重排序（可用环境变量 `START_ISSUE` 跳过前面的期）并逐期打开 `render.html?issue=N`，`render.js` 用同一字段过滤并显示 `PASS ARCHIVE / NN`。 |
| <a id="u-6c53011672"></a>`$[].issueTint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | `build-cards.mjs` 追加的期主题色，784 行都等于 `tint`，没有脚本读取。 |
| <a id="u-dd24978ce7"></a>`$[].serial` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–784 | 预览流水号，由 `resolve-art.mjs` 以 `index + 1` 赋值，范围 1–784 且与数组位置一一对应。卡面显示为 `NO.` 加 4 位补零数字，也是导出文件名与 manifest `serial` 列的来源；它不是 `data/catalog.json` 里干员的 `serial`（如 `R001`），也不是真实抽卡序列号。 |
| <a id="u-9b783f1b18"></a>`$[].art` | string | 784 | 例：`https://ark.rainfall.asia/_v024/minigames/pass/full/char_00…` `https://ark.rainfall.asia/_v024/minigames/pass/full/char_00…` `https://ark.rainfall.asia/assets/char/portrait/char_113_cqb…`（不同值 >40） | `resolve-art.mjs` 用 HEAD 请求（15 秒超时，仅状态 200 算命中）解析出的主图 URL：先试同阶段 `full/{id}_{stage}.webp`，精二再试 `full/{id}_1.webp`，然后试 `assets/char/portrait/{id}_1.webp`，都失败则不再探测、直接写 `${ARK_PASS_PUBLIC_BASE}/media/cards/{id}.jpg`（`artKind` 记为 `print`）。实际结果是 535 张同阶段 full（精一 158、精二 377）加 249 张精一 portrait，784 个值互不重复；精二回退 `{id}_1` 与最终 `media/cards` 兜底这两种都没有出现。`render.js` 把它作为 `.front-hero img` 的 `src`。 |
| <a id="u-8fce94bac4"></a>`$[].artKind` | string | 784 | `full`×535 `portrait`×249 | `art` 的类别：`full` 535 或 `portrait` 249（都是 `stage` 1；README 说明 portrait 是 180×360 的半身图，v6.1 已弃用）。`render.js` 把 `portrait` 映射为 `art-portrait` class、`print`/`print-e2-fallback` 映射为 `art-print`、其余（本文件即 `full`）映射为 `art-full`；`resolve-art.mjs` 的最终兜底会写 `print`（渲染时落到 `art-print`），但本数据中没有出现。 |

### `design/card3d-all/cards.json` <a id="f-51a3e31ac8"></a>

> 卡面导出管线的第一步产物：`build-cards.mjs` 请求服务端 `GET /api/catalog`（基址取 `ARK_PASS_API_BASE`，默认 `http://127.0.0.1:3010`），按 `catalog.issues[].cards` 的顺序去重展开，并给每张卡追加 `issue`/`issueTint` 后以 2 空格缩进写出。内容是 784 个卡面对象的数组（56 期 × 14 张，407 名干员），每项 14 个字段，不含任何素材 URL。唯一的读者是 `resolve-art.mjs`；它是生成当时的快照，不含后来由 `card-assets.json` 合并进 catalog 的 `face`/`art`/`previewSerial` 等字段。

- 类型 json · 12,546 行 · 257,341 字节 · blob `66a7149175` · 解析：JSON.parse + 结构推断 · 索引单元 17
- 被引用：[`design/card3d-all/README.md`](#f-f173d66589)、[`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e)、[`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-e8c6c8831a"></a>L1–12546 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-0f0d0fc808"></a>`$` | array | 1 | 长度 784 | 顶层数组，784 项。`build-cards.mjs` 依次遍历 `catalog.issues` 及其 `cards` 键列表，用 `seen` 集合去重后 push，所以按期号升序、每期 14 张排列。只被 `resolve-art.mjs` 读取。 |
| <a id="u-6a947fa642"></a>`$[]` | object | 784 | 14 个键 | 一张卡面记录，14 个字段：前 12 个是 `GET /api/catalog` 返回的 `cards[]` 元数据（由 `app/catalog.js` 按干员 × 阶段构造），后 2 个 `issue`/`issueTint` 由 `build-cards.mjs` 追加。不含素材 URL 和 `serial`。 |
| <a id="u-4cb4d9d5b1"></a>`$[].key` | string | 784 | 例：`char_002_amiya:1` `char_002_amiya:2` `char_113_cqbw:1`（不同值 >40） | 卡面唯一键，服务端按 `${operator.id}:${stage}` 生成（如 `char_002_amiya:1`），784 个互不重复。`build-cards.mjs` 用它在 `catalog.cards` 里查元数据并去重。 |
| <a id="u-12c40bcbd2"></a>`$[].id` | string | 784 | 例：`char_002_amiya` `char_113_cqbw` `char_400_weedy`（不同值 >40） | 干员 ID（`char_<数字>_<代号>`），407 个不同值，没有干员跨期重复出现；30 名 1~3 星干员只有 1 条记录，其余各 2 条。下游 `resolve-art.mjs` 用它拼素材 URL。 |
| <a id="u-341950f074"></a>`$[].name` | string | 784 | 例：`阿米娅` `W` `温蒂`（不同值 >40） | 干员中文名（服务端取 `operator.name`，缺省回退为 id），407 个不同值。仅作为数据保留，卡面管线不显示。 |
| <a id="u-b4316c5e80"></a>`$[].title` | string | 784 | 例：`Amiya` `W` `Weedy`（不同值 >40） | 官方英文/外文名（服务端取 `operator.title`，缺省为空串），本数据 407 个不同值、无空值，含少量西里尔文和带变音符的名字。是下游卡面主标题和导出文件名 slug 的来源。 |
| <a id="u-7064f5b9da"></a>`$[].number` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | 服务端卡元数据里的期号（`Number(issue.number)`），1–56。784 行都与 `build-cards.mjs` 追加的 `issue` 相等。 |
| <a id="u-6140be899a"></a>`$[].stage` | number | 784 | `1`×407 `2`×377 | 精英阶段：服务端按干员的 `editions`（限制在 1~2）展开为 `stage` 1、2 两张卡，所以 `1` 有 407 张、`2` 有 377 张。它同时把品质上调一档（见 `rarity`）。 |
| <a id="u-01aef237da"></a>`$[].rarity` | string | 784 | `epic`×139 `legendary`×139 `common`×268 `rare`×238 | 品质档，服务端按 `TIERS[(operator.core ? 2 : 0) + stage - 1]` 计算，`TIERS` 为 `common`/`rare`/`epic`/`legendary`：非核心 E1 = `common`（268）、E2 = `rare`（238），核心 E1 = `epic`（139）、E2 = `legendary`（139）。 |
| <a id="u-8ab9b84463"></a>`$[].core` | boolean | 784 | `true`×278 `false`×506 | 是否核心干员（`Boolean(operator.core)`）：`true` 278 张（139 名干员，其中 134 名六星、5 名五星），`false` 506 张；每期核心卡为 2/4/6/8 张。决定该卡落在高两档还是低两档品质。 |
| <a id="u-3c99743ae3"></a>`$[].stars` | number | 784 | `5`×366 `6`×268 `4`×120 `3`×17 `2`×5 `1`×8 | 干员星级（`Number(operator.stars) \|\| 0`），本数据取值 1–6：6 星 268、5 星 366、4 星 120、3 星 17、2 星 5、1 星 8 张。1~3 星干员只有 `stage` 1。 |
| <a id="u-5caed36c8f"></a>`$[].profession` | string | 784 | `caster`×112 `sniper`×105 `special`×91 `support`×91 `warrior`×150 `medic`×71 `pioneer`×75 `tank`×89 | 职业代号（`operator.profession`），8 种：`warrior` 150、`caster` 112、`sniper` 105、`special` 91、`support` 91、`tank` 89、`pioneer` 75、`medic` 71。 |
| <a id="u-52c8b2d981"></a>`$[].team` | string | 784 | 例：`rhodes` `babel` `siracusa`（不同值 34） | 阵营代号（`operator.team`），34 种取值，如 `rhodes`（126）、`victoria`（62）、`columbia`（52）、`sargon`（44）、`ursus`（38）、`siracusa`（36）。 |
| <a id="u-a888668a9a"></a>`$[].tint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | 所属期主题色，服务端把 `issue.tint`（缺省 `#888888`）写到每张卡上；全表 13 种小写 hex，如 `#7fffff`、`#feff7f`、`#ff7ffe` 各覆盖 8 期。与 `issueTint` 逐行相同。 |
| <a id="u-35682ee082"></a>`$[].issue` | number | 784 | 例：`1` `2` `3`（不同值 >40）；范围 1–56 | `build-cards.mjs` 从 `catalog.issues[].number` 追加的期号，1–56，每期恰好 14 张；记录按它升序排列。下游渲染页的 `?issue=N` 过滤、导出文件名的 `issue-NN` 都读这个字段而不是 `number`。 |
| <a id="u-29a6726a62"></a>`$[].issueTint` | string | 784 | 例：`#ff7f7e` `#7fffff` `#feff7f`（不同值 13） | `build-cards.mjs` 从 `catalog.issues[].tint` 追加的期主题色，784 行都等于卡自带的 `tint`。下游没有任何脚本读取它。 |

### `design/card3d-all/manifest.csv` <a id="f-8804eb764f"></a>

> `manifest.json` 的 CSV 版本，由 `render-cards.mjs` 同时写出：带 UTF-8 BOM，1 行表头加 784 行数据，12 列（`serial,issue,key,id,title,display_title,stage,rarity,rarity_label,filename,art,art_kind`）。表头行是不带引号的裸列名，784 行数据的每个单元格都用双引号包裹（所以 `stage` 在这里是文本），逐行逐字段与 JSON 版取值相同。没有代码读取它，用途是随预览 ZIP 给人用表格软件查阅卡面编号、文件名和素材来源。

- 类型 csv · 785 行 · 169,413 字节 · blob `d8fc148763` · 解析：CSV(RFC4180) · 带 BOM · 索引单元 13
- 被引用：[`design/card3d-all/PREVIEW-README.txt`](#f-f311b32ff3)、[`design/card3d-all/README.md`](#f-f173d66589)、[`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-2c853cff1f"></a>L1–785 | 文件 | `(整个文件)` 784 行数据 × 12 列 |  |
| <a id="u-44ad2acfb3"></a> | 列 | `serial` 例：`0001` `0002` `0003`（不同值 784） | 第 1 列：4 位补零的预览流水号 `0001`–`0784`，784 行各不相同并按行递增，对应卡面底部 `NO.` 与导出文件名前缀。由 `render-cards.mjs` 的 `pad(card.serial, 4)` 生成；整个文件带 UTF-8 BOM，表头行是不带引号的裸列名，只有 784 行数据的单元格用双引号包裹。 |
| <a id="u-42243c2451"></a> | 列 | `issue` 例：`01` `02` `03`（不同值 56） | 2 位补零的期数 `01`–`56`，共 56 个取值、每期 14 行。对应卡面顶栏 `PASS ARCHIVE / NN` 和文件名中的 `issue-NN`。 |
| <a id="u-84e1ed01be"></a> | 列 | `key` 例：`char_002_amiya:1` `char_002_amiya:2` `char_113_cqbw:1`（不同值 784） | 卡片主键 `{id}:{stage}`（如 `char_002_amiya:1`），784 行唯一。可用来与线上 `/api/catalog` 的卡片、`data/card-assets.json` 的键一一对上。 |
| <a id="u-77600c25d0"></a> | 列 | `id` 例：`char_002_amiya` `char_113_cqbw` `char_400_weedy`（不同值 407） | 干员 ID（如 `char_113_cqbw`），407 个不同值；有精一、精二两张卡的干员占两行，一至三星干员只占一行。 |
| <a id="u-8b65d8c67e"></a> | 列 | `title` 例：`Amiya` `W` `Weedy`（不同值 407） | 干员官方英文名原文，保留大小写、撇号和变音符（`Amiya`、`Ch'en`、`Młynar`、`Роса`），407 个不同值。它是 `display_title` 和文件名 slug 的来源。 |
| <a id="u-c3df9666ae"></a> | 列 | `display_title` 例：`AMIYA` `W` `WEEDY`（不同值 407） | 卡面上实际印出的主标题，即 `title` 的 `toUpperCase()` 结果（`AMIYA`、`MŁYNAR`、`РОСА`），407 个不同值。供核对卡面文字时直接比对。 |
| <a id="u-b09a8d700a"></a> | 列 | `stage` 取值：`1`×407 `2`×377 | 精英阶段，`1`（精一，407 行）或 `2`（精二，377 行），与文件名后缀 `_e1`/`_e2` 一致。CSV 中是带引号的文本，JSON 版里是数字。 |
| <a id="u-9b47675cae"></a> | 列 | `rarity` 取值：`epic`×139 `legendary`×139 `common`×268 `rare`×238 | 品质英文档位：`common` 268、`rare` 238、`epic` 139、`legendary` 139，取值与线上 `TIERS` 相同。与 `stage` 联动：同一干员的精二卡比精一卡高一档。 |
| <a id="u-12a25b350f"></a> | 列 | `rarity_label` 取值：`史诗`×139 `传说`×139 `普通`×268 `稀有`×238 | `rarity` 的游戏内中文标签，由 `render-cards.mjs` 里的映射表得到：`common` 对应 `普通`、`rare` 对应 `稀有`、`epic` 对应 `史诗`、`legendary` 对应 `传说`。行数分布与 `rarity` 完全相同（268/238/139/139）。 |
| <a id="u-d558fea421"></a> | 列 | `filename` 例：`0001_issue-01_amiya_e1.jpg` `0002_issue-01_amiya_e2.jpg` `0003_issue-01_w_e1.jpg`（不同值 784） | 导出卡面图片的文件名 `{4 位 serial}_issue-{2 位期数}_{slug}_e{stage}.jpg`，784 行唯一；slug 由 `title` 去变音符和撇号、非字母数字转下划线再小写得到，因此 14 名西里尔名干员（28 行）的 slug 为空，形如 `0029_issue-03__e1.jpg`。这些名字就是预览 ZIP `cards/` 下的条目名，也与线上 `public/_v024/minigames/pass/media/card-faces/` 的 784 个文件、`data/card-assets.json` 的 `face` 路径一致。 |
| <a id="u-4f3ccbffc2"></a> | 列 | `art` 例：`https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_1.webp` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_2.webp` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_113_cqbw_2.webp`（不同值 536） | 该卡面所用主图的源站 URL，共 536 个不同值：535 个 `https://ark.rainfall.asia/_v024/minigames/pass/print/{id}_{n}.webp` 加 1 个 `…/pass/full/char_4037_demetr_2.webp`。249 张精一卡填的是同干员的 `_2` 印刷图地址，其中 248 张与对应精二卡的地址完全相同，例外是 `0731` Bellone 精一：它指向 `print/char_4037_demetr_2.webp`，而它的精二 `0732` 用的是 full 图。逐行与 `cards-resolved-print.js` 的 `art` 相同。 |
| <a id="u-1857c16248"></a> | 列 | `art_kind` 取值：`print`×534 `print-e2-fallback`×249 `full`×1 | 主图来源类型：`print` 534（同阶段 1:2 印刷图）、`print-e2-fallback` 249（精一卡借用精二印刷图，这些卡面与对应精二共用同一张全身立绘）、`full` 1（第 `0732` 号 Bellone E2）。取自卡片数据的 `artKind`，是筛出「精一精二同图」卡面的依据。 |

### `design/card3d-all/manifest.json` <a id="f-561339371f"></a>

> 784 张导出卡面的映射清单（2 空格缩进的 JSON 数组，每条 12 个字段：编号、期数、卡片 key、英文名、阶段、品质、图片文件名、素材 URL 与类型）。写出它的是 `render-cards.mjs` 的收尾步骤，但现有内容的 `art`/`art_kind` 与 print 版数据逐条一致，说明生成时喂的是 `cards-resolved-print` 数据；`crop-print-sheets.py` 读取它来给整期截图裁出的单卡命名。其中 `filename` 与线上 `public/_v024/minigames/pass/media/card-faces/` 的 784 个文件及 `data/card-assets.json` 的 `face` 一一对应，文件也随预览 ZIP 分发。

- 类型 json · 10,978 行 · 318,284 字节 · blob `8b4287066f` · 解析：JSON.parse + 结构推断 · 索引单元 15
- 被引用：[`design/card3d-all/PREVIEW-README.txt`](#f-f311b32ff3)、[`design/card3d-all/README.md`](#f-f173d66589)、[`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2)、[`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-7400ec2c64"></a>L1–10978 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-889b98575a"></a>`$` | array | 1 | 长度 784 | 顶层数组，784 条，按 `serial` 升序排列（56 期 × 14 张的导出顺序），以 2 空格缩进写出，逐条逐字段与 `manifest.csv` 相同。`render-cards.mjs` 在全部截图完成后一次性写入；`crop-print-sheets.py` 读取它并按 `issue` 分组，把 `sheets/issue-NN.png` 裁成单张卡面。 |
| <a id="u-8de3849cca"></a>`$[]` | object | 784 | 12 个键 | 一张导出卡面的映射记录，12 个字段，键顺序与 CSV 表头一致：`serial`、`issue`、`key`、`id`、`title`、`display_title`、`stage`、`rarity`、`rarity_label`、`filename`、`art`、`art_kind`。相当于把卡片数据裁成「编号 → 图片文件名 → 素材来源」的对照，不含中文名、星级、职业、阵营等字段。 |
| <a id="u-4d14163c0e"></a>`$[].serial` | string | 784 | 例：`0001` `0002` `0003`（不同值 >40） | 字符串形式的 4 位补零流水号 `0001`–`0784`（不是数字），等于卡片数据 `serial` 补零后的值，784 条唯一。线上 `data/card-assets.json` 的 `previewSerial` 与它逐条相同。 |
| <a id="u-a613a2d24f"></a>`$[].issue` | string | 784 | 例：`01` `02` `03`（不同值 >40） | 字符串形式的 2 位补零期数 `01`–`56`，每期 14 条。`crop-print-sheets.py` 用 `int()` 转成数字后分组，并据此找到 `sheets/issue-NN.png` 和对应的矩形坐标文件 `issue-NN.json`。 |
| <a id="u-4d2b3a0b6d"></a>`$[].key` | string | 784 | 例：`char_002_amiya:1` `char_002_amiya:2` `char_113_cqbw:1`（不同值 >40） | 卡片主键 `{id}:{stage}`（如 `char_113_cqbw:1`），784 条唯一，与线上 catalog 和 `data/card-assets.json` 使用的 key 相同，是把预览卡面对回线上卡片的连接键。 |
| <a id="u-614b715039"></a>`$[].id` | string | 784 | 例：`char_002_amiya` `char_113_cqbw` `char_400_weedy`（不同值 >40） | 干员 ID（如 `char_400_weedy`），407 个不同值；同一干员的两个阶段各占一条。 |
| <a id="u-aa917ad5e8"></a>`$[].title` | string | 784 | 例：`Amiya` `W` `Weedy`（不同值 >40） | 干员官方英文名原文（`Amiya`、`W`、`Weedy`，也有 `Młynar`、`Роса` 这类非 ASCII 名字），407 个不同值，取自卡片数据的 `title`。 |
| <a id="u-00ca6875fd"></a>`$[].display_title` | string | 784 | 例：`AMIYA` `W` `WEEDY`（不同值 >40） | 卡面实际印出的主标题，由 `render-cards.mjs` 用 `String(card.title).toUpperCase()` 生成（`AMIYA`、`WEEDY`），407 个不同值，与 `render.js` 渲染到 `[data-name]` 的文字一致。 |
| <a id="u-d6e8a1e457"></a>`$[].stage` | number | 784 | `1`×407 `2`×377 | 精英阶段，数字 `1`（407 条）或 `2`（377 条），与 `filename` 的 `_e1`/`_e2` 后缀对应。注意这里是数字类型，而 `serial`、`issue` 是补零字符串。 |
| <a id="u-378efcbff6"></a>`$[].rarity` | string | 784 | `epic`×139 `legendary`×139 `common`×268 `rare`×238 | 品质英文档位：`common` 268、`rare` 238、`epic` 139、`legendary` 139，原样取自卡片数据的 `rarity`。 |
| <a id="u-23e68ec3c6"></a>`$[].rarity_label` | string | 784 | `史诗`×139 `传说`×139 `普通`×268 `稀有`×238 | 品质的中文标签，取值 `普通` 268、`稀有` 238、`史诗` 139、`传说` 139，由 `render-cards.mjs` 内联的映射表从 `rarity` 换算，与 `render.js`、`gallery.js` 里的 `RARITY_LABEL` 用词一致。 |
| <a id="u-420ccef449"></a>`$[].filename` | string | 784 | 例：`0001_issue-01_amiya_e1.jpg` `0002_issue-01_amiya_e2.jpg` `0003_issue-01_w_e1.jpg`（不同值 >40） | 卡面图片文件名 `{4 位 serial}_issue-{2 位期数}_{slug}_e{stage}.jpg`，784 条唯一；纯西里尔名干员的 slug 为空（如 `0029_issue-03__e1.jpg`），靠 `serial` 前缀保证不重名。`crop-print-sheets.py` 把裁出的卡面按这个名字存进 `cards-print/`（尺寸不是 700×1400 时会打印告警）；这些名字也与预览 ZIP 的 `cards/` 条目和线上 `media/card-faces/` 的 784 个文件一致。 |
| <a id="u-7ff9a730ce"></a>`$[].art` | string | 784 | 例：`https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_0…` `https://ark.rainfall.asia/_v024/minigames/pass/print/char_1…`（不同值 >40） | 该卡面主图的源站 URL，536 个不同值：除第 `0732` 号 Bellone E2 用 `…/pass/full/char_4037_demetr_2.webp` 外，其余都是 `https://ark.rainfall.asia/_v024/minigames/pass/print/{id}_{n}.webp`。逐条与 `cards-resolved-print.js` 的 `art` 相同，而不是 `render-cards.mjs` 默认读取的 `cards-resolved.json` 里的 full/portrait 地址。 |
| <a id="u-80f30e4a62"></a>`$[].art_kind` | string | 784 | `print`×534 `print-e2-fallback`×249 `full`×1 | 主图来源类型，取自卡片数据的 `artKind`：`print` 534、`print-e2-fallback` 249（全部是 `stage` 为 1 的卡）、`full` 1。线上 `data/card-assets.json` 的 `artKind` 与它逐条相同；其中 Bellone 精一卡标为 `print-e2-fallback` 并指向 `print/char_4037_demetr_2.webp`，与精二卡「缺 print 用 full 兜底」的说法并存，属于数据里的一处不一致。 |

### `design/card3d-all/requirements.txt` <a id="f-47abd9913c"></a>

> 做卡脚本的 Python 依赖清单，用 `pip install -r` 安装；网站运行时用不到。

- 类型 text · 4 行 · 48 字节 · blob `115a161ea8` · 解析：整文件 · 索引单元 1
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c)、[`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-e9c1c8a91e"></a>L1–4 | 文件 | `(整个文件)` | 做卡脚本的 Python 依赖：`numpy`、`pillow`、`opencv-python-headless`、`onnxruntime`，不锁版本。 |

### `design/card3d/README.md` <a id="f-dad68a20dc"></a>

> 3D 检视视觉提案的说明文档，开头声明状态为「仅设计稿 / mockup，未修改线上前端、未部署」。内容包括 v6 修订要点（主名改官方英文 `AMIYA`、卡面删除 `.front-wear`、纯黑 `#03070c` 只占底部约 5%、桌面/手机各级字号）、提案交互流程（拖动旋转、F/双击翻转、对光检视、分享）、与参考源码 `game-444252c0b2a01c32.css` / `game-8967b05e4cf125de.js` 的对应点、各版本预览截图 `card3d-v{2..6}-*.png` 的清单，以及与现有界面的边界（未改 `server/ui`、接口、数据库）。

- 类型 markdown · 54 行 · 3,897 字节 · blob `749c79e31c` · 解析：Markdown 标题 · 索引单元 6
- 引用：[`design/card3d/index.html`](06-design-code.md#f-2820f42f84)、[`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb)

- <a id="u-090e916701"></a>L1–54 `# 通行证 3D 检视 · 视觉提案（未实装）`
  - <a id="u-1edd34a418"></a>L5–17 `## 第六版（v6）修订：最小黑色范围 + 缩小卡面字体 + 英文干员名`
  - <a id="u-68dcba27b4"></a>L18–25 `## 提案流程`
  - <a id="u-83149c9184"></a>L26–33 `## 参考源代码的对应点`
  - <a id="u-3b27c95c93"></a>L34–47 `## 预览文件`
  - <a id="u-ca12175329"></a>L48–54 `## 与现有界面的边界`

### `design/cards/README.md` <a id="f-5a4ae27607"></a>

> （小结待补）

- 类型 markdown · 45 行 · 2,548 字节 · blob `6ceab96dbb` · 解析：Markdown 标题 · 索引单元 5
- 被引用：[`public/_v024/minigames/pass/expedition/js/card-focus.js`](03-frontend-js.md#f-8a59327135)
- 引用：[`design/cards/arts.json`](#f-b9de90548b)、[`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1)、[`design/cards/check.mjs`](06-design-code.md#f-fb8923e108)、[`design/cards/effects.py`](06-design-code.md#f-d7d8ab7da6)、[`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b)、[`design/cards/poses.json`](#f-0262de9d78)、[`design/units/still.mjs`](06-design-code.md#f-778af1707a)

- <a id="u-4ee3d3bab8"></a>L1–45 `# 远征牌面图`
  - <a id="u-bd1d615f66"></a>L7–21 `## 怎么做一张`
  - <a id="u-e46bd61682"></a>L22–34 `## 重做`
  - <a id="u-e6c74910d3"></a>L35–40 `## 约束`
  - <a id="u-69262d6289"></a>L41–45 `## 窄条焦点`

### `design/cards/arts.json` <a id="f-b9de90548b"></a>

> （小结待补）

- 类型 json · 47 行 · 2,532 字节 · blob `d3a39a6158` · 解析：JSON.parse + 结构推断 · 索引单元 3
- 被引用：[`design/cards/README.md`](#f-5a4ae27607)、[`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-cdb921b851"></a>L1–47 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-a78c50ce67"></a>`$` | object | 1 | 映射表，键例：`chen_1` `chen_2` `chen_nian` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-26176ca673"></a>`$.*` | string | 45 | 例：`char_010_chen/char_010_chen_1.png` `char_010_chen/char_010_chen_2.png` `char_010_chen/char_010_chen_nian#2.png`（不同值 >40） | （待补） |

### `design/cards/poses.json` <a id="f-0262de9d78"></a>

> （小结待补）

- 类型 json · 135 行 · 11,000 字节 · blob `08a8c5c670` · 解析：JSON.parse + 结构推断 · 索引单元 9
- 被引用：[`design/cards/README.md`](#f-5a4ae27607)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-af99c916ff"></a>L1–135 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-aa6ef421eb"></a>`$` | array | 1 | 长度 133 | ⚠️（代码已改，这段说明待核对）旧引擎（v1）生成的七份农庄存档样本，供升级测试使用。 |
| <a id="u-a6b6335f48"></a>`$[]` | object | 133 | 4–6 个键 | ⚠️（代码已改，这段说明待核对）一期的记录 `{number, tint, operators}`，对应前端一个「第 N 期」精选卡池以及图鉴里的一个分组。`app/catalog.js` 把它转成 `{ number, tint, cards }` 放进 `getCatalogPayload()` 的 `issues[]`，并以期号为键登记该期全部卡片 key，供 `getPoolKeys(series)` 和 `quoteKeysForSeries(series)` 查询。 |
| <a id="u-7159eb2129"></a>`$[].out` | string | 133 | 例：`mlyss_idle` `mlyss_attack` `mlyss_skill1`（不同值 >40） | （待补） |
| <a id="u-b3da7dbe05"></a>`$[].id` | string | 133 | 例：`char_249_mlyss` `char_4027_heyak` `char_1046_sbell2`（不同值 28） | ⚠️（代码已改，这段说明待核对）干员 ID，形如 `char_<数字>_<代号>`，共 407 个不同值；每个 id 对应 2 条记录，只有 30 名 1~3 星干员仅有 `stage` 1 的 1 条。`art`、`printArt` 的文件名都由它加阶段号拼成。 |
| <a id="u-4ce8ba32b9"></a>`$[].clip` | string | 133 | `idle`×22 `attack`×21 `skill1`×21 `skill2`×33 `skill3`×24 `idle2`×1 `attack2`×1 `idle3`×1 `attack3`×1 `die2`×1 `die`×7 | （待补） |
| <a id="u-a617d4f0c6"></a>`$[].at` | number | 83 | `0`×23 `0.3`×26 `0.7`×26 `0.5`×1 `0.6`×7 | （待补） |
| <a id="u-097050b572"></a>`$[].scale` | number | 133 | `3.4`×133 | （待补） |
| <a id="u-eb397b5ded"></a>`$[].flip` | boolean | 14 | `true`×14 | （待补） |

### `design/cards/recipes/any.json` <a id="f-addf0c71c9"></a>

> （小结待补）

- 类型 json · 23 行 · 4,625 字节 · blob `cd9a2ad67f` · 解析：JSON.parse + 结构推断 · 索引单元 31

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-f604f0e9f2"></a>L1–23 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-bd61d2933b"></a>`$` | object | 1 | 映射表，键例：`any_regroup` `any_bandage` `any_flash` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-99fe3634db"></a>`$.*` | object | 21 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-ce15c5a000"></a>`$.*.kind` | string | 21 | `skill`×15 `attack`×4 `power`×2 | （待补） |
| <a id="u-c5ed55d71a"></a>`$.*.layers` | array | 21 | 长度 2–5（共 56 项） | （待补） |
| <a id="u-d91f1c46f5"></a>`$.*.layers[]` | array | 56 | 长度 2–5（共 213 项） | （待补） |
| <a id="u-bde0805c68"></a>`$.*.layers[][]` | string×56 number×102 object×55 | 213 | 例：`images/27_i22` `50` `48`（不同值 >40）；范围 8–120；1–8 个键 | （待补） |
| <a id="u-fdf6994d71"></a>`$.*.layers[][].gain` | number | 3 | `1.5`×1 `1.6`×1 `0.9`×1 | （待补） |
| <a id="u-eee0ba2006"></a>`$.*.layers[][].y` | number | 17 | `32`×9 `30`×2 `62`×1 `40`×1 `46`×1 `34`×1 `26`×1 `70`×1 | （待补） |
| <a id="u-095e4e6e07"></a>`$.*.layers[][].sizes` | array | 4 | 长度 2–4（共 10 项） | （待补） |
| <a id="u-3e0ec59e01"></a>`$.*.layers[][].sizes[]` | number | 10 | `18`×1 `30`×2 `12`×1 `26`×1 `42`×1 `16`×1 `28`×1 `40`×1 `54`×1 | （待补） |
| <a id="u-2ec18fa6c0"></a>`$.*.layers[][].color` | string | 20 | `cyan`×2 `white`×6 `red`×5 `orange`×2 `gold`×4 `teal`×1 | （待补） |
| <a id="u-7dc483db3f"></a>`$.*.layers[][].thick` | number | 12 | `5`×3 `9`×1 `2`×2 `4`×4 `6`×1 `1.6`×1 | （待补） |
| <a id="u-430c9ee1ce"></a>`$.*.layers[][].halo` | number | 24 | `1.1`×4 `1`×6 `0.8`×5 `0.9`×4 `0.7`×1 `0.6`×3 `1.3`×1 | （待补） |
| <a id="u-0f9850b85f"></a>`$.*.layers[][].blur` | number | 3 | `2.5`×2 `3`×1 | （待补） |
| <a id="u-b03b32d338"></a>`$.*.layers[][].tone` | string | 5 | `black`×3 `blue`×1 `mono`×1 | （待补） |
| <a id="u-f8cf5e5d4a"></a>`$.*.layers[][].dye` | number | 3 | `0.8`×2 `0.7`×1 | （待补） |
| <a id="u-2d31ebd87a"></a>`$.*.layers[][].count` | number | 10 | `60`×1 `40`×2 `70`×1 `20`×1 `24`×1 `30`×1 `6`×1 `12`×1 `120`×1 | （待补） |
| <a id="u-97ac60b79e"></a>`$.*.layers[][].inner` | number | 3 | `8`×1 `26`×1 `2`×1 | （待补） |
| <a id="u-ae7ffe139a"></a>`$.*.layers[][].size` | number | 6 | `40`×1 `44`×1 `46`×1 `26`×2 `80`×1 | （待补） |
| <a id="u-f34c7a560d"></a>`$.*.layers[][].power` | number | 5 | `0.95`×1 `0.55`×1 `0.4`×2 `0.9`×1 | （待补） |
| <a id="u-63a29f9af4"></a>`$.*.layers[][].angle` | number | 9 | `-20`×1 `0`×2 `90`×2 `-16`×1 `-30`×1 `70`×1 `-90`×1 | （待补） |
| <a id="u-880a0f398f"></a>`$.*.layers[][].arms` | number | 2 | `2`×1 `10`×1 | （待补） |
| <a id="u-ba0ff50c5d"></a>`$.*.layers[][].turns` | number | 1 | `0.6`×1 | （待补） |
| <a id="u-f82c52fd7c"></a>`$.*.layers[][].flat` | number | 1 | `0.9`×1 | （待补） |
| <a id="u-8bd1be8cac"></a>`$.*.layers[][].long` | number | 4 | `80`×2 `60`×1 `56`×1 | （待补） |
| <a id="u-d6adaa32dd"></a>`$.*.layers[][].bend` | number | 2 | `0`×2 | （待补） |
| <a id="u-38ac5de4db"></a>`$.*.layers[][].alpha` | number | 2 | `0.72`×1 `0.7`×1 | （待补） |
| <a id="u-315f06d27b"></a>`$.*.layers[][].x` | number | 5 | `46`×1 `74`×1 `20`×1 `51`×1 `50`×1 | （待补） |
| <a id="u-d7d3271e13"></a>`$.*.layers[][].flip` | number | 1 | `1`×1 | （待补） |
| <a id="u-7f7d0fd5b2"></a>`$.*.layers[][].spread` | number | 1 | `120`×1 | （待补） |

### `design/cards/recipes/bluep.json` <a id="f-f55d65c841"></a>

> （小结待补）

- 类型 json · 23 行 · 5,091 字节 · blob `0776b3d747` · 解析：JSON.parse + 结构推断 · 索引单元 33

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-a865a31a32"></a>L1–23 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-c204ce4344"></a>`$` | object | 1 | 映射表，键例：`bluep_double` `bluep_touch` `bluep_coat` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-b9f305f542"></a>`$.*` | object | 21 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-e8adbf20da"></a>`$.*.kind` | string | 21 | `attack`×5 `skill`×12 `power`×4 | （待补） |
| <a id="u-9e64148795"></a>`$.*.layers` | array | 21 | 长度 2–4（共 57 项） | （待补） |
| <a id="u-43b18f1662"></a>`$.*.layers[]` | array | 57 | 长度 2–5（共 191 项） | （待补） |
| <a id="u-c43d824a5d"></a>`$.*.layers[][]` | string×57 number×81 object×53 | 191 | 例：`skills/bluep_1` `34` `68`（不同值 >40）；范围 -4–180；1–8 个键 | （待补） |
| <a id="u-043b3c0dff"></a>`$.*.layers[][].glyph` | number | 2 | `0.7`×1 `0.75`×1 | （待补） |
| <a id="u-d14c21a6c2"></a>`$.*.layers[][].halo` | number | 16 | `0.7`×2 `0.9`×2 `0.6`×2 `0.8`×2 `1`×3 `1.2`×2 `1.1`×2 `1.3`×1 | （待补） |
| <a id="u-7c5c410e76"></a>`$.*.layers[][].angle` | number | 15 | `-4`×3 `90`×3 `0`×1 `-90`×3 `-28`×1 `-82`×1 `-8`×1 `64`×1 `-70`×1 | （待补） |
| <a id="u-eebc0933a0"></a>`$.*.layers[][].x` | number | 15 | `84`×1 `86`×1 `18`×1 `50`×7 `36`×1 `54`×1 `31`×1 `52`×1 `82`×1 | （待补） |
| <a id="u-948e190b05"></a>`$.*.layers[][].y` | number | 22 | `36`×1 `41`×1 `34`×6 `50`×2 `28`×2 `38`×1 `62`×1 `30`×3 `20`×1 `32`×1 `40`×1 `24`×2 | （待补） |
| <a id="u-d766aadf95"></a>`$.*.layers[][].long` | number | 8 | `60`×4 `46`×1 `150`×1 `40`×1 `44`×1 | （待补） |
| <a id="u-e78da9996a"></a>`$.*.layers[][].bend` | number | 4 | `0`×4 | （待补） |
| <a id="u-ace67dc71f"></a>`$.*.layers[][].thick` | number | 18 | `4`×8 `8`×3 `3`×4 `9`×1 `5`×2 | （待补） |
| <a id="u-ecc89dcdbf"></a>`$.*.layers[][].color` | string | 29 | `cyan`×11 `blue`×13 `orange`×1 `white`×2 `green`×1 `gold`×1 | （待补） |
| <a id="u-4596c1013f"></a>`$.*.layers[][].size` | number | 8 | `26`×2 `60`×2 `80`×1 `20`×1 `40`×1 `100`×1 | （待补） |
| <a id="u-a6f0df072a"></a>`$.*.layers[][].power` | number | 3 | `0.7`×1 `0.6`×1 `0.9`×1 | （待补） |
| <a id="u-e703ff4e66"></a>`$.*.layers[][].tone` | string | 11 | `blue`×9 `black`×2 | （待补） |
| <a id="u-0ff1370d1a"></a>`$.*.layers[][].sizes` | array | 4 | 长度 3（共 12 项） | （待补） |
| <a id="u-75a5095b78"></a>`$.*.layers[][].sizes[]` | number | 12 | `12`×1 `24`×1 `40`×2 `16`×1 `30`×2 `46`×1 `13`×1 `20`×1 `28`×1 `50`×1 | （待补） |
| <a id="u-535c098c6d"></a>`$.*.layers[][].flat` | number | 3 | `0.36`×1 `0.3`×1 `0.7`×1 | （待补） |
| <a id="u-44a605809c"></a>`$.*.layers[][].count` | number | 14 | `1`×2 `20`×3 `70`×1 `9`×2 `50`×2 `24`×1 `80`×1 `5`×1 `100`×1 | （待补） |
| <a id="u-8052b84d1b"></a>`$.*.layers[][].turn` | number | 5 | `56`×1 `18`×1 `12`×1 `-12`×1 `-40`×1 | （待补） |
| <a id="u-c13786fdf3"></a>`$.*.layers[][].spread` | number | 1 | `76`×1 | （待补） |
| <a id="u-d769906880"></a>`$.*.layers[][].blur` | number | 1 | `3`×1 | （待补） |
| <a id="u-1a9568b2ca"></a>`$.*.layers[][].large` | number | 3 | `12`×1 `8`×2 | （待补） |
| <a id="u-ed2f40eb4d"></a>`$.*.layers[][].dye` | number | 9 | `0.75`×1 `0.6`×2 `0.5`×1 `0.8`×2 `0.7`×2 `0.45`×1 | （待补） |
| <a id="u-613057db7f"></a>`$.*.layers[][].arms` | number | 4 | `8`×1 `14`×1 `5`×1 `16`×1 | （待补） |
| <a id="u-3ad8678a2e"></a>`$.*.layers[][].inner` | number | 1 | `12`×1 | （待补） |
| <a id="u-2f33dd83ae"></a>`$.*.layers[][].gain` | number | 1 | `1.5`×1 | （待补） |
| <a id="u-7a7940ebc6"></a>`$.*.layers[][].bottom` | number | 1 | `60`×1 | （待补） |
| <a id="u-bc6dfc62b9"></a>`$.*.layers[][].flip` | number | 2 | `1`×2 | （待补） |

### `design/cards/recipes/chen.json` <a id="f-bc65b9a43d"></a>

> （小结待补）

- 类型 json · 23 行 · 3,777 字节 · blob `968f546739` · 解析：JSON.parse + 结构推断 · 索引单元 28

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-1a4093e9ca"></a>L1–23 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-09888e24e2"></a>`$` | object | 1 | 映射表，键例：`chen_sheath` `chen_stance` `chen_draw` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-0ad3132bee"></a>`$.*` | object | 21 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-745872b1b7"></a>`$.*.kind` | string | 21 | `attack`×11 `skill`×6 `power`×4 | （待补） |
| <a id="u-4290770898"></a>`$.*.layers` | array | 21 | 长度 1–6（共 46 项） | （待补） |
| <a id="u-0f85732f48"></a>`$.*.layers[]` | array | 46 | 长度 2–5（共 169 项） | （待补） |
| <a id="u-29e17a7035"></a>`$.*.layers[][]` | string×46 number×87 object×36 | 169 | 例：`skills/chen_1` `50` `72`（不同值 >40）；范围 -2–170；1–7 个键 | （待补） |
| <a id="u-3fe1396954"></a>`$.*.layers[][].glyph` | number | 3 | `0.75`×1 `0.8`×2 | （待补） |
| <a id="u-c6413ae851"></a>`$.*.layers[][].halo` | number | 10 | `0.7`×5 `0.9`×1 `0.8`×2 `1.2`×1 `0.5`×1 | （待补） |
| <a id="u-e2f10f11ed"></a>`$.*.layers[][].angle` | number | 13 | 例：`-20` `-2` `-40`（不同值 13）；范围 -74–62 | （待补） |
| <a id="u-baf30670be"></a>`$.*.layers[][].count` | number | 3 | `24`×2 `80`×1 | （待补） |
| <a id="u-1d623c5ff1"></a>`$.*.layers[][].color` | string | 17 | `orange`×2 `red`×9 `white`×2 `cyan`×1 `gold`×3 | （待补） |
| <a id="u-266a477a34"></a>`$.*.layers[][].near` | number | 1 | `30`×1 | （待补） |
| <a id="u-b1f200173a"></a>`$.*.layers[][].blur` | number | 2 | `4`×1 `2`×1 | （待补） |
| <a id="u-cae72ef7ee"></a>`$.*.layers[][].gain` | number | 3 | `1.4`×1 `1.3`×1 `1.7`×1 | （待补） |
| <a id="u-e76e4a0ffd"></a>`$.*.layers[][].y` | number | 14 | `40`×3 `28`×1 `54`×1 `46`×2 `34`×3 `30`×2 `32`×1 `44`×1 | （待补） |
| <a id="u-46e30a489d"></a>`$.*.layers[][].long` | number | 6 | `140`×3 `130`×2 `170`×1 | （待补） |
| <a id="u-3aeae9d5d1"></a>`$.*.layers[][].bend` | number | 10 | `0`×2 `16`×3 `12`×1 `44`×1 `4`×1 `10`×2 | （待补） |
| <a id="u-9b6b2864c5"></a>`$.*.layers[][].thick` | number | 13 | `7`×1 `6`×3 `5`×4 `20`×1 `4`×2 `3`×1 `12`×1 | （待补） |
| <a id="u-b64d87618b"></a>`$.*.layers[][].x` | number | 9 | `56`×1 `54`×1 `52`×1 `46`×2 `66`×1 `50`×3 | （待补） |
| <a id="u-b9e81de7a5"></a>`$.*.layers[][].size` | number | 2 | `18`×1 `26`×1 | （待补） |
| <a id="u-2d49b47927"></a>`$.*.layers[][].power` | number | 2 | `0.6`×1 `0.4`×1 | （待补） |
| <a id="u-3073770128"></a>`$.*.layers[][].sizes` | array | 2 | 长度 2–4（共 6 项） | （待补） |
| <a id="u-acf364dec1"></a>`$.*.layers[][].sizes[]` | number | 6 | `24`×1 `32`×1 `14`×1 `26`×1 `40`×1 `56`×1 | （待补） |
| <a id="u-e939ad77ad"></a>`$.*.layers[][].alpha` | number | 3 | `0.5`×1 `0.4`×1 `0.6`×1 | （待补） |
| <a id="u-bfbdedb45f"></a>`$.*.layers[][].streak` | number | 1 | `120`×1 | （待补） |
| <a id="u-c38677c05e"></a>`$.*.layers[][].turn` | number | 1 | `34`×1 | （待补） |
| <a id="u-5173b6e1be"></a>`$.*.layers[][].tone` | string | 2 | `red`×2 | （待补） |

### `design/cards/recipes/crow.json` <a id="f-3962838e10"></a>

> （小结待补）

- 类型 json · 22 行 · 4,575 字节 · blob `3c6d1afe32` · 解析：JSON.parse + 结构推断 · 索引单元 37

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-5ede76301d"></a>L1–22 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-83a54b4b89"></a>`$` | object | 1 | 映射表，键例：`crow_sweep` `crow_skim` `crow_cut` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-8221980921"></a>`$.*` | object | 20 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-39fb64e932"></a>`$.*.kind` | string | 20 | `attack`×9 `skill`×6 `power`×5 | （待补） |
| <a id="u-8dbe3395cf"></a>`$.*.layers` | array | 20 | 长度 1–5（共 60 项） | （待补） |
| <a id="u-ed18e7bb2d"></a>`$.*.layers[]` | array | 60 | 长度 2–5（共 219 项） | （待补） |
| <a id="u-a9635e19c7"></a>`$.*.layers[][]` | string×60 number×105 object×54 | 219 | 例：`art/crow_1` `47` `38`（不同值 >40）；范围 8–130；0–6 个键 | （待补） |
| <a id="u-a16026669e"></a>`$.*.layers[][].halo` | number | 14 | `0.7`×2 `0.8`×6 `0.6`×1 `0.9`×2 `1`×3 | （待补） |
| <a id="u-a24c0f0643"></a>`$.*.layers[][].angle` | number | 11 | `14`×1 `-6`×1 `-48`×2 `38`×1 `70`×1 `-118`×1 `0`×1 `-18`×1 `-140`×1 `-20`×1 | （待补） |
| <a id="u-89d03ec548"></a>`$.*.layers[][].y` | number | 19 | 例：`56` `50` `30`（不同值 13）；范围 10–80 | （待补） |
| <a id="u-437e4a87a6"></a>`$.*.layers[][].long` | number | 5 | `130`×1 `88`×1 `92`×1 `140`×1 `104`×1 | （待补） |
| <a id="u-a8291a28fd"></a>`$.*.layers[][].bend` | number | 6 | `34`×1 `8`×2 `0`×1 `40`×1 `18`×1 | （待补） |
| <a id="u-089d330b84"></a>`$.*.layers[][].thick` | number | 11 | `12`×1 `3`×1 `8`×2 `4`×3 `6`×1 `2`×1 `13`×1 `5`×1 | （待补） |
| <a id="u-6c0b4a493d"></a>`$.*.layers[][].color` | string×20 array×1 | 21 | `red`×8 `cyan`×1 `white`×2 `orange`×5 `blue`×1 `gold`×2 `violet`×1；长度 3（共 3 项） | （待补） |
| <a id="u-2aa35ad539"></a>`$.*.layers[][].count` | number | 8 | `80`×1 `1`×1 `12`×1 `40`×3 `50`×1 `8`×1 | （待补） |
| <a id="u-2e72303ba7"></a>`$.*.layers[][].alpha` | number | 3 | `0.5`×1 `0.45`×1 `0.7`×1 | （待补） |
| <a id="u-686ff2d03e"></a>`$.*.layers[][].streak` | number | 1 | `90`×1 | （待补） |
| <a id="u-fe756d3eaa"></a>`$.*.layers[][].glyph` | number | 2 | `0.75`×1 `0.65`×1 | （待补） |
| <a id="u-d1d84f3377"></a>`$.*.layers[][].x` | number | 11 | `56`×1 `50`×4 `54`×1 `20`×2 `44`×1 `78`×1 `70`×1 | （待补） |
| <a id="u-cce59a9462"></a>`$.*.layers[][].sizes` | array | 3 | 长度 2–3（共 7 项） | （待补） |
| <a id="u-04ab01bea0"></a>`$.*.layers[][].sizes[]` | number | 7 | `24`×1 `30`×1 `36`×1 `39`×1 `12`×1 `26`×1 `42`×1 | （待补） |
| <a id="u-67598b658e"></a>`$.*.layers[][].blur` | number | 4 | `4`×1 `2.5`×1 `5`×2 | （待补） |
| <a id="u-780880993f"></a>`$.*.layers[][].tone` | string | 6 | `red`×3 `black`×1 `gold`×2 | （待补） |
| <a id="u-8fe1be7c44"></a>`$.*.layers[][].dye` | number | 3 | `0.7`×1 `0.8`×1 `0.6`×1 | （待补） |
| <a id="u-f544c08423"></a>`$.*.layers[][].turn` | number | 2 | `24`×1 `-30`×1 | （待补） |
| <a id="u-59a161aebd"></a>`$.*.layers[][].flip` | number | 2 | `1`×2 | （待补） |
| <a id="u-a583a5ec09"></a>`$.*.layers[][].flat` | number | 2 | `0.9`×1 `0.35`×1 | （待补） |
| <a id="u-11b990843d"></a>`$.*.layers[][].size` | number | 7 | `90`×1 `60`×1 `14`×1 `70`×1 `50`×1 `44`×1 `24`×1 | （待补） |
| <a id="u-92e0304064"></a>`$.*.layers[][].spots` | array | 2 | 长度 1–5（共 6 项） | （待补） |
| <a id="u-265df83906"></a>`$.*.layers[][].spots[]` | array | 6 | 长度 2（共 12 项） | （待补） |
| <a id="u-0f6b8f0bd9"></a>`$.*.layers[][].spots[][]` | number | 12 | `46`×1 `80`×1 `20`×1 `14`×1 `74`×1 `22`×1 `40`×1 `56`×1 `84`×1 `62`×1 `18`×1 `76`×1 | （待补） |
| <a id="u-a714fad8f9"></a>`$.*.layers[][].lines` | number | 1 | `9`×1 | （待补） |
| <a id="u-1b31b58604"></a>`$.*.layers[][].power` | number | 5 | `0.6`×3 `0.9`×1 `0.35`×1 | （待补） |
| <a id="u-b27b5cfabe"></a>`$.*.layers[][].top` | number | 1 | `40`×1 | （待补） |
| <a id="u-67d7f01919"></a>`$.*.layers[][].color[]` | number | 3 | `70`×1 `72`×1 `92`×1 | （待补） |
| <a id="u-7d5ca62317"></a>`$.*.layers[][].arms` | number | 1 | `8`×1 | （待补） |
| <a id="u-4c91958201"></a>`$.*.layers[][].keep` | string | 1 | `middle`×1 | （待补） |

### `design/cards/recipes/exusiai.json` <a id="f-1430b4e775"></a>

> （小结待补）

- 类型 json · 24 行 · 5,190 字节 · blob `d0ae0cfea8` · 解析：JSON.parse + 结构推断 · 索引单元 28

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d80f5627c9"></a>L1–24 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-57230cb640"></a>`$` | object | 1 | 映射表，键例：`exusiai_shot` `exusiai_cover` `exusiai_reload` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-63e16fb1e8"></a>`$.*` | object | 22 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-98e01890cc"></a>`$.*.kind` | string | 22 | `attack`×8 `skill`×9 `power`×5 | （待补） |
| <a id="u-96434a36dc"></a>`$.*.layers` | array | 22 | 长度 1–9（共 64 项） | （待补） |
| <a id="u-64421dcf95"></a>`$.*.layers[]` | array | 64 | 长度 2–5（共 244 项） | （待补） |
| <a id="u-032ffd847b"></a>`$.*.layers[][]` | string×64 number×120 object×60 | 244 | 例：`art/exusiai_sale` `46` `35`（不同值 >40）；范围 -6–176；1–9 个键 | （待补） |
| <a id="u-5b91bd3a18"></a>`$.*.layers[][].angle` | number | 12 | `-34`×2 `0`×2 `90`×2 `80`×1 `-32`×1 `34`×1 `-40`×1 `70`×1 `-12`×1 | （待补） |
| <a id="u-118a357733"></a>`$.*.layers[][].x` | number | 10 | `80`×2 `90`×1 `44`×2 `20`×1 `60`×2 `51`×1 `50`×1 | （待补） |
| <a id="u-72e3d63a9a"></a>`$.*.layers[][].y` | number | 15 | `14`×1 `34`×1 `45`×1 `42`×1 `36`×2 `26`×3 `18`×3 `66`×1 `35`×1 `32`×1 | （待补） |
| <a id="u-edcb05668f"></a>`$.*.layers[][].long` | number | 8 | `70`×2 `40`×2 `90`×2 `80`×1 `44`×1 | （待补） |
| <a id="u-3fc657fa98"></a>`$.*.layers[][].bend` | number | 4 | `0`×4 | （待补） |
| <a id="u-2d54c7110b"></a>`$.*.layers[][].thick` | number | 12 | `5`×2 `3`×4 `4`×2 `6`×2 `7`×2 | （待补） |
| <a id="u-3a66640cd6"></a>`$.*.layers[][].color` | string | 23 | `orange`×9 `cyan`×2 `gold`×8 `pink`×1 `red`×2 `white`×1 | （待补） |
| <a id="u-e0e94ca919"></a>`$.*.layers[][].turn` | number | 17 | 例：`-34` `50` `-70`（不同值 17）；范围 -86–130 | （待补） |
| <a id="u-62c681d031"></a>`$.*.layers[][].halo` | number | 22 | `0.9`×3 `0.6`×3 `0.5`×3 `1`×7 `0.8`×2 `0.7`×1 `0.4`×1 `1.2`×2 | （待补） |
| <a id="u-1ca9bbdf33"></a>`$.*.layers[][].sizes` | array | 2 | 长度 2–3（共 5 项） | （待补） |
| <a id="u-1552b43086"></a>`$.*.layers[][].sizes[]` | number | 5 | `36`×1 `44`×1 `16`×1 `28`×1 `40`×1 | （待补） |
| <a id="u-52fa613391"></a>`$.*.layers[][].glyph` | number | 3 | `0.7`×1 `0.6`×2 | （待补） |
| <a id="u-44171def6b"></a>`$.*.layers[][].count` | number | 15 | `3`×1 `11`×1 `24`×1 `20`×1 `7`×1 `40`×4 `60`×2 `50`×3 `9`×1 | （待补） |
| <a id="u-fcc3286104"></a>`$.*.layers[][].spread` | number | 2 | `0`×1 `80`×1 | （待补） |
| <a id="u-3433886207"></a>`$.*.layers[][].power` | number | 5 | `0.8`×1 `0.6`×1 `1`×1 `0.9`×1 `0.5`×1 | （待补） |
| <a id="u-eadc48a6be"></a>`$.*.layers[][].near` | number | 2 | `22`×1 `26`×1 | （待补） |
| <a id="u-5a3d552854"></a>`$.*.layers[][].gain` | number | 1 | `1.3`×1 | （待补） |
| <a id="u-747df80060"></a>`$.*.layers[][].size` | number | 3 | `40`×1 `14`×1 `30`×1 | （待补） |
| <a id="u-2cc2cd1f86"></a>`$.*.layers[][].tone` | string | 1 | `black`×1 | （待补） |
| <a id="u-c649678727"></a>`$.*.layers[][].dye` | number | 1 | `0.5`×1 | （待补） |
| <a id="u-87d1225eb9"></a>`$.*.layers[][].inner` | number | 2 | `24`×1 `30`×1 | （待补） |

### `design/cards/recipes/foe.json` <a id="f-74b28932f1"></a>

> （小结待补）

- 类型 json · 10 行 · 2,024 字节 · blob `943e0324bb` · 解析：JSON.parse + 结构推断 · 索引单元 102

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-7d8bf387ae"></a>L1–10 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-64739cb1e0"></a>`$` | object | 1 | 8 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-46e45554c5"></a>`$.foe_bite` | object | 1 | 2 个键 | （待补） |
| <a id="u-ac827fcb13"></a>`$.foe_bite.kind` | string | 1 | `attack`×1 |  |
| <a id="u-2011bfdfd4"></a>`$.foe_bite.layers` | array | 1 | 长度 4 |  |
| <a id="u-355452c9ae"></a>`$.foe_bite.layers[]` | array | 4 | 长度 2–5（共 11 项） |  |
| <a id="u-bb38a1f8c5"></a>`$.foe_bite.layers[][]` | string×4 object×4 number×3 | 11 | `fx:streaks`×1 `pose/dog`×1 `50`×1 `14`×1 `112`×1 `fx:slash`×2；1–7 个键 |  |
| <a id="u-764d7ac236"></a>`$.foe_bite.layers[][].angle` | number | 3 | `0`×1 `60`×2 |  |
| <a id="u-64b41d1842"></a>`$.foe_bite.layers[][].count` | number | 1 | `50`×1 |  |
| <a id="u-20c9ee28b0"></a>`$.foe_bite.layers[][].color` | string | 3 | `orange`×1 `red`×2 |  |
| <a id="u-900811736d"></a>`$.foe_bite.layers[][].halo` | number | 1 | `0.8`×1 |  |
| <a id="u-77715961cf"></a>`$.foe_bite.layers[][].x` | number | 2 | `74`×1 `84`×1 |  |
| <a id="u-076b6976db"></a>`$.foe_bite.layers[][].y` | number | 2 | `36`×1 `38`×1 |  |
| <a id="u-5a66bd717e"></a>`$.foe_bite.layers[][].long` | number | 2 | `46`×2 |  |
| <a id="u-907e753d11"></a>`$.foe_bite.layers[][].bend` | number | 2 | `10`×2 |  |
| <a id="u-eb08c05508"></a>`$.foe_bite.layers[][].thick` | number | 2 | `6`×2 |  |
| <a id="u-e6b4dcbf2e"></a>`$.foe_volley` | object | 1 | 2 个键 | （待补） |
| <a id="u-e8f882fac9"></a>`$.foe_volley.kind` | string | 1 | `attack`×1 |  |
| <a id="u-ef2a7df810"></a>`$.foe_volley.layers` | array | 1 | 长度 3 |  |
| <a id="u-23e14fd6e3"></a>`$.foe_volley.layers[]` | array | 3 | 长度 2–5（共 12 项） |  |
| <a id="u-cd9b09acea"></a>`$.foe_volley.layers[][]` | string×3 number×6 object×3 | 12 | `pose/bow`×2 `30`×1 `6`×1 `100`×1 `42`×1 `14`×1 `110`×1 `fx:bolts`×1；1–7 个键 |  |
| <a id="u-b0bcbb624d"></a>`$.foe_volley.layers[][].alpha` | number | 1 | `0.75`×1 |  |
| <a id="u-45df8dcd31"></a>`$.foe_volley.layers[][].tone` | string | 1 | `red`×1 |  |
| <a id="u-9b28dd7833"></a>`$.foe_volley.layers[][].dye` | number | 1 | `0.5`×1 |  |
| <a id="u-37572ed777"></a>`$.foe_volley.layers[][].halo` | number | 1 | `0.8`×1 |  |
| <a id="u-bf9b93da14"></a>`$.foe_volley.layers[][].count` | number | 1 | `5`×1 |  |
| <a id="u-b160662ef0"></a>`$.foe_volley.layers[][].angle` | number | 1 | `-4`×1 |  |
| <a id="u-be8e585b2e"></a>`$.foe_volley.layers[][].x` | number | 1 | `74`×1 |  |
| <a id="u-3e7e0ceba6"></a>`$.foe_volley.layers[][].y` | number | 1 | `30`×1 |  |
| <a id="u-2cfd2466bf"></a>`$.foe_volley.layers[][].color` | string | 1 | `orange`×1 |  |
| <a id="u-468379e187"></a>`$.foe_volley.layers[][].long` | number | 1 | `46`×1 |  |
| <a id="u-d9e4defb29"></a>`$.foe_volley.layers[][].thick` | number | 1 | `5`×1 |  |
| <a id="u-cff4e89002"></a>`$.foe_shield` | object | 1 | 2 个键 | （待补） |
| <a id="u-c1c3eee0b3"></a>`$.foe_shield.kind` | string | 1 | `skill`×1 |  |
| <a id="u-9f0563ac76"></a>`$.foe_shield.layers` | array | 1 | 长度 3 |  |
| <a id="u-b9de7e4393"></a>`$.foe_shield.layers[]` | array | 3 | 长度 5（共 15 项） |  |
| <a id="u-4bcc0b2dbf"></a>`$.foe_shield.layers[][]` | string×3 number×9 object×3 | 15 | `pose/shield`×3 `16`×1 `12`×2 `74`×2 `86`×2 `50`×1 `9`×1；1–2 个键 |  |
| <a id="u-7f9811a1f7"></a>`$.foe_shield.layers[][].tone` | string | 2 | `blue`×2 |  |
| <a id="u-3c6eca53f7"></a>`$.foe_shield.layers[][].dye` | number | 2 | `0.4`×2 |  |
| <a id="u-3b6bd800a6"></a>`$.foe_shield.layers[][].halo` | number | 1 | `0.9`×1 |  |
| <a id="u-40611f13a7"></a>`$.foe_roar` | object | 1 | 2 个键 | （待补） |
| <a id="u-11a5e91fcd"></a>`$.foe_roar.kind` | string | 1 | `skill`×1 |  |
| <a id="u-ede7b5f7ae"></a>`$.foe_roar.layers` | array | 1 | 长度 2 |  |
| <a id="u-6d1fb2dab0"></a>`$.foe_roar.layers[]` | array | 2 | 长度 2–5（共 7 项） |  |
| <a id="u-a7214508ca"></a>`$.foe_roar.layers[][]` | string×2 object×2 number×3 | 7 | `fx:rings`×1 `pose/mob`×1 `50`×1 `8`×1 `90`×1；1–5 个键 |  |
| <a id="u-94885af7e5"></a>`$.foe_roar.layers[][].x` | number | 1 | `50`×1 |  |
| <a id="u-2f1b39c302"></a>`$.foe_roar.layers[][].y` | number | 1 | `24`×1 |  |
| <a id="u-9a3239090a"></a>`$.foe_roar.layers[][].sizes` | array | 1 | 长度 4 |  |
| <a id="u-5a58e64027"></a>`$.foe_roar.layers[][].sizes[]` | number | 4 | `20`×1 `34`×1 `48`×1 `62`×1 |  |
| <a id="u-1a10b95091"></a>`$.foe_roar.layers[][].color` | string | 1 | `red`×1 |  |
| <a id="u-16ef96ac9f"></a>`$.foe_roar.layers[][].thick` | number | 1 | `5`×1 |  |
| <a id="u-3ef72d258f"></a>`$.foe_roar.layers[][].halo` | number | 1 | `0.8`×1 |  |
| <a id="u-6206223a63"></a>`$.foe_spell` | object | 1 | 2 个键 | （待补） |
| <a id="u-638969fd63"></a>`$.foe_spell.kind` | string | 1 | `attack`×1 |  |
| <a id="u-b376057b7f"></a>`$.foe_spell.layers` | array | 1 | 长度 4 |  |
| <a id="u-ab1b0b06a5"></a>`$.foe_spell.layers[]` | array | 4 | 长度 2–5（共 11 项） |  |
| <a id="u-9f29f4fd98"></a>`$.foe_spell.layers[][]` | string×4 object×4 number×3 | 11 | `fx:vortex`×1 `pose/caster`×1 `38`×1 `9`×1 `86`×1 `fx:glow`×1 `fx:motes`×1；1–7 个键 |  |
| <a id="u-8dcf26ba2f"></a>`$.foe_spell.layers[][].x` | number | 2 | `76`×2 |  |
| <a id="u-fdd27cb0fe"></a>`$.foe_spell.layers[][].y` | number | 2 | `36`×2 |  |
| <a id="u-af48c4c3d2"></a>`$.foe_spell.layers[][].size` | number | 2 | `32`×1 `18`×1 |  |
| <a id="u-0c1f70eee3"></a>`$.foe_spell.layers[][].arms` | number | 1 | `5`×1 |  |
| <a id="u-1c29f83549"></a>`$.foe_spell.layers[][].flat` | number | 1 | `0.9`×1 |  |
| <a id="u-887db9b1e9"></a>`$.foe_spell.layers[][].color` | string | 3 | `violet`×3 |  |
| <a id="u-5d2da6db79"></a>`$.foe_spell.layers[][].thick` | number | 1 | `6`×1 |  |
| <a id="u-104948ed76"></a>`$.foe_spell.layers[][].halo` | number | 1 | `0.8`×1 |  |
| <a id="u-9db32589d9"></a>`$.foe_spell.layers[][].power` | number | 1 | `0.9`×1 |  |
| <a id="u-beaa15115e"></a>`$.foe_spell.layers[][].count` | number | 1 | `40`×1 |  |
| <a id="u-d56324b515"></a>`$.foe_crush` | object | 1 | 2 个键 | （待补） |
| <a id="u-601207bcd6"></a>`$.foe_crush.kind` | string | 1 | `attack`×1 |  |
| <a id="u-5af6d698f4"></a>`$.foe_crush.layers` | array | 1 | 长度 3 |  |
| <a id="u-3d5427039a"></a>`$.foe_crush.layers[]` | array | 3 | 长度 2–5（共 9 项） |  |
| <a id="u-60c7ebcbd9"></a>`$.foe_crush.layers[][]` | string×3 object×3 number×3 | 9 | `fx:burst`×1 `pose/heavy`×1 `50`×1 `6`×1 `128`×1 `fx:cracks`×1；1–6 个键 |  |
| <a id="u-f8c2425f9c"></a>`$.foe_crush.layers[][].x` | number | 2 | `50`×2 |  |
| <a id="u-502886e746"></a>`$.foe_crush.layers[][].y` | number | 2 | `70`×1 `82`×1 |  |
| <a id="u-5128e69765"></a>`$.foe_crush.layers[][].color` | string | 2 | `orange`×2 |  |
| <a id="u-9fc13eee99"></a>`$.foe_crush.layers[][].count` | number | 1 | `40`×1 |  |
| <a id="u-d2bc8c4a69"></a>`$.foe_crush.layers[][].inner` | number | 1 | `14`×1 |  |
| <a id="u-d91926ae51"></a>`$.foe_crush.layers[][].halo` | number | 1 | `0.8`×1 |  |
| <a id="u-f30aa0c3ad"></a>`$.foe_crush.layers[][].arms` | number | 1 | `9`×1 |  |
| <a id="u-7099f1cd88"></a>`$.foe_crush.layers[][].size` | number | 1 | `60`×1 |  |
| <a id="u-8afe458f27"></a>`$.foe_crush.layers[][].thick` | number | 1 | `6`×1 |  |
| <a id="u-b6dd5008e6"></a>`$.foe_burst` | object | 1 | 2 个键 | （待补） |
| <a id="u-f3ef9b79fb"></a>`$.foe_burst.kind` | string | 1 | `attack`×1 |  |
| <a id="u-b833e6a78c"></a>`$.foe_burst.layers` | array | 1 | 长度 3 |  |
| <a id="u-81524c58e9"></a>`$.foe_burst.layers[]` | array | 3 | 长度 2–5（共 9 项） |  |
| <a id="u-b722532b51"></a>`$.foe_burst.layers[][]` | string×3 object×3 number×3 | 9 | `fx:burst`×1 `pose/slime`×1 `50`×1 `18`×1 `92`×1 `fx:motes`×1；3–4 个键 |  |
| <a id="u-f2479064eb"></a>`$.foe_burst.layers[][].y` | number | 1 | `34`×1 |  |
| <a id="u-8c94111f6f"></a>`$.foe_burst.layers[][].color` | string | 2 | `orange`×2 |  |
| <a id="u-baa5f9771b"></a>`$.foe_burst.layers[][].count` | number | 2 | `60`×1 `80`×1 |  |
| <a id="u-4db5c7b771"></a>`$.foe_burst.layers[][].inner` | number | 1 | `26`×1 |  |
| <a id="u-154867f440"></a>`$.foe_burst.layers[][].tone` | string | 1 | `fire`×1 |  |
| <a id="u-5a539f4d33"></a>`$.foe_burst.layers[][].dye` | number | 1 | `0.55`×1 |  |
| <a id="u-49c1526cc1"></a>`$.foe_burst.layers[][].halo` | number | 1 | `1.5`×1 |  |
| <a id="u-f84c6459eb"></a>`$.foe_burst.layers[][].large` | number | 1 | `8`×1 |  |
| <a id="u-5adc38d1f3"></a>`$.foe_order` | object | 1 | 2 个键 | （待补） |
| <a id="u-88bbc937b2"></a>`$.foe_order.kind` | string | 1 | `skill`×1 |  |
| <a id="u-272fa95390"></a>`$.foe_order.layers` | array | 1 | 长度 3 |  |
| <a id="u-ddbd212642"></a>`$.foe_order.layers[]` | array | 3 | 长度 5（共 15 项） |  |
| <a id="u-77f41afb4b"></a>`$.foe_order.layers[][]` | string×3 number×9 object×3 | 15 | `pose/soldier`×1 `16`×1 `20`×2 `62`×2 `pose/bow`×1 `88`×1 `pose/chief`×1 `50`×1 `8`×1 `72`×1；1–2 个键 |  |
| <a id="u-6b4b1462ec"></a>`$.foe_order.layers[][].tone` | string | 2 | `blue`×2 |  |
| <a id="u-175b3fe809"></a>`$.foe_order.layers[][].dye` | number | 2 | `0.6`×2 |  |
| <a id="u-8abf490b67"></a>`$.foe_order.layers[][].halo` | number | 1 | `0.9`×1 |  |

### `design/cards/recipes/heyak.json` <a id="f-7f82978037"></a>

> （小结待补）

- 类型 json · 22 行 · 5,281 字节 · blob `e41ac2d0be` · 解析：JSON.parse + 结构推断 · 索引单元 41

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-67858bbef8"></a>L1–22 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-43158b1700"></a>`$` | object | 1 | 映射表，键例：`heyak_dart` `heyak_shut` `heyak_gust` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-4d0caff72f"></a>`$.*` | object | 20 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-294d7c87fd"></a>`$.*.kind` | string | 20 | `attack`×6 `skill`×10 `power`×4 | （待补） |
| <a id="u-5e10fae2c2"></a>`$.*.layers` | array | 20 | 长度 1–5（共 63 项） | （待补） |
| <a id="u-d078a63829"></a>`$.*.layers[]` | array | 63 | 长度 2–5（共 217 项） | （待补） |
| <a id="u-0608cc44cf"></a>`$.*.layers[][]` | string×63 number×96 object×58 | 217 | 例：`backgrounds/30_g5_library_indoor` `50` `40`（不同值 >40）；范围 -6–170；1–7 个键 | （待补） |
| <a id="u-90a60738c3"></a>`$.*.layers[][].blur` | number | 6 | `5`×1 `4`×1 `1`×1 `3`×1 `2`×1 `2.5`×1 | （待补） |
| <a id="u-27efe6d13c"></a>`$.*.layers[][].halo` | number | 12 | `0.5`×1 `1.2`×1 `1`×2 `0.9`×3 `1.4`×2 `0.8`×1 `0.4`×1 `0.7`×1 | （待补） |
| <a id="u-c84d211fb8"></a>`$.*.layers[][].count` | number | 20 | 例：`7` `3` `30`（不同值 16）；范围 2–120 | （待补） |
| <a id="u-670c072dc9"></a>`$.*.layers[][].size` | number | 14 | 例：`11` `14` `52`（不同值 13）；范围 9–86 | （待补） |
| <a id="u-515bcce79b"></a>`$.*.layers[][].spots` | array | 7 | 长度 2–7（共 33 项） | （待补） |
| <a id="u-46fa4494b0"></a>`$.*.layers[][].spots[]` | array | 33 | 长度 2（共 66 项） | （待补） |
| <a id="u-4de99b0753"></a>`$.*.layers[][].spots[][]` | number | 66 | 例：`14` `58` `86`（不同值 32）；范围 8–96 | （待补） |
| <a id="u-3e3e715dfb"></a>`$.*.layers[][].angle` | number | 9 | `-16`×1 `90`×5 `-14`×1 `62`×1 `-20`×1 | （待补） |
| <a id="u-edb4513164"></a>`$.*.layers[][].color` | string | 24 | `teal`×11 `white`×3 `blue`×1 `cyan`×1 `orange`×2 `gold`×6 | （待补） |
| <a id="u-753ea46238"></a>`$.*.layers[][].long` | number | 3 | `90`×1 `30`×1 `40`×1 | （待补） |
| <a id="u-a5e7072e50"></a>`$.*.layers[][].y` | number | 15 | `68`×1 `32`×3 `60`×1 `78`×1 `34`×4 `22`×1 `27`×1 `36`×1 `66`×1 `30`×1 | （待补） |
| <a id="u-5a4870649a"></a>`$.*.layers[][].thick` | number | 12 | `6`×1 `5`×2 `4`×1 `2`×3 `3`×4 `8`×1 | （待补） |
| <a id="u-61073be3b0"></a>`$.*.layers[][].sizes` | array | 4 | 长度 2–4（共 10 项） | （待补） |
| <a id="u-87ecb7cadc"></a>`$.*.layers[][].sizes[]` | number | 10 | `30`×2 `42`×1 `16`×1 `45`×1 `60`×1 `18`×1 `26`×1 `7`×1 `11`×1 | （待补） |
| <a id="u-5abc55c391"></a>`$.*.layers[][].arms` | number | 6 | `8`×1 `6`×1 `5`×1 `4`×1 `3`×1 `7`×1 | （待补） |
| <a id="u-13c261be8f"></a>`$.*.layers[][].turns` | number | 2 | `1.6`×1 `1.1`×1 | （待补） |
| <a id="u-8c0bd3754a"></a>`$.*.layers[][].flat` | number | 4 | `0.3`×2 `0.7`×1 `0.5`×1 | （待补） |
| <a id="u-a9facba8b3"></a>`$.*.layers[][].near` | number | 4 | `26`×1 `24`×2 `28`×1 | （待补） |
| <a id="u-1bbb66b8f5"></a>`$.*.layers[][].glyph` | number | 3 | `0.8`×1 `0.65`×1 `0.55`×1 | （待补） |
| <a id="u-a99de4eb33"></a>`$.*.layers[][].gain` | number | 4 | `1.5`×1 `1.25`×1 `1.3`×1 `1.2`×1 | （待补） |
| <a id="u-7ce9c2fe8f"></a>`$.*.layers[][].inner` | number | 1 | `30`×1 | （待补） |
| <a id="u-4c1741699e"></a>`$.*.layers[][].tone` | string | 4 | `blue`×1 `green`×2 `black`×1 | （待补） |
| <a id="u-3cb5103ccb"></a>`$.*.layers[][].dye` | number | 2 | `0.65`×1 `0.85`×1 | （待补） |
| <a id="u-b5409037f2"></a>`$.*.layers[][].large` | number | 2 | `7`×1 `8`×1 | （待补） |
| <a id="u-e79b2cdff6"></a>`$.*.layers[][].lines` | number | 1 | `10`×1 | （待补） |
| <a id="u-77c902d75f"></a>`$.*.layers[][].x` | number | 4 | `46`×2 `72`×1 `40`×1 | （待补） |
| <a id="u-f98a0591e1"></a>`$.*.layers[][].power` | number | 2 | `0.7`×1 `0.5`×1 | （待补） |
| <a id="u-fa499bda86"></a>`$.*.layers[][].upend` | number | 1 | `1`×1 | （待补） |
| <a id="u-c6d4df8c68"></a>`$.*.layers[][].soft` | number | 1 | `8`×1 | （待补） |
| <a id="u-c32e570d46"></a>`$.*.layers[][].spread` | number | 1 | `300`×1 | （待补） |
| <a id="u-1fa78fd4ce"></a>`$.*.layers[][].flip` | number | 3 | `1`×2 `0`×1 | （待补） |
| <a id="u-4bf9fa825a"></a>`$.*.layers[][].paper` | string | 1 | `blue`×1 | （待补） |
| <a id="u-e2c5095dc3"></a>`$.*.layers[][].keep` | string | 3 | `upper`×1 `right`×1 `left`×1 | （待补） |
| <a id="u-0dce55fd85"></a>`$.*.layers[][].alpha` | number | 1 | `0.8`×1 | （待补） |

### `design/cards/recipes/hoshiguma.json` <a id="f-10468ee444"></a>

> （小结待补）

- 类型 json · 23 行 · 4,182 字节 · blob `b5f6b2c1bb` · 解析：JSON.parse + 结构推断 · 索引单元 31

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-254c419e0c"></a>L1–23 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-7ead73631c"></a>`$` | object | 1 | 映射表，键例：`hoshiguma_bash` `hoshiguma_guard` `hoshiguma_thorns` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-08af3f33b0"></a>`$.*` | object | 21 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-d8655f3c3c"></a>`$.*.kind` | string | 21 | `attack`×6 `skill`×11 `power`×4 | （待补） |
| <a id="u-4c9d3ba385"></a>`$.*.layers` | array | 21 | 长度 1–6（共 51 项） | （待补） |
| <a id="u-e914800214"></a>`$.*.layers[]` | array | 51 | 长度 2–5（共 208 项） | （待补） |
| <a id="u-e692460b91"></a>`$.*.layers[][]` | string×51 object×46 number×111 | 208 | 例：`fx:burst` `pose/hoshiguma_attack` `48`（不同值 >40）；范围 -6–176；1–8 个键 | （待补） |
| <a id="u-0835650eb1"></a>`$.*.layers[][].x` | number | 9 | `66`×3 `38`×1 `46`×1 `80`×1 `56`×1 `28`×1 `44`×1 | （待补） |
| <a id="u-1ba68ad722"></a>`$.*.layers[][].y` | number | 11 | `32`×3 `34`×4 `26`×1 `14`×2 `38`×1 | （待补） |
| <a id="u-d5438f6a5e"></a>`$.*.layers[][].color` | string | 14 | `orange`×7 `green`×2 `white`×3 `cyan`×1 `red`×1 | （待补） |
| <a id="u-0b7b276183"></a>`$.*.layers[][].count` | number | 7 | `50`×1 `40`×1 `70`×1 `36`×1 `60`×1 `4`×1 `80`×1 | （待补） |
| <a id="u-6525978531"></a>`$.*.layers[][].inner` | number | 3 | `12`×1 `14`×1 `16`×1 | （待补） |
| <a id="u-87c3ee74ed"></a>`$.*.layers[][].halo` | number | 22 | `0.7`×4 `0.8`×8 `0.6`×3 `1`×6 `0.5`×1 | （待补） |
| <a id="u-cc558ffad7"></a>`$.*.layers[][].glyph` | number | 3 | `0.85`×1 `0.8`×2 | （待补） |
| <a id="u-294d16cc0f"></a>`$.*.layers[][].arms` | number | 3 | `12`×1 `3`×1 `9`×1 | （待补） |
| <a id="u-e918656159"></a>`$.*.layers[][].size` | number | 5 | `44`×1 `50`×1 `14`×1 `56`×1 `26`×1 | （待补） |
| <a id="u-924a764c95"></a>`$.*.layers[][].thick` | number | 6 | `4`×2 `3`×1 `6`×3 | （待补） |
| <a id="u-0dbe2efefb"></a>`$.*.layers[][].angle` | number | 2 | `-30`×1 `200`×1 | （待补） |
| <a id="u-b4ab69dcde"></a>`$.*.layers[][].flat` | number | 2 | `1`×1 `0.9`×1 | （待补） |
| <a id="u-9c035a8935"></a>`$.*.layers[][].turns` | number | 2 | `0.5`×1 `0.4`×1 | （待补） |
| <a id="u-a94cec9a74"></a>`$.*.layers[][].turn` | number | 2 | `60`×1 `-24`×1 | （待补） |
| <a id="u-0546b2c469"></a>`$.*.layers[][].tone` | string | 4 | `red`×1 `fire`×1 `green`×2 | （待补） |
| <a id="u-de81a5d01f"></a>`$.*.layers[][].dye` | number | 4 | `0.5`×2 `0.75`×1 `0.7`×1 | （待补） |
| <a id="u-22622c1307"></a>`$.*.layers[][].gain` | number | 4 | `1.5`×3 `1.2`×1 | （待补） |
| <a id="u-4305887657"></a>`$.*.layers[][].power` | number | 2 | `0.7`×1 `0.45`×1 | （待补） |
| <a id="u-014853492a"></a>`$.*.layers[][].sizes` | array | 2 | 长度 2（共 4 项） | （待补） |
| <a id="u-0b514f2688"></a>`$.*.layers[][].sizes[]` | number | 4 | `24`×1 `34`×1 `36`×1 `44`×1 | （待补） |
| <a id="u-5028fd2224"></a>`$.*.layers[][].flip` | number | 1 | `1`×1 | （待补） |
| <a id="u-d805177ae0"></a>`$.*.layers[][].long` | number | 1 | `50`×1 | （待补） |
| <a id="u-876e517ae4"></a>`$.*.layers[][].blur` | number | 1 | `2`×1 | （待补） |
| <a id="u-40c8fb0695"></a>`$.*.layers[][].keep` | string | 1 | `middle`×1 | （待补） |

### `design/cards/recipes/link.json` <a id="f-50199ad041"></a>

> （小结待补）

- 类型 json · 26 行 · 7,103 字节 · blob `ff56a682c1` · 解析：JSON.parse + 结构推断 · 索引单元 34

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-bbf22f9c9b"></a>L1–26 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-52c2f3efab"></a>`$` | object | 1 | 映射表，键例：`link_exusiai_texas` `link_chen_hoshiguma` `link_w_exusiai` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-ebec80142a"></a>`$.*` | object | 24 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-b30b6e69c3"></a>`$.*.kind` | string | 24 | `skill`×14 `power`×2 `attack`×8 | （待补） |
| <a id="u-7802a8d6e8"></a>`$.*.layers` | array | 24 | 长度 1–5（共 94 项） | （待补） |
| <a id="u-6625d04f19"></a>`$.*.layers[]` | array | 94 | 长度 2–5（共 397 项） | （待补） |
| <a id="u-bff786f7fc"></a>`$.*.layers[][]` | string×94 number×213 object×90 | 397 | 例：`backgrounds/bg_lungmen_n` `50` `38`（不同值 >40）；范围 7–110；1–7 个键 | （待补） |
| <a id="u-232b0b1caf"></a>`$.*.layers[][].gain` | number | 7 | `1.3`×3 `1.5`×2 `1.6`×1 `1.4`×1 | （待补） |
| <a id="u-f7358a34ca"></a>`$.*.layers[][].blur` | number | 9 | `2`×3 `3`×5 `2.5`×1 | （待补） |
| <a id="u-d5129f71e5"></a>`$.*.layers[][].halo` | number | 51 | `0.6`×14 `0.8`×7 `0.9`×4 `0.7`×17 `0.5`×4 `1.2`×2 `1`×3 | （待补） |
| <a id="u-2a24a90792"></a>`$.*.layers[][].keep` | string | 16 | `right`×8 `left`×8 | （待补） |
| <a id="u-7d543cc0d3"></a>`$.*.layers[][].flip` | number | 14 | `1`×14 | （待补） |
| <a id="u-685daacf6e"></a>`$.*.layers[][].y` | number | 9 | `30`×1 `40`×2 `38`×2 `46`×1 `44`×1 `56`×1 `62`×1 | （待补） |
| <a id="u-78b2ce123d"></a>`$.*.layers[][].color` | string | 15 | `red`×4 `orange`×5 `cyan`×1 `teal`×1 `violet`×1 `blue`×3 | （待补） |
| <a id="u-849907f9be"></a>`$.*.layers[][].count` | number | 14 | `40`×3 `90`×3 `20`×1 `70`×2 `9`×1 `10`×1 `110`×1 `130`×1 `7`×1 | （待补） |
| <a id="u-31ca7adeba"></a>`$.*.layers[][].inner` | number | 1 | `20`×1 | （待补） |
| <a id="u-22d921bce1"></a>`$.*.layers[][].angle` | number | 11 | `-76`×1 `103`×2 `-46`×1 `46`×1 `-24`×1 `90`×2 `-66`×1 `-14`×1 `82`×1 | （待补） |
| <a id="u-f7877534b2"></a>`$.*.layers[][].x` | number | 2 | `52`×1 `64`×1 | （待补） |
| <a id="u-737ab19608"></a>`$.*.layers[][].long` | number | 9 | `130`×4 `140`×4 `36`×1 | （待补） |
| <a id="u-5b1373bed1"></a>`$.*.layers[][].bend` | number | 8 | `0`×3 `8`×2 `10`×1 `20`×1 `40`×1 | （待补） |
| <a id="u-10dae226ee"></a>`$.*.layers[][].thick` | number | 10 | `5`×1 `4`×3 `9`×3 `6`×2 `13`×1 | （待补） |
| <a id="u-8044b63f33"></a>`$.*.layers[][].large` | number | 3 | `7`×2 `11`×1 | （待补） |
| <a id="u-ba0e723320"></a>`$.*.layers[][].streak` | number | 1 | `50`×1 | （待补） |
| <a id="u-6168676830"></a>`$.*.layers[][].tone` | string | 12 | `water`×3 `ice`×2 `black`×2 `fire`×1 `blue`×4 | （待补） |
| <a id="u-52f9cc73fa"></a>`$.*.layers[][].alpha` | number | 1 | `0.85`×1 | （待补） |
| <a id="u-e934bd0900"></a>`$.*.layers[][].dye` | number | 7 | `0.6`×1 `0.75`×1 `0.7`×1 `0.8`×3 `0.4`×1 | （待补） |
| <a id="u-dfed46f37e"></a>`$.*.layers[][].size` | number | 3 | `70`×1 `11`×1 `15`×1 | （待补） |
| <a id="u-e7a41cd34e"></a>`$.*.layers[][].arms` | number | 1 | `5`×1 | （待补） |
| <a id="u-686a0d73c3"></a>`$.*.layers[][].flat` | number | 1 | `0.5`×1 | （待补） |
| <a id="u-41482afe21"></a>`$.*.layers[][].turn` | number | 1 | `-10`×1 | （待补） |
| <a id="u-2b860bc57b"></a>`$.*.layers[][].paper` | string | 1 | `dark`×1 | （待补） |
| <a id="u-d97af3d059"></a>`$.*.layers[][].spots` | array | 1 | 长度 6 | （待补） |
| <a id="u-3527d537be"></a>`$.*.layers[][].spots[]` | array | 6 | 长度 2（共 12 项） | （待补） |
| <a id="u-7d590c7f21"></a>`$.*.layers[][].spots[][]` | number | 12 | `10`×2 `60`×1 `34`×1 `78`×1 `62`×1 `66`×1 `88`×1 `80`×1 `50`×1 `94`×1 `92`×1 | （待补） |

### `design/cards/recipes/mlyss.json` <a id="f-d742f6f4f0"></a>

> （小结待补）

- 类型 json · 22 行 · 5,119 字节 · blob `19b77f4b8b` · 解析：JSON.parse + 结构推断 · 索引单元 38

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-17b9a9eb68"></a>L1–22 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-927e0f7fca"></a>`$` | object | 1 | 映射表，键例：`mlyss_bolt` `mlyss_veil` `mlyss_shape` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-8ee3b09228"></a>`$.*` | object | 20 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-656f06ea10"></a>`$.*.kind` | string | 20 | `attack`×4 `skill`×11 `power`×5 | （待补） |
| <a id="u-2a11050fca"></a>`$.*.layers` | array | 20 | 长度 2–5（共 70 项） | （待补） |
| <a id="u-d6653c98a0"></a>`$.*.layers[]` | array | 70 | 长度 2–5（共 258 项） | （待补） |
| <a id="u-356099df4d"></a>`$.*.layers[][]` | string×70 number×123 object×65 | 258 | 例：`backgrounds/38_g11_ecolab_waterlogging` `50` `40`（不同值 >40）；范围 6–128；1–8 个键 | （待补） |
| <a id="u-184524f360"></a>`$.*.layers[][].blur` | number | 7 | `4`×3 `5`×1 `7`×1 `2`×1 `2.5`×1 | （待补） |
| <a id="u-4864979178"></a>`$.*.layers[][].halo` | number | 10 | `0.6`×3 `0.8`×1 `0.9`×2 `0.5`×1 `1`×2 `1.2`×1 | （待补） |
| <a id="u-b837f4ff2b"></a>`$.*.layers[][].count` | number | 14 | `3`×1 `26`×2 `22`×1 `30`×1 `14`×1 `60`×2 `50`×1 `1`×1 `16`×1 `40`×1 `5`×1 `24`×1 | （待补） |
| <a id="u-bc5dc7eb7a"></a>`$.*.layers[][].angle` | number | 14 | `-24`×2 `90`×6 `103`×2 `-90`×2 `180`×1 `0`×1 | （待补） |
| <a id="u-d00c00309b"></a>`$.*.layers[][].x` | number | 5 | `52`×2 `44`×1 `50`×2 | （待补） |
| <a id="u-0805a74806"></a>`$.*.layers[][].y` | number | 14 | `66`×1 `62`×1 `26`×1 `10`×1 `72`×1 `56`×1 `30`×2 `32`×2 `40`×2 `36`×1 `48`×1 | （待补） |
| <a id="u-de8ea0e93f"></a>`$.*.layers[][].long` | number | 4 | `80`×1 `120`×2 `130`×1 | （待补） |
| <a id="u-307bfdf948"></a>`$.*.layers[][].thick` | number | 11 | `7`×1 `2`×3 `40`×1 `6`×1 `4`×1 `3`×1 `5`×3 | （待补） |
| <a id="u-fa4e097767"></a>`$.*.layers[][].keep` | string | 12 | `lower`×4 `left`×3 `right`×3 `upper`×1 `middle`×1 | （待补） |
| <a id="u-805a9c0b9d"></a>`$.*.layers[][].tone` | string | 8 | `water`×6 `green`×1 `red`×1 | （待补） |
| <a id="u-81e82bca44"></a>`$.*.layers[][].dye` | number | 3 | `0.5`×1 `0.8`×1 `0.7`×1 | （待补） |
| <a id="u-2e1fe50d40"></a>`$.*.layers[][].alpha` | number | 2 | `0.92`×1 `0.85`×1 | （待补） |
| <a id="u-5286bba241"></a>`$.*.layers[][].turn` | number | 2 | `70`×1 `80`×1 | （待补） |
| <a id="u-1362e00e6c"></a>`$.*.layers[][].flip` | number | 5 | `1`×5 | （待补） |
| <a id="u-55a25972fd"></a>`$.*.layers[][].bend` | number | 3 | `0`×3 | （待补） |
| <a id="u-58d3936c1d"></a>`$.*.layers[][].color` | string | 11 | `cyan`×4 `blue`×1 `white`×2 `teal`×2 `gold`×1 `red`×1 | （待补） |
| <a id="u-dad8f399fa"></a>`$.*.layers[][].glyph` | number | 3 | `0.75`×1 `0.7`×1 `0.5`×1 | （待补） |
| <a id="u-a7fe6800b5"></a>`$.*.layers[][].sizes` | array | 6 | 长度 1–4（共 12 项） | （待补） |
| <a id="u-58cf4cfb81"></a>`$.*.layers[][].sizes[]` | number | 12 | `12`×1 `24`×2 `38`×2 `54`×1 `30`×1 `44`×3 `42`×1 `20`×1 | （待补） |
| <a id="u-87b84e796e"></a>`$.*.layers[][].flat` | number | 5 | `0.36`×1 `0.3`×1 `0.14`×1 `1.1`×1 `1.2`×1 | （待补） |
| <a id="u-80d11dbfb7"></a>`$.*.layers[][].large` | number | 4 | `6`×1 `12`×2 `13`×1 | （待补） |
| <a id="u-ecb242dda0"></a>`$.*.layers[][].size` | number | 7 | `30`×2 `32`×1 `50`×1 `17`×1 `60`×1 `90`×1 | （待补） |
| <a id="u-498de1d7c5"></a>`$.*.layers[][].power` | number | 4 | `0.4`×1 `0.75`×1 `0.35`×1 `0.6`×1 | （待补） |
| <a id="u-96fbb0be4e"></a>`$.*.layers[][].upend` | number | 1 | `1`×1 | （待补） |
| <a id="u-dc2063c52f"></a>`$.*.layers[][].paper` | string | 1 | `blue`×1 | （待补） |
| <a id="u-5174d972e1"></a>`$.*.layers[][].spots` | array | 2 | 长度 1–5（共 6 项） | （待补） |
| <a id="u-05cef9dec9"></a>`$.*.layers[][].spots[]` | array | 6 | 长度 2（共 12 项） | （待补） |
| <a id="u-7cdf6685d7"></a>`$.*.layers[][].spots[][]` | number | 12 | `50`×1 `30`×1 `78`×2 `58`×1 `88`×1 `70`×2 `14`×1 `74`×1 `90`×1 `40`×1 | （待补） |
| <a id="u-1959718264"></a>`$.*.layers[][].lines` | number | 1 | `5`×1 | （待补） |
| <a id="u-3d6c18288b"></a>`$.*.layers[][].arms` | number | 3 | `9`×1 `3`×1 `6`×1 | （待补） |
| <a id="u-37d2e5846f"></a>`$.*.layers[][].near` | number | 1 | `30`×1 | （待补） |

### `design/cards/recipes/necras.json` <a id="f-9e9748c3f2"></a>

> （小结待补）

- 类型 json · 22 行 · 4,507 字节 · blob `9e1833684e` · 解析：JSON.parse + 结构推断 · 索引单元 31

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-14495e19f6"></a>L1–22 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-56733b5a5d"></a>`$` | object | 1 | 映射表，键例：`necras_wither` `necras_shroud` `necras_call` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-6ace325868"></a>`$.*` | object | 20 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-a7ea5a4fc4"></a>`$.*.kind` | string | 20 | `attack`×4 `skill`×12 `power`×4 | （待补） |
| <a id="u-4651f066f4"></a>`$.*.layers` | array | 20 | 长度 2–6（共 60 项） | （待补） |
| <a id="u-1bdd61a21d"></a>`$.*.layers[]` | array | 60 | 长度 2–5（共 239 项） | （待补） |
| <a id="u-61771d8046"></a>`$.*.layers[][]` | string×60 number×123 object×56 | 239 | 例：`art/necras_1` `43` `37`（不同值 >40）；范围 -8–190；1–6 个键 | （待补） |
| <a id="u-678eced5b7"></a>`$.*.layers[][].halo` | number | 21 | `0.6`×2 `0.8`×6 `0.5`×1 `1.2`×5 `0.7`×2 `1.4`×1 `1`×3 `0.9`×1 | （待补） |
| <a id="u-f05693986d"></a>`$.*.layers[][].tone` | string | 9 | `ghost`×2 `black`×7 | （待补） |
| <a id="u-f12f93e8dd"></a>`$.*.layers[][].dye` | number | 5 | `0.6`×4 `0.7`×1 | （待补） |
| <a id="u-f3f156a7c2"></a>`$.*.layers[][].count` | number | 11 | `60`×4 `50`×2 `40`×2 `30`×2 `110`×1 | （待补） |
| <a id="u-6ce36139c8"></a>`$.*.layers[][].color` | string | 19 | `violet`×14 `red`×1 `orange`×2 `gold`×1 `white`×1 | （待补） |
| <a id="u-f4bf41c686"></a>`$.*.layers[][].alpha` | number | 5 | `0.85`×1 `0.8`×3 `0.9`×1 | （待补） |
| <a id="u-bd0bb65065"></a>`$.*.layers[][].x` | number | 6 | `72`×1 `46`×1 `50`×3 `60`×1 | （待补） |
| <a id="u-771d9b5f6d"></a>`$.*.layers[][].y` | number | 11 | `58`×1 `30`×1 `32`×3 `34`×3 `60`×1 `28`×1 `14`×1 | （待补） |
| <a id="u-6fe293f133"></a>`$.*.layers[][].sizes` | array | 2 | 长度 2–4（共 6 项） | （待补） |
| <a id="u-c0745f8dba"></a>`$.*.layers[][].sizes[]` | number | 6 | `16`×1 `26`×1 `22`×1 `36`×1 `50`×1 `64`×1 | （待补） |
| <a id="u-e326819464"></a>`$.*.layers[][].flat` | number | 1 | `0.3`×1 | （待补） |
| <a id="u-08822325a3"></a>`$.*.layers[][].angle` | number | 4 | `20`×1 `12`×1 `90`×2 | （待补） |
| <a id="u-7844517941"></a>`$.*.layers[][].thick` | number | 4 | `3`×1 `4`×1 `5`×2 | （待补） |
| <a id="u-8eee918217"></a>`$.*.layers[][].flip` | number | 4 | `1`×4 | （待补） |
| <a id="u-7c3758435a"></a>`$.*.layers[][].arms` | number | 1 | `10`×1 | （待补） |
| <a id="u-5b725767bb"></a>`$.*.layers[][].size` | number | 5 | `70`×1 `24`×2 `36`×1 `20`×1 | （待补） |
| <a id="u-77e1f938e8"></a>`$.*.layers[][].gain` | number | 4 | `1.3`×1 `1.2`×1 `1.6`×1 `1.35`×1 | （待补） |
| <a id="u-d4807ca424"></a>`$.*.layers[][].power` | number | 4 | `0.4`×1 `0.6`×1 `0.5`×1 `0.7`×1 | （待补） |
| <a id="u-6ae827623a"></a>`$.*.layers[][].bend` | number | 1 | `16`×1 | （待补） |
| <a id="u-380ddc348b"></a>`$.*.layers[][].turn` | number | 1 | `-24`×1 | （待补） |
| <a id="u-1935d787da"></a>`$.*.layers[][].near` | number | 1 | `24`×1 | （待补） |
| <a id="u-d2f50322cf"></a>`$.*.layers[][].glyph` | number | 3 | `0.85`×1 `0.7`×1 `0.8`×1 | （待补） |
| <a id="u-5d2567bd31"></a>`$.*.layers[][].large` | number | 1 | `6`×1 | （待补） |
| <a id="u-f27ad50aa9"></a>`$.*.layers[][].inner` | number | 1 | `8`×1 | （待补） |

### `design/cards/recipes/sbell.json` <a id="f-4ff740dc68"></a>

> （小结待补）

- 类型 json · 23 行 · 4,369 字节 · blob `c6661793a7` · 解析：JSON.parse + 结构推断 · 索引单元 35

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-a46940fedd"></a>L1–23 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-bc47246323"></a>`$` | object | 1 | 映射表，键例：`sbell_ring` `sbell_curtain` `sbell_fall` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-77c980a50d"></a>`$.*` | object | 21 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-7b1c4b563d"></a>`$.*.kind` | string | 21 | `attack`×5 `skill`×11 `power`×5 | （待补） |
| <a id="u-4659756716"></a>`$.*.layers` | array | 21 | 长度 2–4（共 65 项） | （待补） |
| <a id="u-d6e7204094"></a>`$.*.layers[]` | array | 65 | 长度 2–5（共 223 项） | （待补） |
| <a id="u-f9e23f3a2a"></a>`$.*.layers[][]` | string×65 object×56 number×102 | 223 | 例：`fx:rings` `art/sbell_1` `73`（不同值 >40）；范围 9–104；1–6 个键 | （待补） |
| <a id="u-57a1c7cf18"></a>`$.*.layers[][].x` | number | 4 | `50`×3 `62`×1 | （待补） |
| <a id="u-e854b90913"></a>`$.*.layers[][].y` | number | 10 | `36`×1 `32`×2 `40`×3 `62`×1 `34`×2 `24`×1 | （待补） |
| <a id="u-1d1a0c8990"></a>`$.*.layers[][].sizes` | array | 4 | 长度 2–3（共 11 项） | （待补） |
| <a id="u-aa53a3c477"></a>`$.*.layers[][].sizes[]` | number | 11 | `26`×2 `40`×2 `56`×1 `30`×2 `44`×2 `58`×1 `14`×1 | （待补） |
| <a id="u-2c7dc94163"></a>`$.*.layers[][].color` | string | 13 | `orange`×2 `white`×5 `cyan`×4 `gold`×2 | （待补） |
| <a id="u-9de45b9e84"></a>`$.*.layers[][].halo` | number | 10 | `1`×4 `0.5`×2 `0.8`×1 `0.9`×1 `0.7`×1 `0.6`×1 | （待补） |
| <a id="u-60c4cd512d"></a>`$.*.layers[][].count` | number | 21 | `50`×2 `200`×2 `90`×3 `70`×2 `40`×2 `30`×1 `260`×1 `4`×1 `80`×3 `120`×1 `60`×2 `130`×1 | （待补） |
| <a id="u-1e8fd43cb6"></a>`$.*.layers[][].blur` | number | 5 | `4`×1 `2.5`×1 `3`×2 `1.2`×1 | （待补） |
| <a id="u-cb142f2617"></a>`$.*.layers[][].large` | number | 3 | `7`×1 `9`×1 `10`×1 | （待补） |
| <a id="u-cdd7c8fa50"></a>`$.*.layers[][].angle` | number | 4 | `80`×1 `42`×1 `48`×1 `60`×1 | （待补） |
| <a id="u-2888d3b246"></a>`$.*.layers[][].thick` | number | 7 | `3`×1 `4`×2 `5`×4 | （待补） |
| <a id="u-ce6d88227b"></a>`$.*.layers[][].near` | number | 1 | `26`×1 | （待补） |
| <a id="u-96ee92e33b"></a>`$.*.layers[][].power` | number | 5 | `0.6`×1 `0.35`×1 `0.4`×1 `0.8`×1 `0.9`×1 | （待补） |
| <a id="u-002723d6ca"></a>`$.*.layers[][].glyph` | number | 3 | `0.7`×1 `0.95`×1 `0.75`×1 | （待补） |
| <a id="u-39f0b00098"></a>`$.*.layers[][].gain` | number | 3 | `1.4`×1 `1.2`×1 `1.25`×1 | （待补） |
| <a id="u-afb92b074b"></a>`$.*.layers[][].tone` | string | 4 | `ice`×4 | （待补） |
| <a id="u-650ca9e645"></a>`$.*.layers[][].alpha` | number | 1 | `0.5`×1 | （待补） |
| <a id="u-52389aebe7"></a>`$.*.layers[][].size` | number | 6 | `60`×1 `15`×1 `36`×2 `90`×1 `24`×1 | （待补） |
| <a id="u-22b8cb2eaf"></a>`$.*.layers[][].spots` | array | 1 | 长度 4 | （待补） |
| <a id="u-cafb57900b"></a>`$.*.layers[][].spots[]` | array | 4 | 长度 2（共 8 项） | （待补） |
| <a id="u-36a01eba47"></a>`$.*.layers[][].spots[][]` | number | 8 | `10`×1 `70`×1 `88`×1 `74`×1 `30`×1 `90`×1 `72`×1 `92`×1 | （待补） |
| <a id="u-5d5d8e9052"></a>`$.*.layers[][].flat` | number | 1 | `0.3`×1 | （待补） |
| <a id="u-c19b7339ed"></a>`$.*.layers[][].bend` | number | 1 | `4`×1 | （待补） |
| <a id="u-cd63cf9bbd"></a>`$.*.layers[][].bottom` | number | 1 | `40`×1 | （待补） |
| <a id="u-c5fb449744"></a>`$.*.layers[][].dye` | number | 3 | `0.6`×2 `0.62`×1 | （待补） |
| <a id="u-77b3edf7be"></a>`$.*.layers[][].arms` | number | 1 | `12`×1 | （待补） |
| <a id="u-4ccdc0e6f8"></a>`$.*.layers[][].keep` | string | 1 | `middle`×1 | （待补） |
| <a id="u-4f3a5c02e6"></a>`$.*.layers[][].turn` | number | 1 | `-18`×1 | （待补） |

### `design/cards/recipes/surtr.json` <a id="f-6ac6622cd8"></a>

> （小结待补）

- 类型 json · 23 行 · 3,835 字节 · blob `2078a7e266` · 解析：JSON.parse + 结构推断 · 索引单元 27

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-9330a06563"></a>L1–23 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-0fdbcf781d"></a>`$` | object | 1 | 映射表，键例：`surtr_slash` `surtr_guard` `surtr_ember` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-b1dba8fb4d"></a>`$.*` | object | 21 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-2a50fc0b58"></a>`$.*.kind` | string | 21 | `attack`×7 `skill`×10 `power`×4 | （待补） |
| <a id="u-f1b3d13d02"></a>`$.*.layers` | array | 21 | 长度 1–4（共 50 项） | （待补） |
| <a id="u-a1fc15994e"></a>`$.*.layers[]` | array | 50 | 长度 2–5（共 177 项） | （待补） |
| <a id="u-7a381de428"></a>`$.*.layers[][]` | string×50 number×87 object×40 | 177 | 例：`pose/surtr_attack` `44` `8`（不同值 >40）；范围 -6–176；1–7 个键 | （待补） |
| <a id="u-af417ce5d7"></a>`$.*.layers[][].halo` | number | 12 | `0.7`×4 `0.8`×2 `0.9`×2 `1.3`×1 `1.2`×1 `1`×1 `0.6`×1 | （待补） |
| <a id="u-9d52310a9c"></a>`$.*.layers[][].angle` | number | 5 | `-24`×1 `32`×1 `4`×1 `-46`×1 `40`×1 | （待补） |
| <a id="u-dcaa53cab8"></a>`$.*.layers[][].x` | number | 5 | `54`×1 `50`×2 `56`×1 `72`×1 | （待补） |
| <a id="u-addb85364c"></a>`$.*.layers[][].y` | number | 10 | `44`×2 `32`×3 `36`×2 `92`×1 `34`×2 | （待补） |
| <a id="u-a4846b954b"></a>`$.*.layers[][].long` | number | 5 | `130`×1 `140`×1 `90`×1 `110`×2 | （待补） |
| <a id="u-ad68e2c732"></a>`$.*.layers[][].bend` | number | 5 | `36`×1 `6`×3 `4`×1 | （待补） |
| <a id="u-2802d52ef5"></a>`$.*.layers[][].thick` | number | 6 | `15`×1 `7`×1 `5`×1 `12`×1 `10`×2 | （待补） |
| <a id="u-8dc24d75b9"></a>`$.*.layers[][].color` | string | 19 | `orange`×18 `white`×1 | （待补） |
| <a id="u-de38e59ec1"></a>`$.*.layers[][].count` | number | 12 | `60`×3 `130`×1 `50`×1 `40`×3 `100`×2 `30`×1 `70`×1 | （待补） |
| <a id="u-fb20ce3ba8"></a>`$.*.layers[][].blur` | number | 2 | `5`×1 `2`×1 | （待补） |
| <a id="u-49abdeecb4"></a>`$.*.layers[][].large` | number | 3 | `7`×3 | （待补） |
| <a id="u-30f072e151"></a>`$.*.layers[][].tone` | string | 6 | `black`×2 `fire`×2 `mono`×1 `red`×1 | （待补） |
| <a id="u-9748c02ef5"></a>`$.*.layers[][].dye` | number | 4 | `0.7`×1 `0.8`×1 `0.6`×1 `0.75`×1 | （待补） |
| <a id="u-35abc43b14"></a>`$.*.layers[][].arms` | number | 1 | `10`×1 | （待补） |
| <a id="u-3b321effd2"></a>`$.*.layers[][].size` | number | 4 | `56`×1 `22`×1 `60`×1 `44`×1 | （待补） |
| <a id="u-6344fee794"></a>`$.*.layers[][].power` | number | 3 | `0.5`×1 `0.8`×2 | （待补） |
| <a id="u-ca63785d0b"></a>`$.*.layers[][].top` | number | 1 | `40`×1 | （待补） |
| <a id="u-2da210cae8"></a>`$.*.layers[][].alpha` | number | 2 | `0.6`×1 `0.75`×1 | （待补） |
| <a id="u-c67c354148"></a>`$.*.layers[][].turn` | number | 2 | `8`×1 `-20`×1 | （待补） |
| <a id="u-b583fd5325"></a>`$.*.layers[][].glyph` | number | 3 | `0.75`×1 `0.8`×2 | （待补） |

### `design/cards/recipes/texas.json` <a id="f-acf08d2834"></a>

> （小结待补）

- 类型 json · 26 行 · 4,382 字节 · blob `8fb1b7a53a` · 解析：JSON.parse + 结构推断 · 索引单元 30

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-5dd3952cef"></a>L1–26 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-0d96c6af70"></a>`$` | object | 1 | 映射表，键例：`texas_cut` `texas_step` `texas_swap` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-061a9d5f25"></a>`$.*` | object | 24 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-62ab3a96f0"></a>`$.*.kind` | string | 24 | `attack`×7 `skill`×12 `power`×5 | （待补） |
| <a id="u-6725dcf2c0"></a>`$.*.layers` | array | 24 | 长度 1–4（共 57 项） | （待补） |
| <a id="u-09a9dc7325"></a>`$.*.layers[]` | array | 57 | 长度 2–5（共 223 项） | （待补） |
| <a id="u-9f10581e82"></a>`$.*.layers[][]` | string×57 number×117 object×49 | 223 | 例：`images/33_i02` `50` `46`（不同值 >40）；范围 -4–176；1–7 个键 | （待补） |
| <a id="u-4792c93658"></a>`$.*.layers[][].angle` | number | 11 | `0`×3 `82`×1 `36`×1 `-16`×1 `90`×1 `-10`×1 `-12`×2 `84`×1 | （待补） |
| <a id="u-9fa6dd529b"></a>`$.*.layers[][].count` | number | 11 | `60`×3 `110`×2 `10`×1 `40`×1 `50`×1 `30`×1 `8`×1 `150`×1 | （待补） |
| <a id="u-a59cc0f963"></a>`$.*.layers[][].color` | string | 13 | `cyan`×2 `blue`×4 `orange`×2 `red`×4 `gold`×1 | （待补） |
| <a id="u-cd3731e56f"></a>`$.*.layers[][].thick` | number | 10 | `3`×1 `6`×2 `7`×4 `4`×3 | （待补） |
| <a id="u-16a6ae7961"></a>`$.*.layers[][].alpha` | number | 2 | `0.5`×1 `0.75`×1 | （待补） |
| <a id="u-93501b4c0b"></a>`$.*.layers[][].streak` | number | 2 | `120`×1 `40`×1 | （待补） |
| <a id="u-0ddd4fdf21"></a>`$.*.layers[][].halo` | number | 16 | `0.8`×9 `0.9`×1 `1.2`×1 `0.5`×1 `0.4`×2 `0.7`×1 `0.6`×1 | （待补） |
| <a id="u-977965920a"></a>`$.*.layers[][].blur` | number | 3 | `3`×2 `1.5`×1 | （待补） |
| <a id="u-dc7e094368"></a>`$.*.layers[][].gain` | number | 9 | `1.4`×2 `1.5`×4 `1.8`×1 `1.6`×1 `1.3`×1 | （待补） |
| <a id="u-19c89931b2"></a>`$.*.layers[][].glyph` | number | 3 | `0.8`×1 `0.7`×1 `0.75`×1 | （待补） |
| <a id="u-61a4de667d"></a>`$.*.layers[][].long` | number | 6 | `56`×1 `60`×1 `80`×1 `150`×2 `36`×1 | （待补） |
| <a id="u-d19e025373"></a>`$.*.layers[][].y` | number | 9 | `34`×1 `40`×1 `60`×2 `58`×1 `36`×1 `20`×1 `68`×1 `26`×1 | （待补） |
| <a id="u-5a4871d40a"></a>`$.*.layers[][].tone` | string | 2 | `red`×1 `shadow`×1 | （待补） |
| <a id="u-8e7c83f3a4"></a>`$.*.layers[][].dye` | number | 1 | `0.6`×1 | （待补） |
| <a id="u-a11d578aad"></a>`$.*.layers[][].x` | number | 2 | `66`×1 `78`×1 | （待补） |
| <a id="u-8c92acc145"></a>`$.*.layers[][].bend` | number | 5 | `0`×2 `60`×1 `50`×2 | （待补） |
| <a id="u-f195b51795"></a>`$.*.layers[][].sizes` | array | 1 | 长度 3 | （待补） |
| <a id="u-076e02ba7b"></a>`$.*.layers[][].sizes[]` | number | 3 | `18`×1 `30`×1 `44`×1 | （待补） |
| <a id="u-24de6af3e1"></a>`$.*.layers[][].flat` | number | 1 | `0.3`×1 | （待补） |
| <a id="u-4f4cc29ed9"></a>`$.*.layers[][].flip` | number | 2 | `1`×2 | （待补） |
| <a id="u-92a346979d"></a>`$.*.layers[][].size` | number | 1 | `16`×1 | （待补） |
| <a id="u-0106cb3e0f"></a>`$.*.layers[][].power` | number | 1 | `1`×1 | （待补） |
| <a id="u-68e016cce2"></a>`$.*.layers[][].near` | number | 1 | `26`×1 | （待补） |

### `design/cards/recipes/w.json` <a id="f-55e9c99ebb"></a>

> （小结待补）

- 类型 json · 23 行 · 3,521 字节 · blob `5dc698ebf4` · 解析：JSON.parse + 结构推断 · 索引单元 26

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-7ee9384c36"></a>L1–23 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-4737c90e6f"></a>`$` | object | 1 | 映射表，键例：`w_grenade` `w_ambush` `w_jack` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-5c3519eee1"></a>`$.*` | object | 21 | 2 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-4f5cb550e1"></a>`$.*.kind` | string | 21 | `attack`×4 `skill`×13 `power`×4 | （待补） |
| <a id="u-1270a6a4ef"></a>`$.*.layers` | array | 21 | 长度 1–5（共 48 项） | （待补） |
| <a id="u-acfb5e21ec"></a>`$.*.layers[]` | array | 48 | 长度 2–5（共 185 项） | （待补） |
| <a id="u-6b0311a92c"></a>`$.*.layers[][]` | string×48 number×99 object×38 | 185 | 例：`art/w_2` `87` `64`（不同值 >40）；范围 8–104；1–7 个键 | （待补） |
| <a id="u-0024141a04"></a>`$.*.layers[][].halo` | number | 19 | `0.8`×3 `0.7`×4 `1`×7 `0.5`×1 `0.9`×2 `1.1`×2 | （待补） |
| <a id="u-966abbff6f"></a>`$.*.layers[][].angle` | number | 5 | `-40`×1 `18`×1 `16`×1 `-10`×1 `0`×1 | （待补） |
| <a id="u-eaf326499c"></a>`$.*.layers[][].count` | number | 7 | `30`×2 `40`×3 `50`×2 | （待补） |
| <a id="u-725d5292e2"></a>`$.*.layers[][].color` | string | 15 | `orange`×4 `red`×9 `blue`×1 `white`×1 | （待补） |
| <a id="u-f35cc1e13b"></a>`$.*.layers[][].near` | number | 2 | `26`×1 `20`×1 | （待补） |
| <a id="u-1bd6708c41"></a>`$.*.layers[][].glyph` | number | 3 | `0.85`×2 `0.9`×1 | （待补） |
| <a id="u-988278424a"></a>`$.*.layers[][].y` | number | 11 | `30`×2 `36`×2 `32`×3 `46`×1 `34`×1 `42`×1 `80`×1 | （待补） |
| <a id="u-dce81baaf8"></a>`$.*.layers[][].bend` | number | 3 | `20`×1 `6`×1 `-6`×1 | （待补） |
| <a id="u-133bfee135"></a>`$.*.layers[][].thick` | number | 7 | `3`×3 `4`×4 | （待补） |
| <a id="u-ecd33d4d65"></a>`$.*.layers[][].x` | number | 4 | `54`×1 `60`×1 `28`×1 `84`×1 | （待补） |
| <a id="u-37f35ee01c"></a>`$.*.layers[][].sizes` | array | 4 | 长度 1–4（共 10 项） | （待补） |
| <a id="u-5194921616"></a>`$.*.layers[][].sizes[]` | number | 10 | `12`×1 `36`×1 `42`×1 `20`×1 `34`×1 `48`×1 `18`×1 `32`×1 `46`×1 `60`×1 | （待补） |
| <a id="u-1f0931249c"></a>`$.*.layers[][].size` | number | 1 | `18`×1 | （待补） |
| <a id="u-8ea935ff1a"></a>`$.*.layers[][].power` | number | 3 | `0.9`×1 `0.5`×1 `0.7`×1 | （待补） |
| <a id="u-1fccf8d984"></a>`$.*.layers[][].long` | number | 2 | `70`×1 `50`×1 | （待补） |
| <a id="u-fce17b68c9"></a>`$.*.layers[][].blur` | number | 1 | `2`×1 | （待补） |
| <a id="u-8a846c3305"></a>`$.*.layers[][].flip` | number | 1 | `1`×1 | （待补） |
| <a id="u-4e1089e885"></a>`$.*.layers[][].turn` | number | 4 | `20`×1 `-30`×1 `50`×1 `80`×1 | （待补） |
| <a id="u-719a1f3a9a"></a>`$.*.layers[][].inner` | number | 2 | `30`×1 `36`×1 | （待补） |

### `design/icons/README.md` <a id="f-c9ec7623fb"></a>

> （小结待补）

- 类型 markdown · 13 行 · 894 字节 · blob `f6916fb15a` · 解析：Markdown 标题 · 索引单元 1
- 引用：[`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b)、[`design/icons/bake.py`](06-design-code.md#f-941d577f67)、[`design/icons/chips.py`](06-design-code.md#f-d392585357)、[`design/icons/icons.json`](#f-63c356f954)、[`design/icons/mask.json`](#f-ebb5c3db44)、[`design/units/still.mjs`](06-design-code.md#f-778af1707a)

- <a id="u-5aa6dc6bde"></a>L1–13 `# 收藏品、分队、芯片图标`

### `design/icons/icons.json` <a id="f-63c356f954"></a>

> （小结待补）

- 类型 json · 143 行 · 4,710 字节 · blob `4b8473301a` · 解析：JSON.parse + 结构推断 · 索引单元 27
- 被引用：[`design/icons/README.md`](#f-c9ec7623fb)、[`design/icons/bake.py`](06-design-code.md#f-941d577f67)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-978f3d7e9c"></a>L1–143 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-14508ceef4"></a>`$` | object | 1 | 3 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-3b54927a1e"></a>`$.relics` | object | 1 | 映射表，键例：`whetstone` `windbell` `domino` | （待补） |
| <a id="u-fa5e21cfef"></a>`$.relics.*` | string | 114 | 例：`rogue_3_relic_fight_8` `rogue_3_relic_res_9` `model/domino`（不同值 >40） | （待补） |
| <a id="u-ceecb18c5f"></a>`$.bands` | object | 1 | 15 个键 | （待补） |
| <a id="u-3a779096b4"></a>`$.bands.command` | string | 1 | `rogue_1_band_1`×1 | （待补） |
| <a id="u-b9efd18a8c"></a>`$.bands.logistics` | string | 1 | `rogue_1_band_3`×1 | （待补） |
| <a id="u-33c2f4665f"></a>`$.bands.mind` | string | 1 | `rogue_2_band_11`×1 | （待补） |
| <a id="u-2efdeca0ca"></a>`$.bands.spearhead` | string | 1 | `rogue_1_band_4`×1 | （待补） |
| <a id="u-f49a5fd7da"></a>`$.bands.assault` | string | 1 | `rogue_1_band_5`×1 | （待补） |
| <a id="u-a957bae721"></a>`$.bands.fortress` | string | 1 | `rogue_1_band_6`×1 | （待补） |
| <a id="u-0aaa406f57"></a>`$.bands.ranged` | string | 1 | `rogue_1_band_7`×1 | （待补） |
| <a id="u-e22320a402"></a>`$.bands.ruin` | string | 1 | `rogue_1_band_8`×1 | （待补） |
| <a id="u-cad8d9d760"></a>`$.bands.research` | string | 1 | `rogue_1_band_9`×1 | （待补） |
| <a id="u-6de1129123"></a>`$.bands.swarm` | string | 1 | `rogue_1_band_2`×1 | （待补） |
| <a id="u-c40b9d0741"></a>`$.bands.summit` | string | 1 | `rogue_1_band_10`×1 | （待补） |
| <a id="u-872c4c84e7"></a>`$.bands.salvage` | string | 1 | `rogue_2_band_15`×1 | （待补） |
| <a id="u-693d5a06d8"></a>`$.bands.people` | string | 1 | `rogue_2_band_19`×1 | （待补） |
| <a id="u-1b56dee7da"></a>`$.bands.whim` | string | 1 | `rogue_4_band_22`×1 | （待补） |
| <a id="u-60d1599395"></a>`$.bands.hunt` | string | 1 | `rogue_3_band_11`×1 | （待补） |
| <a id="u-46175ea096"></a>`$.touch` | object | 1 | 6 个键 | （待补） |
| <a id="u-c02204c3d9"></a>`$.touch.umbrella` | string | 1 | `red`×1 | （待补） |
| <a id="u-d59e81be10"></a>`$.touch.ribbon` | string | 1 | `black`×1 | （待补） |
| <a id="u-ba8645e69f"></a>`$.touch.rubber_glove` | string | 1 | `yellow`×1 | （待补） |
| <a id="u-f2e71ee118"></a>`$.touch.joker` | string | 1 | `slash`×1 | （待补） |
| <a id="u-ce533c6112"></a>`$.touch.record` | string | 1 | `scratch`×1 | （待补） |
| <a id="u-1f75248760"></a>`$.touch.fifth` | string | 1 | `circle`×1 | （待补） |

### `design/icons/mask.json` <a id="f-ebb5c3db44"></a>

> （小结待补）

- 类型 json · 21 行 · 875 字节 · blob `bb3d3907e9` · 解析：JSON.parse + 结构推断 · 索引单元 13
- 被引用：[`design/icons/README.md`](#f-c9ec7623fb)、[`design/icons/bake.py`](06-design-code.md#f-941d577f67)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-291643edd4"></a>L1–21 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-12afc224c0"></a>`$` | object | 1 | 2 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-ccea7e0c15"></a>`$.mask_oni` | object | 1 | 2 个键 | （待补） |
| <a id="u-1e6ee0d2de"></a>`$.mask_oni.from` | string | 1 | `art/hoshiguma_nian.png`×1 | （待补） |
| <a id="u-1e891004c0"></a>`$.mask_oni.outline` | array | 1 | 长度 24 | （待补） |
| <a id="u-73b813354b"></a>`$.mask_oni.outline[]` | array | 24 | 长度 2（共 48 项） | （待补） |
| <a id="u-a7e918625b"></a>`$.mask_oni.outline[][]` | number | 48 | 例：`47.9` `40.2` `48.3`（不同值 >40）；范围 40.2–54.6 | （待补） |
| <a id="u-98a5bfbb44"></a>`$.mask_gas` | object | 1 | 3 个键 | （待补） |
| <a id="u-36f47316e6"></a>`$.mask_gas.from` | string | 1 | `pose/chief.png`×1 | （待补） |
| <a id="u-3b8eb12d02"></a>`$.mask_gas.trim` | boolean | 1 | `true`×1 | （待补） |
| <a id="u-c2a9d65029"></a>`$.mask_gas.outline` | array | 1 | 长度 28 | （待补） |
| <a id="u-8eaf0eb5c5"></a>`$.mask_gas.outline[]` | array | 28 | 长度 2（共 56 项） | （待补） |
| <a id="u-4913c65659"></a>`$.mask_gas.outline[][]` | number | 56 | 例：`58` `23` `61`（不同值 >40）；范围 23–85.3 | （待补） |

### `design/props/README.md` <a id="f-5a6c6b68f2"></a>

> （小结待补）

- 类型 markdown · 22 行 · 1,318 字节 · blob `0c84a771a8` · 解析：Markdown 标题 · 索引单元 2
- 引用：[`design/icons/bake.py`](06-design-code.md#f-941d577f67)、[`design/props/bake.py`](06-design-code.md#f-4b0f279e09)、[`design/props/furniture.js`](06-design-code.md#f-5f802f1cd2)、[`design/props/gear.js`](06-design-code.md#f-6fa7152dff)、[`design/props/keepsakes.js`](06-design-code.md#f-689a888eaa)、[`design/props/kit.js`](06-design-code.md#f-2687ab19b3)、[`design/props/official.json`](#f-7b9e1f3a8a)、[`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4)、[`design/props/rooms-a.js`](06-design-code.md#f-c56615c310)、[`design/props/rooms-b.js`](06-design-code.md#f-a2f8e5b5f8)、[`design/props/rooms-c.js`](06-design-code.md#f-1d591464a8)、[`design/props/shadow.py`](06-design-code.md#f-52a2cccf63)、[`design/props/sheet.py`](06-design-code.md#f-9c23037375)、[`design/props/trinkets.js`](06-design-code.md#f-f34c8c6b53)

- <a id="u-9cc706c2e1"></a>L1–22 `# 物件和自建的收藏品`
  - <a id="u-96becc8e1c"></a>L10–22 `## 重做`

### `design/props/official.json` <a id="f-7b9e1f3a8a"></a>

> （小结待补）

- 类型 json · 9 行 · 238 字节 · blob `226b951bdf` · 解析：JSON.parse + 结构推断 · 索引单元 9
- 被引用：[`NOTICE.md`](10-deploy-meta.md#f-392074a183)、[`design/props/README.md`](#f-5a6c6b68f2)、[`design/props/bake.py`](06-design-code.md#f-4b0f279e09)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-93dd7eaaa2"></a>L1–9 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-6b7486f438"></a>`$` | object | 1 | 7 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-1fbcdbca1b"></a>`$.dagger` | string | 1 | `rogue_1_relic_m10`×1 | （待补） |
| <a id="u-7dd2145f65"></a>`$.lamp` | string | 1 | `rogue_1_relic_a42`×1 | （待补） |
| <a id="u-9e065dc77c"></a>`$.backpack` | string | 1 | `rogue_3_relic_fight_34`×1 | （待补） |
| <a id="u-4127cb05c3"></a>`$.umbrella` | string | 1 | `rogue_1_relic_q34`×1 | （待补） |
| <a id="u-db7f81f816"></a>`$.badge` | string | 1 | `rogue_1_relic_c06`×1 | （待补） |
| <a id="u-5d5f3f55ca"></a>`$.dessert` | string | 1 | `rogue_1_relic_a39`×1 | （待补） |
| <a id="u-fd254cc019"></a>`$.pen` | string | 1 | `rogue_1_relic_n05`×1 | （待补） |

### `design/scenes/bosses.json` <a id="f-da2966d367"></a>

> （小结待补）

- 类型 json · 8 行 · 263 字节 · blob `9ff5746735` · 解析：JSON.parse + 结构推断 · 索引单元 8
- 被引用：[`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-1b4f405880"></a>L1–8 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-4b360080e6"></a>`$` | object | 1 | 6 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-d8983ceb97"></a>`$.skullshatterer` | string | 1 | `Avg_char_1500_skulsr.png`×1 | （待补） |
| <a id="u-c007a75b16"></a>`$.crownslayer` | string | 1 | `Avg_char_1502_crowns.png`×1 | （待补） |
| <a id="u-90b4d3b0b6"></a>`$.frostnova` | string | 1 | `Avg_char_1505_frstar_1.png`×1 | （待补） |
| <a id="u-cc7f9093ae"></a>`$.patriot` | string | 1 | `Avg_avg_npc_025_1.png`×1 | （待补） |
| <a id="u-670db52ad4"></a>`$.talulah` | string | 1 | `立绘_塔露拉_1.png`×1 | （待补） |
| <a id="u-1f9209e665"></a>`$.blacksnake` | string | 1 | `Avg_avg_npc_415_1-1$1.png`×1 | （待补） |

### `design/scenes/fields.json` <a id="f-6bc40b46e2"></a>

> （小结待补）

- 类型 json · 14 行 · 938 字节 · blob `17391b35b8` · 解析：JSON.parse + 结构推断 · 索引单元 50
- 被引用：[`design/scenes/field.py`](06-design-code.md#f-191dedd559)、[`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-f75c01d70c"></a>L1–14 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-2965701181"></a>`$` | object | 1 | 12 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-b53b6412a6"></a>`$."1-1"` | object | 1 | 3 个键 | （待补） |
| <a id="u-e6acc7aa6e"></a>`$."1-1".from` | string | 1 | `bg_cher_1`×1 | （待补） |
| <a id="u-12a95fca92"></a>`$."1-1".horizon` | number | 1 | `0.7`×1 | （待补） |
| <a id="u-c3503dc82e"></a>`$."1-1".tone` | string | 1 | `#6b2426`×1 | （待补） |
| <a id="u-c4c1e02ae7"></a>`$."1-2"` | object | 1 | 3 个键 | （待补） |
| <a id="u-b6fbc39454"></a>`$."1-2".from` | string | 1 | `bg_ruins_2`×1 | （待补） |
| <a id="u-a98ede893b"></a>`$."1-2".horizon` | number | 1 | `0.66`×1 | （待补） |
| <a id="u-387e5c2bb2"></a>`$."1-2".tone` | string | 1 | `#6b2426`×1 | （待补） |
| <a id="u-4968dd157d"></a>`$."2-1"` | object | 1 | 3 个键 | （待补） |
| <a id="u-a6f8573858"></a>`$."2-1".from` | string | 1 | `40_g2_glacier`×1 | （待补） |
| <a id="u-dcf06458f7"></a>`$."2-1".horizon` | number | 1 | `0.53`×1 | （待补） |
| <a id="u-524298416b"></a>`$."2-1".tone` | string | 1 | `#2f6690`×1 | （待补） |
| <a id="u-bc14d7d6df"></a>`$."2-2"` | object | 1 | 3 个键 | （待补） |
| <a id="u-d477410aff"></a>`$."2-2".from` | string | 1 | `bg_snowconutry_2`×1 | （待补） |
| <a id="u-a85e659c60"></a>`$."2-2".horizon` | number | 1 | `0.5`×1 | （待补） |
| <a id="u-40b4a646c8"></a>`$."2-2".tone` | string | 1 | `#2f6690`×1 | （待补） |
| <a id="u-abb2c08a21"></a>`$."3-1"` | object | 1 | 3 个键 | （待补） |
| <a id="u-0b00d9616f"></a>`$."3-1".from` | string | 1 | `bg_topout`×1 | （待补） |
| <a id="u-32eea544a9"></a>`$."3-1".horizon` | number | 1 | `0.62`×1 | （待补） |
| <a id="u-930bc39137"></a>`$."3-1".tone` | string | 1 | `#80512e`×1 | （待补） |
| <a id="u-83c2a63c8a"></a>`$."3-2"` | object | 1 | 3 个键 | （待补） |
| <a id="u-f99ad92cbd"></a>`$."3-2".from` | string | 1 | `bg_top`×1 | （待补） |
| <a id="u-b9aab4ba63"></a>`$."3-2".horizon` | number | 1 | `0.55`×1 | （待补） |
| <a id="u-378a46b375"></a>`$."3-2".tone` | string | 1 | `#80512e`×1 | （待补） |
| <a id="u-ff6826bba3"></a>`$."boss-skullshatterer"` | object | 1 | 3 个键 | （待补） |
| <a id="u-e867857bd0"></a>`$."boss-skullshatterer".from` | string | 1 | `bg_cher_10`×1 | （待补） |
| <a id="u-20dec63fa6"></a>`$."boss-skullshatterer".horizon` | number | 1 | `0.7`×1 | （待补） |
| <a id="u-829fa3bb04"></a>`$."boss-skullshatterer".tone` | string | 1 | `#a03a1c`×1 | （待补） |
| <a id="u-d9aeb73005"></a>`$."boss-crownslayer"` | object | 1 | 3 个键 | （待补） |
| <a id="u-0c1b26a0a3"></a>`$."boss-crownslayer".from` | string | 1 | `bg_cher_5`×1 | （待补） |
| <a id="u-e74ca90fe9"></a>`$."boss-crownslayer".horizon` | number | 1 | `0.62`×1 | （待补） |
| <a id="u-8646731a7a"></a>`$."boss-crownslayer".tone` | string | 1 | `#5f2b30`×1 | （待补） |
| <a id="u-4330d7e9a8"></a>`$."boss-frostnova"` | object | 1 | 3 个键 | （待补） |
| <a id="u-a019b71525"></a>`$."boss-frostnova".from` | string | 1 | `42_g12_snowfield`×1 | （待补） |
| <a id="u-f2ad0d9aed"></a>`$."boss-frostnova".horizon` | number | 1 | `0.42`×1 | （待补） |
| <a id="u-899f9c65f7"></a>`$."boss-frostnova".tone` | string | 1 | `#3a7fb8`×1 | （待补） |
| <a id="u-04c9715422"></a>`$."boss-patriot"` | object | 1 | 3 个键 | （待补） |
| <a id="u-b2dc33f82e"></a>`$."boss-patriot".from` | string | 1 | `bg_battlefield`×1 | （待补） |
| <a id="u-ef34721046"></a>`$."boss-patriot".horizon` | number | 1 | `0.52`×1 | （待补） |
| <a id="u-9df2dd4fb5"></a>`$."boss-patriot".tone` | string | 1 | `#41597a`×1 | （待补） |
| <a id="u-32cb59e112"></a>`$."boss-talulah"` | object | 1 | 3 个键 | （待补） |
| <a id="u-77dd381d6f"></a>`$."boss-talulah".from` | string | 1 | `bg_topburning`×1 | （待补） |
| <a id="u-c0d84b0d03"></a>`$."boss-talulah".horizon` | number | 1 | `0.55`×1 | （待补） |
| <a id="u-5757d227d8"></a>`$."boss-talulah".tone` | string | 1 | `#b8431a`×1 | （待补） |
| <a id="u-a328a46314"></a>`$."boss-blacksnake"` | object | 1 | 3 个键 | （待补） |
| <a id="u-33dec578d8"></a>`$."boss-blacksnake".from` | string | 1 | `bg_topruins`×1 | （待补） |
| <a id="u-ad05713163"></a>`$."boss-blacksnake".horizon` | number | 1 | `0.55`×1 | （待补） |
| <a id="u-22645893cc"></a>`$."boss-blacksnake".tone` | string | 1 | `#5e2440`×1 | （待补） |

### `design/scenes/scenes.json` <a id="f-be198ba106"></a>

> （小结待补）

- 类型 json · 95 行 · 3,122 字节 · blob `b3792e8588` · 解析：JSON.parse + 结构推断 · 索引单元 20
- 被引用：[`design/scenes/bake.py`](06-design-code.md#f-d67dc63686)、[`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-df2381d1d1"></a>L1–95 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-73813045bb"></a>`$` | object | 1 | 3 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-c9f5708b31"></a>`$.scenes` | object | 1 | 映射表，键例：`archive` `engineer` `bar` | （待补） |
| <a id="u-72c95dcd14"></a>`$.scenes.*` | string | 34 | 例：`bg_warehouse` `36_ulkroom` `bg_bar_1`（不同值 34） | （待补） |
| <a id="u-ee122e73d1"></a>`$.rooms` | object | 1 | 映射表，键例：`pairs` `crates` `wheel` | （待补） |
| <a id="u-aafa3c1df1"></a>`$.rooms.*` | array | 47 | 长度 1–2（共 82 项） | （待补） |
| <a id="u-bd9aefae0d"></a>`$.rooms.*[]` | string | 82 | 例：`office` `archive` `engineer`（不同值 34） | （待补） |
| <a id="u-e7cf944179"></a>`$.places` | object | 1 | 6 个键 | （待补） |
| <a id="u-4d6be3eccd"></a>`$.places.shop` | array | 1 | 长度 2 | （待补） |
| <a id="u-674e146e35"></a>`$.places.shop[]` | string | 2 | `market`×1 `pawnshop`×1 | （待补） |
| <a id="u-3f4ecadd09"></a>`$.places.rest` | array | 1 | 长度 2 | （待补） |
| <a id="u-78851afa4b"></a>`$.places.rest[]` | string | 2 | `tent`×1 `lounge`×1 | （待补） |
| <a id="u-85d7aa267b"></a>`$.places.chest` | array | 1 | 长度 2 | （待补） |
| <a id="u-ee142b31dd"></a>`$.places.chest[]` | string | 2 | `ruins`×1 `archive`×1 | （待补） |
| <a id="u-54638aa845"></a>`$.places.pick` | array | 1 | 长度 2 | （待补） |
| <a id="u-e75b52596e"></a>`$.places.pick[]` | string | 2 | `office`×1 `training`×1 | （待补） |
| <a id="u-fc439f8ffa"></a>`$.places.win` | array | 1 | 长度 2 | （待补） |
| <a id="u-cf8007f07a"></a>`$.places.win[]` | string | 2 | `deck`×1 `lungmen`×1 | （待补） |
| <a id="u-b65cfd65b2"></a>`$.places.lose` | array | 1 | 长度 2 | （待补） |
| <a id="u-b59a1960f3"></a>`$.places.lose[]` | string | 2 | `ruins`×1 `cloister`×1 | （待补） |

### `design/units/README.md` <a id="f-68e9500b30"></a>

> （小结待补）

- 类型 markdown · 54 行 · 3,359 字节 · blob `2c633ddfd2` · 解析：Markdown 标题 · 索引单元 7
- 引用：[`design/units/bake.mjs`](06-design-code.md#f-56f39c379c)、[`design/units/encode.mjs`](06-design-code.md#f-aa39d868f6)、[`design/units/face.json`](#f-0e6bb6dab3)、[`design/units/face.py`](06-design-code.md#f-8fbac5b4bc)、[`design/units/faces.json`](#f-178ca0c435)、[`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b)、[`design/units/moves.json`](#f-9909ef3fb0)、[`design/units/roster.json`](#f-cce9ea1f3f)、[`design/units/still.mjs`](06-design-code.md#f-778af1707a)、[`design/units/texture.py`](06-design-code.md#f-6128f99536)

- <a id="u-4673f4b939"></a>L1–54 `# 远征小人`
  - <a id="u-c61ab3611c"></a>L5–10 `## 来源`
  - <a id="u-02b35c29fc"></a>L11–30 `## 加一个小人`
  - <a id="u-7881abb83b"></a>L31–39 `## 静态半身图`
  - <a id="u-0b966e221b"></a>L40–45 `## 动作对照怎么写`
  - <a id="u-c9a742767e"></a>L46–51 `## 为什么存骨骼，不存每帧的顶点`
  - <a id="u-699a250ab6"></a>L52–54 `## 文件格式`

### `design/units/face.json` <a id="f-0e6bb6dab3"></a>

> （小结待补）

- 类型 json · 19 行 · 809 字节 · blob `1b48ca429a` · 解析：JSON.parse + 结构推断 · 索引单元 33
- 被引用：[`design/units/README.md`](#f-68e9500b30)、[`design/units/face.py`](06-design-code.md#f-8fbac5b4bc)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-68ad43d39c"></a>L1–19 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-ad10d76a74"></a>`$` | object | 1 | 2 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-4288d6f340"></a>`$.whole` | array | 1 | 长度 8 | （待补） |
| <a id="u-29a40a8457"></a>`$.whole[]` | string | 8 | `enemy_1000_gopro`×1 `enemy_1007_slime`×1 `enemy_1016_diaman`×1 `enemy_1021_bslime`×1 `enemy_1041_lazerd`×1 `enemy_1067_snslime`×1 `token_10002_kalts_mon3tr`×1 `token_10030_mlyss_wtrman`×1 | （待补） |
| <a id="u-1faf06ced2"></a>`$.fix` | object | 1 | 11 个键 | （待补） |
| <a id="u-3ed094a6e4"></a>`$.fix.enemy_1012_dcross` | object | 1 | 1 个键 | （待补） |
| <a id="u-899a33605e"></a>`$.fix.enemy_1012_dcross.shift` | number | 1 | `0.06`×1 | （待补） |
| <a id="u-66727d31af"></a>`$.fix.enemy_1015_litamr` | object | 1 | 1 个键 | （待补） |
| <a id="u-3d1f31e51d"></a>`$.fix.enemy_1015_litamr.shift` | number | 1 | `-0.1`×1 | （待补） |
| <a id="u-1bb32a99fb"></a>`$.fix.enemy_1044_zomstr_2` | object | 1 | 1 个键 | （待补） |
| <a id="u-52105f1d0a"></a>`$.fix.enemy_1044_zomstr_2.shift` | number | 1 | `-0.1`×1 | （待补） |
| <a id="u-c8778732b5"></a>`$.fix.enemy_1072_dlancer` | object | 1 | 3 个键 | （待补） |
| <a id="u-98e78b95f0"></a>`$.fix.enemy_1072_dlancer.share` | number | 1 | `0.8`×1 | （待补） |
| <a id="u-2cf90b5bac"></a>`$.fix.enemy_1072_dlancer.drop` | number | 1 | `-0.16`×1 | （待补） |
| <a id="u-017e91449f"></a>`$.fix.enemy_1072_dlancer.shift` | number | 1 | `-0.04`×1 | （待补） |
| <a id="u-3645d4ff4c"></a>`$.fix.enemy_1074_dbskar_2` | object | 1 | 2 个键 | （待补） |
| <a id="u-2ca77cd560"></a>`$.fix.enemy_1074_dbskar_2.share` | number | 1 | `0.72`×1 | （待补） |
| <a id="u-cfcb2b1e3f"></a>`$.fix.enemy_1074_dbskar_2.drop` | number | 1 | `-0.08`×1 | （待补） |
| <a id="u-c02b889aaf"></a>`$.fix.enemy_1080_sotidp` | object | 1 | 2 个键 | （待补） |
| <a id="u-5a1e4466be"></a>`$.fix.enemy_1080_sotidp.share` | number | 1 | `0.7`×1 | （待补） |
| <a id="u-446a6d4c68"></a>`$.fix.enemy_1080_sotidp.shift` | number | 1 | `0.06`×1 | （待补） |
| <a id="u-8064ef7a28"></a>`$.fix.enemy_1081_sotisd_2` | object | 1 | 1 个键 | （待补） |
| <a id="u-b77c34021d"></a>`$.fix.enemy_1081_sotisd_2.share` | number | 1 | `0.95`×1 | （待补） |
| <a id="u-f9792f70a2"></a>`$.fix.enemy_1092_mdgint` | object | 1 | 1 个键 | （待补） |
| <a id="u-f0f2bac31d"></a>`$.fix.enemy_1092_mdgint.share` | number | 1 | `0.8`×1 | （待补） |
| <a id="u-b0292781fe"></a>`$.fix.enemy_1505_frstar` | object | 1 | 1 个键 | （待补） |
| <a id="u-0cc09fb2ad"></a>`$.fix.enemy_1505_frstar.shift` | number | 1 | `0.05`×1 | （待补） |
| <a id="u-715f0bcdc6"></a>`$.fix.enemy_1506_patrt` | object | 1 | 2 个键 | （待补） |
| <a id="u-0d8e124088"></a>`$.fix.enemy_1506_patrt.share` | number | 1 | `0.7`×1 | （待补） |
| <a id="u-454351348f"></a>`$.fix.enemy_1506_patrt.drop` | number | 1 | `-0.08`×1 | （待补） |
| <a id="u-5c3998e016"></a>`$.fix.token_10043_necras_skeltn` | object | 1 | 2 个键 | （待补） |
| <a id="u-84e066876e"></a>`$.fix.token_10043_necras_skeltn.share` | number | 1 | `0.75`×1 | （待补） |
| <a id="u-d6323bd285"></a>`$.fix.token_10043_necras_skeltn.drop` | number | 1 | `-0.05`×1 | （待补） |

### `design/units/faces.json` <a id="f-178ca0c435"></a>

> （小结待补）

- 类型 json · 52 行 · 5,098 字节 · blob `a4f8035253` · 解析：JSON.parse + 结构推断 · 索引单元 9
- 被引用：[`design/units/README.md`](#f-68e9500b30)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-e4fe2e2a78"></a>L1–52 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-923ae11e8b"></a>`$` | array | 1 | 长度 50 | ⚠️（代码已改，这段说明待核对）旧引擎（v1）生成的七份农庄存档样本，供升级测试使用。 |
| <a id="u-e168c1b42c"></a>`$[]` | object | 50 | 5–6 个键 | ⚠️（代码已改，这段说明待核对）一期的记录 `{number, tint, operators}`，对应前端一个「第 N 期」精选卡池以及图鉴里的一个分组。`app/catalog.js` 把它转成 `{ number, tint, cards }` 放进 `getCatalogPayload()` 的 `issues[]`，并以期号为键登记该期全部卡片 key，供 `getPoolKeys(series)` 和 `quoteKeysForSeries(series)` 查询。 |
| <a id="u-7f9ba8ea38"></a>`$[].out` | string | 50 | 例：`token_10002_kalts_mon3tr` `token_10030_mlyss_wtrman` `token_10043_necras_skeltn`（不同值 >40） | （待补） |
| <a id="u-ecd640fbfd"></a>`$[].id` | string | 50 | 例：`token_10002_kalts_mon3tr` `token_10030_mlyss_wtrman` `token_10043_necras_skeltn`（不同值 >40） | ⚠️（代码已改，这段说明待核对）干员 ID，形如 `char_<数字>_<代号>`，共 407 个不同值；每个 id 对应 2 条记录，只有 30 名 1~3 星干员仅有 `stage` 1 的 1 条。`art`、`printArt` 的文件名都由它加阶段号拼成。 |
| <a id="u-6b4e02e6b4"></a>`$[].clip` | string | 50 | `idle`×48 `idle2`×1 `idle3`×1 | （待补） |
| <a id="u-724d8599c2"></a>`$[].at` | number | 50 | `0`×50 | （待补） |
| <a id="u-2da636c35a"></a>`$[].scale` | number | 50 | `2.6`×50 | （待补） |
| <a id="u-9d100c8107"></a>`$[].flip` | boolean | 48 | `false`×3 `true`×45 | （待补） |

### `design/units/moves.json` <a id="f-9909ef3fb0"></a>

> （小结待补）

- 类型 json · 93 行 · 5,118 字节 · blob `3104c37937` · 解析：JSON.parse + 结构推断 · 索引单元 56
- 被引用：[`design/units/README.md`](#f-68e9500b30)、[`design/units/moves.mjs`](06-design-code.md#f-3645087bd9)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-93287786c3"></a>L1–93 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-47e62fb123"></a>`$` | object | 1 | 4 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-c1715752cf"></a>`$.rule` | object | 1 | 3 个键 | （待补） |
| <a id="u-7af2fef63b"></a>`$.rule.op` | object | 1 | 4 个键 | （待补） |
| <a id="u-0e0cd9ae4c"></a>`$.rule.op.idle` | string | 1 | `Idle`×1 | （待补） |
| <a id="u-a390f74e4a"></a>`$.rule.op.attack` | string | 1 | `Attack`×1 | （待补） |
| <a id="u-81cb3620e2"></a>`$.rule.op.die` | string | 1 | `Die`×1 | （待补） |
| <a id="u-e980bd1898"></a>`$.rule.op.enter` | string | 1 | `Start`×1 | （待补） |
| <a id="u-9eb6675706"></a>`$.rule.token` | object | 1 | 4 个键 | （待补） |
| <a id="u-c9d4b694f9"></a>`$.rule.token.idle` | string | 1 | `Idle`×1 | （待补） |
| <a id="u-83bed73b79"></a>`$.rule.token.attack` | string | 1 | `Attack`×1 | （待补） |
| <a id="u-48f17600af"></a>`$.rule.token.die` | string | 1 | `Die`×1 | （待补） |
| <a id="u-aac5dbaaff"></a>`$.rule.token.enter` | string | 1 | `Start`×1 | （待补） |
| <a id="u-affd1c07a3"></a>`$.rule.enemy` | object | 1 | 4 个键 | （待补） |
| <a id="u-0e1bb50eff"></a>`$.rule.enemy.idle` | string | 1 | `Idle`×1 | （待补） |
| <a id="u-81a22812ef"></a>`$.rule.enemy.attack` | string | 1 | `Attack`×1 | （待补） |
| <a id="u-bd1f84fe96"></a>`$.rule.enemy.die` | string | 1 | `Die`×1 | （待补） |
| <a id="u-5c2144575f"></a>`$.rule.enemy.move` | string | 1 | `Move\|Move_Loop\|Run_Loop`×1 | （待补） |
| <a id="u-25684a6056"></a>`$.longest` | object | 1 | 10 个键 | （待补） |
| <a id="u-415bc203f3"></a>`$.longest.attack` | number | 1 | `1.7`×1 | （待补） |
| <a id="u-f7cb0e58fe"></a>`$.longest.attack2` | number | 1 | `1.7`×1 | （待补） |
| <a id="u-0493b259eb"></a>`$.longest.skill1` | number | 1 | `2.6`×1 | （待补） |
| <a id="u-4f6fbddbbb"></a>`$.longest.skill2` | number | 1 | `2.6`×1 | （待补） |
| <a id="u-fdf0262c26"></a>`$.longest.skill3` | number | 1 | `3`×1 | （待补） |
| <a id="u-05c1e72ec3"></a>`$.longest.die` | number | 1 | `2.2`×1 | （待补） |
| <a id="u-9fe0f3eedb"></a>`$.longest.enter` | number | 1 | `1.2`×1 | （待补） |
| <a id="u-73ed97e2be"></a>`$.longest.turn` | number | 1 | `2.6`×1 | （待补） |
| <a id="u-edd06163e6"></a>`$.longest.attack3` | number | 1 | `1.7`×1 | （待补） |
| <a id="u-705991531d"></a>`$.longest.turn3` | number | 1 | `1.2`×1 | （待补） |
| <a id="u-792d6a9649"></a>`$.units` | object | 1 | 映射表，键例：`char_222_bpipe` `char_010_chen` `char_350_surtr` | （待补） |
| <a id="u-1fb4e27089"></a>`$.units.*` | object | 33 | 1–11 个键 | （待补） |
| <a id="u-5777fab673"></a>`$.units.*.attack` | string | 8 | `Attack_Begin Attack_Loop Attack_End`×1 `Attack_Pre*2 Attack Attack_End*2`×1 `Attack_1`×2 `Skill_Begin*2 Skill_Attack`×1 `Attack_A`×1 `Skill`×1 `Attack_2`×1 | （待补） |
| <a id="u-0a0d1b3a3c"></a>`$.units.*.skill1` | string | 20 | `Attack_Begin Skill Attack_End`×1 `Skill Skill_End`×1 `Skill_1`×7 `Skill_Begin Skill Skill_End`×1 `Start_2`×1 `Attack_2`×2 `Skill`×2 `Attack2`×1 `Combat Combat_End`×1 `Disappear Appear Attack`×1 `Skill_Begin Skill_Loop Skill_Loop Skill_Loop Skill_End`×1 `Skill_1_A`×1 | （待补） |
| <a id="u-45579d74b3"></a>`$.units.*.skill2` | string | 20 | 例：`Skill_2_Begin Skill_2_Loop Skill_2_End` `Skill_2 Skill_End_2` `Skill_2`（不同值 13） | （待补） |
| <a id="u-7d8d6d83e8"></a>`$.units.*.skill3` | string | 13 | `Skill_3@0-0.57 Skill_2@0.36-0.62*1.2 Skill@0.36-0.62*1.2 At…`×1 `Skill_3_Begin Skill_3_Loop`×1 `Attack@0-0.42 Attack@0.2-0.42 Attack@0.2-0.42 Attack@0.2-0.…`×1 `Skill_3`×2 `Skill_Start Skill_Loop Skill_End*1.5`×1 `Skill3_Begin Skill3_Loop Skill3_End`×1 `Skill_3_Loop Skill_3_End`×1 `Skill_1`×1 `Skill_3_Begin Skill_3_loop Skill_3_End`×1 `Skill_3_Begin Skill_3_Loop Skill_3_End`×2 `Skill_3_Begin Skill_3_Attack_A Skill_3_End`×1 | （待补） |
| <a id="u-c1144dd7a8"></a>`$.units.*.turn` | string | 7 | `Skill_3_Begin`×1 `Start_3`×1 `revive_1 revive_2 revive_3`×1 `Skill_Begin`×1 `Reborn_1_Start Reborn_1_End`×1 `Change_A`×1 `Start`×1 | （待补） |
| <a id="u-63aa8e3404"></a>`$.units.*.idle2` | string | 7 | `Skill_3_Idle`×2 `Idle_2`×1 `Skill_Idle`×1 `Idle_B`×1 `A_Idle`×1 `Idle`×1 | （待补） |
| <a id="u-2b466b939c"></a>`$.units.*.attack2` | string | 7 | `Skill_3_Loop`×2 `Attack_2`×1 `Skill_Attack`×1 `Attack_B`×1 `A_Attack`×1 `Attack`×1 | （待补） |
| <a id="u-c23d6e7795"></a>`$.units.*.move` | string | 5 | `Run_Loop`×2 `Move_01`×1 `Move_1`×1 `Move_A`×1 | （待补） |
| <a id="u-ee10a06ea9"></a>`$.units.*.enter` | string | 2 | `Appear`×1 `Start_2`×1 | （待补） |
| <a id="u-c97ac7c0c0"></a>`$.units.*.idle` | string | 5 | `Idle_1`×2 `Idile`×1 `Idle_A`×1 `Idle_2`×1 | （待补） |
| <a id="u-fe43b01296"></a>`$.units.*.move2` | string | 3 | `Move_2`×1 `Skill_Move`×1 `Move_B`×1 | （待补） |
| <a id="u-bc774e60d8"></a>`$.units.*.die2` | string | 2 | `A_Die`×1 `Die`×1 | （待补） |
| <a id="u-603914a810"></a>`$.units.*.enter2` | string | 1 | `A_Start`×1 | （待补） |
| <a id="u-38bc4e689a"></a>`$.units.*.turn3` | string | 2 | `Change_B`×1 `Skill_Begin`×1 | （待补） |
| <a id="u-df62bcba42"></a>`$.units.*.idle3` | string | 2 | `B_Idle`×1 `Skill_Loop@0-0.03`×1 | （待补） |
| <a id="u-fb54258cca"></a>`$.units.*.attack3` | string | 2 | `B_Attack_2`×1 `Skill_Loop Skill_Loop`×1 | （待补） |
| <a id="u-3d18331e95"></a>`$.units.*.die3` | string | 1 | `B_Die`×1 | （待补） |
| <a id="u-3128d61dfb"></a>`$.units.*.die` | string | 1 | `Die_2`×1 | （待补） |
| <a id="u-429a8e9eb4"></a>`$.hits` | object | 1 | 2 个键 | （待补） |
| <a id="u-d3a49d428c"></a>`$.hits.char_180_amgoat` | object | 1 | 1 个键 | （待补） |
| <a id="u-d9e09bac6b"></a>`$.hits.char_180_amgoat.skill3` | array | 1 | 长度 6 | （待补） |
| <a id="u-4b26d01c28"></a>`$.hits.char_180_amgoat.skill3[]` | number | 6 | `1.1`×1 `1.3`×1 `1.5`×1 `1.7`×1 `1.9`×1 `2.1`×1 | （待补） |
| <a id="u-9410f153fe"></a>`$.hits.char_136_hsguma` | object | 1 | 1 个键 | （待补） |
| <a id="u-964bb7f97b"></a>`$.hits.char_136_hsguma.skill2` | array | 1 | 长度 4 | （待补） |
| <a id="u-4ac230fbe1"></a>`$.hits.char_136_hsguma.skill2[]` | number | 4 | `0.33`×1 `0.9`×1 `1.2`×1 `1.5`×1 | （待补） |

### `design/units/roster.json` <a id="f-cce9ea1f3f"></a>

> （小结待补）

- 类型 json · 83 行 · 2,891 字节 · blob `72a34c6e5d` · 解析：JSON.parse + 结构推断 · 索引单元 33
- 被引用：[`design/units/README.md`](#f-68e9500b30)、[`design/units/roster.mjs`](06-design-code.md#f-e81525df9f)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-07c3af3756"></a>L1–83 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-41ce9e1071"></a>`$` | object | 1 | 3 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-21df7517c9"></a>`$.operators` | object | 1 | 18 个键 | （待补） |
| <a id="u-fe6cec8a17"></a>`$.operators.char_222_bpipe` | string | 1 | `风笛`×1 | （待补） |
| <a id="u-58dfaef4b2"></a>`$.operators.char_010_chen` | string | 1 | `陈`×1 | （待补） |
| <a id="u-5fa6b3d98e"></a>`$.operators.char_350_surtr` | string | 1 | `史尔特尔`×1 | （待补） |
| <a id="u-1ff8dbbea7"></a>`$.operators.char_136_hsguma` | string | 1 | `星熊`×1 | （待补） |
| <a id="u-d7be3a4acf"></a>`$.operators.char_103_angel` | string | 1 | `能天使`×1 | （待补） |
| <a id="u-74a30a1de9"></a>`$.operators.char_113_cqbw` | string | 1 | `W`×1 | （待补） |
| <a id="u-dc2ab4f2e4"></a>`$.operators.char_002_amiya` | string | 1 | `阿米娅`×1 | （待补） |
| <a id="u-3cbbd307bb"></a>`$.operators.char_180_amgoat` | string | 1 | `艾雅法拉`×1 | （待补） |
| <a id="u-9354d9bc7b"></a>`$.operators.char_003_kalts` | string | 1 | `凯尔希`×1 | （待补） |
| <a id="u-9a6f368e2a"></a>`$.operators.char_358_lisa` | string | 1 | `铃兰`×1 | （待补） |
| <a id="u-868cba2dca"></a>`$.operators.char_1028_texas2` | string | 1 | `缄默德克萨斯`×1 | （待补） |
| <a id="u-d5c8a2177f"></a>`$.operators.char_250_phatom` | string | 1 | `傀影`×1 | （待补） |
| <a id="u-9b97f7d222"></a>`$.operators.char_249_mlyss` | string | 1 | `缪尔赛思`×1 | （待补） |
| <a id="u-56ed14a96f"></a>`$.operators.char_4027_heyak` | string | 1 | `霍尔海雅`×1 | （待补） |
| <a id="u-a17df189af"></a>`$.operators.char_1046_sbell2` | string | 1 | `圣聆初雪`×1 | （待补） |
| <a id="u-1dc2fa7a36"></a>`$.operators.char_421_crow` | string | 1 | `羽毛笔`×1 | （待补） |
| <a id="u-d692d8e455"></a>`$.operators.char_450_necras` | string | 1 | `死芒`×1 | （待补） |
| <a id="u-eab34a5a17"></a>`$.operators.char_129_bluep` | string | 1 | `蓝毒`×1 | （待补） |
| <a id="u-b694fd477f"></a>`$.tokens` | object | 1 | 3 个键 | （待补） |
| <a id="u-57a434a23a"></a>`$.tokens.token_10002_kalts_mon3tr` | object | 1 | 2 个键 | （待补） |
| <a id="u-f8b7276674"></a>`$.tokens.token_10002_kalts_mon3tr.name` | string | 1 | `Mon3tr`×1 | （待补） |
| <a id="u-af80026512"></a>`$.tokens.token_10002_kalts_mon3tr.owner` | string | 1 | `char_003_kalts`×1 | （待补） |
| <a id="u-921bd8a78e"></a>`$.tokens.token_10030_mlyss_wtrman` | object | 1 | 2 个键 | （待补） |
| <a id="u-92aa821dda"></a>`$.tokens.token_10030_mlyss_wtrman.name` | string | 1 | `流形`×1 | （待补） |
| <a id="u-06d3a774cb"></a>`$.tokens.token_10030_mlyss_wtrman.owner` | string | 1 | `char_249_mlyss`×1 | （待补） |
| <a id="u-4d9cf1af28"></a>`$.tokens.token_10043_necras_skeltn` | object | 1 | 2 个键 | （待补） |
| <a id="u-ab917151d2"></a>`$.tokens.token_10043_necras_skeltn.name` | string | 1 | `悲叹的仆役`×1 | （待补） |
| <a id="u-c5adc3b639"></a>`$.tokens.token_10043_necras_skeltn.owner` | string | 1 | `char_450_necras`×1 | （待补） |
| <a id="u-a339cadbe5"></a>`$.enemies` | object | 1 | 映射表，键例：`enemy_1007_slime` `enemy_1021_bslime` `enemy_1000_gopro` | （待补） |
| <a id="u-860c535194"></a>`$.enemies.*` | string | 45 | 例：`源石虫` `高能源石虫` `猎狗`（不同值 >40） | （待补） |

