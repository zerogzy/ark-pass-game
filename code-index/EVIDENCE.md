# 完整性证据

> 本文件由 `tools/verify.mjs` 自动生成，不是手写的结论。每一行数字都来自一次真实的程序比对，可以随时重跑复现。

- 生成时间：2026-12-29T22:07:35.979Z
- 对应提交：`58fe5f438667d215f004a52ed436eee2de0b02be`（分支 zerogzy/mode-expedition），加上 2 个文件的未提交改动
- 索引规模：文件 6722（图片 6389 + 非图片 333），文本 135030 行，索引单元 12461 个（其中需语义描述 5155 个）
- 总结论：**校验 18/21 通过；变异自测 17/17 被检出**

## 1. 「不漏」在这里的确切含义

| 层次 | 判定标准 | 对应校验 |
|---|---|---|
| 文件 | 仓库里的每个文件（含还没提交的，不含 .gitignore 忽略的）都在索引里，且索引里没有多余文件；内容与当前工作区完全一致 | A1–A4 |
| 行 | 每个文本文件的每个非空行，都落在某个索引单元的行范围内 | B |
| 符号 | 每个函数（含匿名回调）、类、顶层语句、导出、路由、CSS 规则、HTML id/class、数据库表/列/索引都有对应条目 | C1–C4、D1–D2、E1–E2、F1–F2 |
| 素材 | 每张图片都在索引里并归入某个目录分组；资源映射与磁盘文件双向对得上 | H1–H2 |
| 说明 | 每个应描述的单元、每个文件、每个素材目录都有说明，且说明对应的是当前这版源码；总览提到了每个模块 | I1、I2、K |
| 文档 | 上述每个文件、每个单元都实际出现在 Markdown 索引中 | J |

说明文字的来源：714 条是首次建索引时写的，由另一个代理对照源码复核过（其中改正 34 条）；4224 条是之后随代码改动更新的，由改代码的人对照源码填写，没有第二方复核。

为避免「提取器自己检查自己」，校验刻意使用了与提取不同的手段：另一套解析器、不经解析的正则扫描、真实运行。

| 对象 | 提取时用的 | 校验时用的 |
|---|---|---|
| 文件清单 | `git ls-files` | 磁盘递归遍历、`git ls-tree HEAD`、`git diff HEAD`、`git hash-object` 重新哈希 |
| JavaScript | acorn（AST） | meriyah（另一个 AST 解析器）+ 正则逐行扫描 + 运行时 `import()` |
| 后端路由 | 静态分析 `app.get/post(...)` 调用 | 真实加载 `app/server.js`，读取 Fastify 实际注册的路由表 |
| CSS | postcss | css-tree + 直接数花括号 |
| HTML | parse5 | htmlparser2 + 正则 |
| SQL | 手写分词 | 在内存 SQLite 中真实执行 schema 后查系统表 + 正则 |
| 图片 | 读取文件头得到宽高 | 磁盘按扩展名重新清点、读取资源映射 JSON 反查 |

## 2. 校验结果

