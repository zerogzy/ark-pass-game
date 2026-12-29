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
| <a id="u-53bf2efa0c"></a>`$.*` | object | 784 | 2 个键 | 一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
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