| 编号 | 校验项 | 结果 | 实测数字 |
|---|---|---|---|
| A1 | 文件清点：git 看得见的文件 ⇄ 索引 | ✅ 通过 | git可见 6722，索引 6722，仅git 0，仅索引 0 |
| A2 | 文件清点：磁盘遍历 ⇄ 索引 | ✅ 通过 | 磁盘 6722，索引 6722，仅磁盘 0，仅索引 0 |
| A3 | 内容一致：索引与 HEAD 的差异 ⇄ git 报告的未提交改动 | ✅ 通过 | HEAD文件 6722，索引 6722，与HEAD一致 6720，未提交改动 2，commit 58fe5f43 |
| A4 | 内容一致：磁盘文件重新哈希 ⇄ 索引 | ✅ 通过 | 已哈希 6722，原始字节一致 6485，仅换行符不同 237，不一致 0 |
| B | 行覆盖：每个文本文件的每个非空行都落在某个索引单元内 | ✅ 通过 | 文本文件 331，总行数 135030，非空行 131543，未覆盖 0 |
| C1 | JS 函数/类/顶层语句：第二解析器(meriyah)清点 ⇄ 索引 | ✅ 通过 | JS文件(含内联脚本所在HTML) 218，函数 4226，类 5，顶层语句 3041 |
| C2 | JS 声明：正则逐行扫描 ⇄ 索引 | ✅ 通过 | function声明 1132，函数赋值 534，class 5，顶格变量 997，addEventListener 189，process.env 46 |
| C3 | 后端路由：运行时路由表 ⇄ 索引 | ✅ 通过 | 运行时路由 59，其中 Fastify 自动补的 HEAD 6，索引路由 53 |
| C4 | 后端导出：运行时模块导出名 ⇄ 索引 | ✅ 通过 | 模块 61，导出名 317 |
| D1 | CSS 规则：第二解析器(css-tree)清点 ⇄ 索引 | ✅ 通过 | 样式表 34，规则 3050，at规则 143 |
| D2 | CSS 规则：数花括号 ⇄ 索引 | ✅ 通过 | 花括号 3193 |
| E1 | HTML id/class/data-*：第二解析器(htmlparser2)清点 ⇄ 索引 | ✅ 通过 | HTML文件 15，元素 1105，id 191，class 540，data-* 88 |
| E2 | HTML id：正则扫描 ⇄ 索引 | ✅ 通过 | id 191 |
| F1 | SQLite schema：真实执行后查询系统表 ⇄ 索引 | ✅ 通过 | 表 27，列 168，索引 14 |
| F2 | SQL 语句：正则清点 ⇄ 索引 | ✅ 通过 | CREATE TABLE 36，CREATE INDEX 14，语句 68 |
| H1 | 图片素材：磁盘图片 ⇄ 索引条目 ⇄ 分组合计 | ✅ 通过 | 磁盘图片 6389，索引图片 6389，分组 21，分组合计 6389 |
| H2 | 卡面资源映射：data/card-assets.json ⇄ 磁盘（双向） | ✅ 通过 | 映射条目 1062，引用的卡面 1062，卡面文件 1062，引用的立绘 1062，立绘文件 1062 |
| I1 | 说明齐全：每个应描述的单元 / 文件 / 素材目录都有说明 | ❌ 571 个问题 | 应描述单元 5155，建索引时经第二方复核 677，随改动更新 3947，文件小结 333，素材目录 21 |
| I2 | 说明没过期：每条说明的内容指纹 ⇄ 磁盘上的源码 | ❌ 20 个问题 | 对得上 4918，待核对 20 |
| K | 总览没漏模块：每个后端模块、前端脚本 / 样式 / 页面都在总览里提到 | ❌ 78 个问题 | 应提到 206 |
| J | 文档完整：每个文件、每个单元都出现在 Markdown 索引里 | ✅ 通过 | 文档 15，应有锚点 19204，实有锚点 19204，文件 6722，单元 12461 |

### 各项的做法

- **A1 文件清点：git 看得见的文件 ⇄ 索引**：git ls-files --cached --others --exclude-standard 去掉已从磁盘删除的，得到的路径集合与 index.files 逐一比对（没有 git add 的新文件也算）。
- **A2 文件清点：磁盘遍历 ⇄ 索引**：用 fs.readdirSync 递归遍历仓库目录（排除 .git、node_modules、code-index/ 与 .gitignore 忽略的文件），与 index.files 比对。
- **A3 内容一致：索引与 HEAD 的差异 ⇄ git 报告的未提交改动**：git ls-tree -r HEAD 的每个 blob 与 index.files[].oid 比对得出差异清单，再与 git diff HEAD + 未跟踪文件清单逐一比对；没有未提交改动时，等于要求与 HEAD 完全一致。
- **A4 内容一致：磁盘文件重新哈希 ⇄ 索引**：逐个读取磁盘文件，按 git blob 的定义（sha1("blob <长度>\0" + 内容)）自行计算哈希：先按原始字节算，不一致时再把 CRLF 归一成 LF 算；任一与 index.files[].oid 相同即视为内容一致。
- **B 行覆盖：每个文本文件的每个非空行都落在某个索引单元内**：独立读取每个文本文件，标记所有顶层单元的 [docStart|start, end] 行区间，统计未被覆盖的非空行。
- **C1 JS 函数/类/顶层语句：第二解析器(meriyah)清点 ⇄ 索引**：用 meriyah（与提取器所用的 acorn 无关的另一个解析器）解析每个 JS 文件与内联脚本，取每个函数体、类体的 行:列 位置，与索引中 fn/method/cb/class 单元逐个比对；并比对顶层语句数、import 数、导出名。
- **C2 JS 声明：正则逐行扫描 ⇄ 索引**：不经过任何解析器，直接用正则逐行匹配 function 声明、函数赋值、class、顶格变量声明、addEventListener、process.env，再到索引里按「文件+行号+名字」查找。
- **C3 后端路由：运行时路由表 ⇄ 索引**：真实加载 app/server.js（Fastify 照常注册路由，不监听端口；数据库在系统临时目录），用 onRoute 钩子收集实际注册的路由，与索引的路由表比对。
- **C4 后端导出：运行时模块导出名 ⇄ 索引**：对 app/ 下每个模块执行动态 import()，取 Object.keys(模块命名空间)，与索引中标记为导出的单元比对（admin.js 是命令行入口，不加载）。
- **D1 CSS 规则：第二解析器(css-tree)清点 ⇄ 索引**：用 css-tree（与提取器所用的 postcss 无关）解析每个样式表与内联 <style>，取每条规则、每个 at 规则的起始行，与索引中 rule/atrule 单元比对。
- **D2 CSS 规则：数花括号 ⇄ 索引**：不解析，去掉注释和字符串后直接数 "{" 的个数，应等于索引中 规则数 + 带块的 at 规则数。
- **E1 HTML id/class/data-*：第二解析器(htmlparser2)清点 ⇄ 索引**：用 htmlparser2（与提取器所用的 parse5 无关）流式解析每个 HTML，收集所有 id、class、data-* 及其行号，与索引交叉表比对。
- **E2 HTML id：正则扫描 ⇄ 索引**：把 <script>/<style>/注释内容挖空后，用正则匹配 id="…"，与索引中的 id 集合比对。
- **F1 SQLite schema：真实执行后查询系统表 ⇄ 索引**：把 sql/sqlite-schema.sql 在内存 SQLite（node:sqlite）里真实执行，再查 sqlite_master 与 PRAGMA table_info，得到实际的表、列、索引，与索引中该文件的单元比对。
- **F2 SQL 语句：正则清点 ⇄ 索引**：去掉注释后数 CREATE TABLE、CREATE INDEX 与分号结尾的语句数，与每个 .sql 文件的索引单元数比对。
- **H1 图片素材：磁盘图片 ⇄ 索引条目 ⇄ 分组合计**：磁盘上按扩展名数出的图片文件，与索引中 type=image 的条目、各目录分组的 count 之和三方比对；并检查每张图都读到了宽高。
- **H2 卡面资源映射：data/card-assets.json ⇄ 磁盘（双向）**：独立读取 data/card-assets.json，逐条检查 face/art 指向的文件是否存在；再反向检查 card-faces、card-art 目录里的每个文件是否都被该映射引用。
- **I1 说明齐全：每个应描述的单元 / 文件 / 素材目录都有说明**：读取合并后的 data/semantic.json，逐个核对 describe=true 的单元、全部非图片文件、全部素材分组。
  - ❌ 缺少描述：app/expedition/codex.js#const:KINDS@9
  - ❌ 缺少描述：app/expedition/codex.js#fn:mergeSeen@12
  - ❌ 缺少描述：app/expedition/codex.js#fn:noteSeen@17
  - ❌ 缺少描述：app/expedition/codex.js#fn:faceOf@28
  - ❌ 缺少描述：app/expedition/codex.js#fn:enemyBrief@33
  - ❌ 缺少描述：app/expedition/codex.js#fn:codexView@39
  - ❌ 缺少描述：app/expedition/codex.js#fn:fill@41
  - ❌ 缺少描述：app/expedition/store.js#fn:getCodex@227
  - ❌ 缺少描述：app/expedition/store.js#cb:withTransaction(fn) callback@228
  - ❌ 缺少描述：design/play/make-font.py#stmt:"""裁出残响远征标题用的字体：思源黑体（Noto Sans SC，OFL 许可）取 800 粗细，只留标题会用到的字。 牌名、际遇名、敌人@1
  - ❌ 缺少描述：design/play/make-font.py#assign:ROOT@13
  - ❌ 缺少描述：design/play/make-font.py#assign:SOURCE@14
  - ❌ 缺少描述：design/play/make-font.py#assign:TARGET@15
  - ❌ 缺少描述：design/play/make-font.py#assign:CONTENT@16
  - ❌ 缺少描述：design/play/make-font.py#assign:WEIGHT@17
  - ❌ 缺少描述：design/play/make-font.py#assign:TITLES@18
  - ❌ 缺少描述：design/play/make-font.py#fn:wanted@21
  - ❌ 缺少描述：design/play/make-font.py#fn:main@32
  - ❌ 缺少描述：public/_v024/minigames/pass/expedition/css/battle-fx.css#section:战斗里会动的东西：指向、受击、跳数字、横幅、碎片、引导。都只动位移、缩放、透明度。@1
  - ❌ 缺少描述：public/_v024/minigames/pass/expedition/css/battle-fx.css#section:选中要打人的牌：能打的敌人脚下亮起一块，瞄准的那位再放大一点@15
- **I2 说明没过期：每条说明的内容指纹 ⇄ 磁盘上的源码**：每条说明都存着写下或核对它时那段源码的指纹；这里从磁盘重新读源码算指纹逐条比对，源码变了而说明没有重新核对的都会报出来。同时检查说明里没有写死行号。
  - ❌ app/expedition/index.js#fn:registerExpedition@18：源码已改，说明没有重新核对
  - ❌ app/expedition/store.js#fn:getState@65：源码已改，说明没有重新核对
  - ❌ app/expedition/store.js#cb:withTransaction(fn) callback@66：源码已改，说明没有重新核对
  - ❌ app/expedition/store.js#fn:startRun@106：源码已改，说明没有重新核对
  - ❌ app/expedition/store.js#cb:withTransaction(fn) callback@109：源码已改，说明没有重新核对
  - ❌ app/expedition/store.js#fn:settleRun@137：源码已改，说明没有重新核对
  - ❌ app/expedition/store.js#fn:act@176：源码已改，说明没有重新核对
  - ❌ app/expedition/store.js#cb:withTransaction(fn) callback@180：源码已改，说明没有重新核对
  - ❌ design/play/make-font.py#stmt:if __name__ == '__main__': main()@45：与 design/icon/make-title.py#stmt:if __name__ == '__main__': main()@44 内容相同，说明是照搬的
  - ❌ public/_v024/minigames/pass/expedition/index.html#block:header.pl-top@65：源码已改，说明没有重新核对
  - ❌ public/_v024/minigames/pass/expedition/js/store.js#let:guide@13：与 public/_v024/minigames/pass/app.js#let:guide@154 内容相同，说明是照搬的
  - ❌ public/_v024/minigames/pass/fonts/OFL.txt#file:(整个文件)@1：源码已改，说明没有重新核对
  - ❌ public/_v024/minigames/pass/play/shell.js#fn:isStill@14：源码已改，说明没有重新核对
  - ❌ test/expedition-api.test.mjs#stmt:test('路由都要登录，登录后能用')@224：源码已改，说明没有重新核对
  - ❌ app/expedition/index.js：源码已改，说明没有重新核对
  - ❌ app/expedition/store.js：源码已改，说明没有重新核对
  - ❌ public/_v024/minigames/pass/expedition/index.html：源码已改，说明没有重新核对
  - ❌ public/_v024/minigames/pass/fonts/OFL.txt：源码已改，说明没有重新核对
  - ❌ test/expedition-api.test.mjs：源码已改，说明没有重新核对
  - ❌ public/_v024/minigames/pass/media/play/#assets：源码已改，说明没有重新核对
- **K 总览没漏模块：每个后端模块、前端脚本 / 样式 / 页面都在总览里提到**：取 app/ 与前端目录下的每个 .js / .css / .html，按文件名在 data/overview.md 里查找。
  - ❌ data/overview.md 没有提到 app/expedition/codex.js
  - ❌ data/overview.md 没有提到 app/expedition/content/balance.js
  - ❌ data/overview.md 没有提到 app/expedition/content/cards-back.js
  - ❌ data/overview.md 没有提到 app/expedition/content/cards-front.js
  - ❌ data/overview.md 没有提到 app/expedition/content/cards-signature.js
  - ❌ data/overview.md 没有提到 app/expedition/content/cards.js
  - ❌ data/overview.md 没有提到 app/expedition/content/depths.js
  - ❌ data/overview.md 没有提到 app/expedition/content/enemies-normal.js
  - ❌ data/overview.md 没有提到 app/expedition/content/enemies-strong.js
  - ❌ data/overview.md 没有提到 app/expedition/content/enemies.js
  - ❌ data/overview.md 没有提到 app/expedition/content/events.js
  - ❌ data/overview.md 没有提到 app/expedition/content/keywords.js
  - ❌ data/overview.md 没有提到 app/expedition/content/relics.js
  - ❌ data/overview.md 没有提到 app/expedition/content/squads.js
  - ❌ data/overview.md 没有提到 app/expedition/engine/battle.js
  - ❌ data/overview.md 没有提到 app/expedition/engine/event.js
  - ❌ data/overview.md 没有提到 app/expedition/engine/fork.js
  - ❌ data/overview.md 没有提到 app/expedition/engine/intent.js
  - ❌ data/overview.md 没有提到 app/expedition/engine/loot.js
  - ❌ data/overview.md 没有提到 app/expedition/engine/map.js
- **J 文档完整：每个文件、每个单元都出现在 Markdown 索引里**：给每个文件/单元算出确定性的锚点（sha1 前 10 位），在 code-index/*.md 中查找 <a id="…">；要求每个锚点恰好出现一次，且没有来历不明的锚点。

## 3. 变异自测（阴性对照）

「全部通过」只有在校验确实能发现遗漏时才有意义。下面每一行都是：故意制造一处遗漏或篡改，再跑对应的校验，看它会不会报错。全部被检出，说明上面的「通过」不是空转。

| 故意制造的问题 | 应当报错的校验 | 是否检出 | 校验给出的报错（节选） |
|---|---|---|---|
| 从索引里删掉一个文件条目：`.env.example` | A1、A2、A3 | ✅ 全部检出 | git 有而索引没有：.env.example |
| 磁盘上多出一个未索引的文件（真实创建后删除）：`__index_selftest__.tmp` | A1、A2、A3 | ✅ 全部检出 | git 有而索引没有：__index_selftest__.tmp |
| 把一个文件的 blob 记录改掉：`.env.example` | A3、A4 | ✅ 全部检出 | 索引与 HEAD 不同，但 git 没报告它有改动：.env.example |
| 在源码里追加一个新函数（只在内存中修改）：`app/auth.js` | C1、C2 | ✅ 全部检出 | app/auth.js：源码中位于 416:37 的函数没有对应的索引单元 |
| 从索引里删掉一个后端导出函数的单元：`app/auth.js#fn:setSessionCookie@29` | C1、C2、C4 | ✅ 全部检出 | app/auth.js：源码中位于 29:52 的函数没有对应的索引单元 |
| 从索引里删掉一个 2 行以内的小回调单元：`android/build.mjs#cb:text.replace(/[&<>"']/g) callback@40` | C1 | ✅ 全部检出 | android/build.mjs：源码中位于 40:57 的函数没有对应的索引单元 |
| 从索引里删掉一条路由：`POST /api/expedition/state` | C3 | ✅ 全部检出 | 运行时存在而索引没有的路由：POST /api/expedition/state |
| 从索引里删掉一条 CSS 规则单元：`design/card3d-all/gallery.css#rule::root@1` | D1、D2 | ✅ 全部检出 | design/card3d-all/gallery.css：第 1 行的 rule 不在索引中 |
| 从索引里删掉一个 HTML id：`design/card3d-all/gallery.html #countLabel` | E1、E2 | ✅ 全部检出 | design/card3d-all/gallery.html：id countLabel@14 不在索引中 |
| 从索引里删掉一个数据库列：`sql/sqlite-schema.sql#column:accounts.id@5` | F1 | ✅ 全部检出 | 数据库里实际存在的列 accounts.id 不在索引中 |
| 从索引里删掉一条 CREATE INDEX 单元：`sql/sqlite-schema.sql#index:idx_sessions_player@33` | F1、F2 | ✅ 全部检出 | 数据库里实际存在的索引 idx_sessions_player 不在索引中 |
| 把一个顶层函数的行范围截短 3 行：`app/auth.js#fn:setSessionCookie@29` | B | ✅ 全部检出 | app/auth.js：3 个非空行未被任何单元覆盖（如 L37, L38, L39） |
| 从索引里删掉一张图片条目：`android/res/drawable-xxxhdpi/icon_front.webp` | H1 | ✅ 全部检出 | 磁盘图片不在索引中：android/res/drawable-xxxhdpi/icon_front.webp |
| 改掉一个函数的内容但不核对说明（只在内存中修改）：`app/auth.js#fn:setSessionCookie@29` | I2 | ✅ 全部检出 | app/auth.js#fn:setSessionCookie@29：源码已改，说明没有重新核对 |
| 总览里漏提一个后端模块：`auth.js` | K | ✅ 全部检出 | data/overview.md 没有提到 app/auth.js |
| 删掉一条说明：`app/auth.js#fn:setSessionCookie@29` | I1 | ✅ 全部检出 | 缺少描述：app/auth.js#fn:setSessionCookie@29 |
| 从 Markdown 里删掉一个单元的锚点：`02-backend.md` | J | ✅ 全部检出 | 文档中找不到：单元 app/admin.js#import:./db.js@2 |

## 4. 已知边界（索引不包含什么）

- 函数内部的局部变量、单条 CSS 声明（属性: 值）、没有 id 的普通 HTML 元素不单独成条目——它们所在的函数 / 规则 / 区块有条目，行范围覆盖到。
- 不超过 2 行的匿名回调、import 语句、单条 CSS 规则只有机械条目（位置、名称、所属上级），没有单独的文字说明。
- 说明里引用的别处代码如果只是改了行为、名字还在，I2 发现不了；名字被删掉的会报。
- 调用关系按名字解析，是近似的：动态调用、通过对象属性间接调用的不会出现。
- class 在 JS 中的使用位置按「字符串里出现同名词」匹配，拼接出来的 class 名（如 `tier-${x}`）匹配不到。
- 预览压缩包分卷只索引到「压缩包内的文件列表」，没有解压逐个分析。
- 索引自身所在的 `code-index/` 目录不在索引范围内。

## 5. 如何复现

```bash
npm install --prefix code-index/tools   # 仅首次：安装解析器（与项目本身的依赖无关）
node code-index/tools/update.mjs        # 重新提取、渲染、校验 + 变异自测 → 本文件
```
