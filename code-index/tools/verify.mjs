// 完整性校验：用与提取器「不同的手段」重新清点一遍，再和索引逐项比对。
// 对象是「当前工作区」，含还没提交的改动。一般不单独运行，由 update.mjs 调用。
// 写出 ../EVIDENCE.md 与 data/verify-report.json；加 --quick 跳过变异自测且不写 EVIDENCE.md。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import * as meriyah from 'meriyah';
import * as csstree from 'css-tree';
import { Parser as HtmlParser } from 'htmlparser2';
import { ROOT, INDEX_DIR, DATA_DIR, TOOLS_DIR, SELF_DIR, listedExports, readJson, writeJson } from './lib/common.mjs';
import { textHash, fingerprint, hasLineRef } from './lib/semantic.mjs';

const QUICK = process.argv.includes('--quick');
const git = (args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
/** 同一次校验里重复用到的结果（git 输出、磁盘遍历）只取一次；真的动了磁盘的那条自测会换一份空缓存 */
const once = (ctx, key, fn) => { if (!(key in ctx.cache)) ctx.cache[key] = fn(); return ctx.cache[key]; };
const gitOnce = (ctx, ...args) => once(ctx, `git ${args.join(' ')}`, () => git(args));
const sha1 = (...parts) => { const h = crypto.createHash('sha1'); for (const p of parts) h.update(p); return h.digest('hex'); };
const blobId = (buf) => sha1(`blob ${buf.length}\0`, buf);
const IMG = /\.(jpe?g|png|webp|gif)$/i;
const anchorOf = (prefix, id) => `${prefix}-${crypto.createHash('sha1').update(id).digest('hex').slice(0, 10)}`;

/* ---------- 独立的小工具（刻意不复用提取器里的实现） ---------- */
function readLines(rel, overrides) {
  let text = overrides && overrides.has(rel) ? overrides.get(rel) : fs.readFileSync(path.join(ROOT, rel), 'utf8');
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const lines = text.split(/\r?\n/);
  if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop();
  return { text, lines };
}
function walkDisk() {
  const out = [];
  const rec = (dir, rel) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const r = rel ? `${rel}/${ent.name}` : ent.name;
      if (ent.name === '.git' || ent.name === 'node_modules' || r === SELF_DIR) continue;
      if (ent.isDirectory()) {
        if (fs.existsSync(path.join(dir, ent.name, '.git'))) continue; // 嵌套的其它仓库 / worktree
        rec(path.join(dir, ent.name), r);
      } else out.push(r);
    }
  };
  rec(ROOT, '');
  // 去掉被 .gitignore 忽略的（.env、运行时数据库、日志…）；一个都没忽略时 check-ignore 退出码是 1，属正常
  const r = spawnSync('git', ['check-ignore', '-z', '--stdin'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, input: out.join('\0') });
  if (r.status > 1) throw new Error(`git check-ignore 失败：${r.stderr}`);
  const ignored = new Set(r.stdout.split('\0').filter(Boolean));
  return out.filter((p) => !ignored.has(p));
}
const diskFiles = (ctx) => once(ctx, 'disk', walkDisk);
const outside = (p) => !p.startsWith(`${SELF_DIR}/`) && !p.endsWith('/');
const diff = (a, b) => { const sb = new Set(b); return [...a].filter((x) => !sb.has(x)); };
const multiset = (arr) => { const m = new Map(); for (const x of arr) m.set(x, (m.get(x) || 0) + 1); return m; };
function multisetDiff(a, b) {
  const ma = multiset(a);
  const mb = multiset(b);
  const onlyA = [];
  const onlyB = [];
  for (const [k, n] of ma) { const d = n - (mb.get(k) || 0); for (let i = 0; i < d; i++) onlyA.push(k); }
  for (const [k, n] of mb) { const d = n - (ma.get(k) || 0); for (let i = 0; i < d; i++) onlyB.push(k); }
  return { onlyA, onlyB };
}
const lineAt = (text) => {
  const starts = [0];
  for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) === 10) starts.push(i + 1);
  return (o) => { let lo = 0; let hi = starts.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (starts[m] <= o) lo = m; else hi = m - 1; } return lo + 1; };
};

/* ---------- 上下文 ---------- */
function loadContext() {
  const index = readJson(path.join(DATA_DIR, 'index.json'));
  const semFile = path.join(DATA_DIR, 'semantic.json');
  const semantic = fs.existsSync(semFile) ? readJson(semFile) : null;
  const docs = new Map();
  for (const name of fs.readdirSync(INDEX_DIR)) {
    if (name.endsWith('.md') && name !== 'EVIDENCE.md') docs.set(name, fs.readFileSync(path.join(INDEX_DIR, name), 'utf8'));
  }
  const overview = fs.readFileSync(path.join(DATA_DIR, 'overview.md'), 'utf8');
  return { index, semantic, docs, overview, overrides: new Map(), extraDisk: [], cache: {} };
}
const unitsOf = (ctx, file) => ctx.index.units.filter((u) => u.file === file);
const textFiles = (ctx, types) => ctx.index.files.filter((f) => types.includes(f.type));

/* ---------- 从 HTML 中独立抽出内联脚本/样式（htmlparser2） ---------- */
function htmlScan(text) {
  const ids = [];
  const classes = [];
  const dataAttrs = [];
  const inline = [];
  let elements = 0;
  const la = lineAt(text);
  let cur = null;
  const parser = new HtmlParser({
    onopentag(name, attrs) {
      elements++;
      const line = la(parser.startIndex);
      if (attrs.id !== undefined) ids.push(`${attrs.id}@${line}`);
      if (attrs.class) for (const c of attrs.class.split(/\s+/).filter(Boolean)) classes.push(`${c}@${line}`);
      for (const k of Object.keys(attrs)) if (k.startsWith('data-')) dataAttrs.push(`${k}@${line}`);
      if ((name === 'script' && attrs.src === undefined) || name === 'style') cur = { kind: name, type: attrs.type, code: '', start: null };
    },
    ontext(t) {
      if (cur) { if (cur.start === null) cur.start = parser.startIndex; cur.code += t; }
    },
    onclosetag(name) {
      if (cur && name === cur.kind) {
        if (cur.code.trim()) inline.push({ kind: cur.kind, type: cur.type, code: cur.code, lineOffset: la(cur.start) - 1 });
        cur = null;
      }
    },
  }, { decodeEntities: true, lowerCaseTags: true, lowerCaseAttributeNames: true });
  parser.write(text);
  parser.end();
  return { ids, classes, dataAttrs, inline, elements };
}

/* ---------- JS：用 meriyah 独立清点 ---------- */
function jsCensus(code, lineOffset) {
  let ast;
  let mode = 'module';
  try { ast = meriyah.parseModule(code, { loc: true, ranges: true, next: true }); } catch (e1) {
    try { ast = meriyah.parseScript(code, { loc: true, ranges: true, next: true }); mode = 'script'; } catch (e2) { return { error: String(e1.message || e1) }; }
  }
  const fns = [];
  const classes = [];
  const exportsFound = [];
  let imports = 0;
  let top = 0;
  for (const node of ast.body) {
    let n = node;
    if (n.type === 'ImportDeclaration') imports++;
    if (n.type === 'ExportNamedDeclaration' || n.type === 'ExportDefaultDeclaration') {
      const d = n.declaration;
      if (n.type === 'ExportDefaultDeclaration') exportsFound.push((d && d.id && d.id.name) || 'default');
      else if (d) {
        if (d.type === 'VariableDeclaration') for (const dec of d.declarations) exportsFound.push(code.slice(dec.id.start, dec.id.end));
        else if (d.id) exportsFound.push(d.id.name);
      } else for (const s of n.specifiers) exportsFound.push(s.exported.name ?? String(s.exported.value));
      if (d) n = d;
    }
    if (n.type === 'EmptyStatement') continue;
    top += n.type === 'VariableDeclaration' ? n.declarations.length : 1;
  }
  const seen = new Set();
  const visit = (node) => {
    if (!node || typeof node.type !== 'string' || seen.has(node)) return;
    seen.add(node);
    if (node.type === 'FunctionDeclaration' || node.type === 'FunctionExpression' || node.type === 'ArrowFunctionExpression') {
      fns.push(`${node.body.loc.start.line + lineOffset}:${node.body.loc.start.column}`);
    } else if (node.type === 'ClassDeclaration' || node.type === 'ClassExpression') {
      classes.push(`${node.body.loc.start.line + lineOffset}:${node.body.loc.start.column}`);
    }
    for (const key in node) {
      if (key === 'loc' || key === 'type') continue;
      const v = node[key];
      if (Array.isArray(v)) for (const c of v) visit(c);
      else if (v && typeof v === 'object') visit(v);
    }
  };
  visit(ast);
  return { fns, classes, top, imports, exportsFound, mode };
}

/* ====================================================================
 * 校验项。每项返回 { id, title, method, pass, numbers, problems }
 * ==================================================================== */
const CHECKS = [];
const check = (id, title, method, fn) => CHECKS.push({ id, title, method, fn });
const run = (ctx, c) => {
  let r;
  try { r = c.fn(ctx); } catch (error) { r = { numbers: {}, problems: [`校验本身出错：${error && error.stack ? error.stack.split('\n').slice(0, 3).join(' | ') : error}`] }; }
  return { id: c.id, title: c.title, method: c.method, pass: r.problems.length === 0, numbers: r.numbers, problems: r.problems.slice(0, 40), problemCount: r.problems.length, info: r.info };
};

/* ---- A 文件清点 ---- */
check('A1', '文件清点：git 看得见的文件 ⇄ 索引', 'git ls-files --cached --others --exclude-standard 去掉已从磁盘删除的，得到的路径集合与 index.files 逐一比对（没有 git add 的新文件也算）', (ctx) => {
  const gone = new Set(gitOnce(ctx, 'ls-files', '--deleted', '-z').split('\0'));
  const tracked = [...new Set(gitOnce(ctx, 'ls-files', '--cached', '--others', '--exclude-standard', '-z').split('\0'))].filter((p) => p && outside(p) && !gone.has(p));
  const indexed = ctx.index.files.map((f) => f.path);
  const a = diff(tracked, indexed);
  const b = diff(indexed, tracked);
  return { numbers: { git可见: tracked.length, 索引: indexed.length, 仅git: a.length, 仅索引: b.length }, problems: [...a.map((x) => `git 有而索引没有：${x}`), ...b.map((x) => `索引有而 git 没有：${x}`), ...(new Set(indexed).size !== indexed.length ? ['索引中有重复路径'] : [])] };
});
check('A2', '文件清点：磁盘遍历 ⇄ 索引', `用 fs.readdirSync 递归遍历仓库目录（排除 .git、node_modules、${SELF_DIR}/ 与 .gitignore 忽略的文件），与 index.files 比对`, (ctx) => {
  const disk = [...diskFiles(ctx), ...ctx.extraDisk];
  const indexed = ctx.index.files.map((f) => f.path);
  const a = diff(disk, indexed);
  const b = diff(indexed, disk);
  return { numbers: { 磁盘: disk.length, 索引: indexed.length, 仅磁盘: a.length, 仅索引: b.length }, problems: [...a.map((x) => `磁盘有而索引没有：${x}`), ...b.map((x) => `索引有而磁盘没有：${x}`)] };
});
check('A3', '内容一致：索引与 HEAD 的差异 ⇄ git 报告的未提交改动', 'git ls-tree -r HEAD 的每个 blob 与 index.files[].oid 比对得出差异清单，再与 git diff HEAD + 未跟踪文件清单逐一比对；没有未提交改动时，等于要求与 HEAD 完全一致', (ctx) => {
  const tree = new Map();
  for (const rec of gitOnce(ctx, 'ls-tree', '-r', '-z', 'HEAD').split('\0').filter(Boolean)) { const [meta, file] = rec.split('\t'); if (outside(file)) tree.set(file, meta.split(' ')[2]); }
  const indexed = new Map(ctx.index.files.map((f) => [f.path, f.oid]));
  const differs = [...[...indexed].filter(([p, oid]) => tree.get(p) !== oid).map(([p]) => p), ...[...tree.keys()].filter((p) => !indexed.has(p))];
  const reported = [...gitOnce(ctx, 'diff', '--name-only', '--no-renames', '-z', 'HEAD').split('\0'), ...gitOnce(ctx, 'ls-files', '--others', '--exclude-standard', '-z').split('\0')].filter((p) => p && outside(p));
  const problems = [...diff(differs, reported).map((p) => `索引与 HEAD 不同，但 git 没报告它有改动：${p}`), ...diff(reported, differs).map((p) => `git 报告有改动，但索引记录的仍是 HEAD 的内容：${p}`)];
  return { numbers: { HEAD文件: tree.size, 索引: indexed.size, 与HEAD一致: indexed.size - differs.filter((p) => indexed.has(p)).length, 未提交改动: reported.length, commit: gitOnce(ctx, 'rev-parse', '--short', 'HEAD').trim() }, problems };
});
check('A4', '内容一致：磁盘文件重新哈希 ⇄ 索引', '逐个读取磁盘文件，按 git blob 的定义（sha1("blob <长度>\\0" + 内容)）自行计算哈希：先按原始字节算，不一致时再把 CRLF 归一成 LF 算；任一与 index.files[].oid 相同即视为内容一致', (ctx) => {
  const read = (p) => fs.readFileSync(path.join(ROOT, p));
  const raw = once(ctx, 'raw', () => new Map(ctx.index.files.map((f) => [f.path, blobId(read(f.path))])));
  const norm = (p) => (IMG.test(p) ? null : blobId(Buffer.from(read(p).toString('latin1').replace(/\r\n/g, '\n'), 'latin1')));
  const problems = [];
  let rawSame = 0;
  let normSame = 0;
  for (const f of ctx.index.files) {
    if (raw.get(f.path) === f.oid) rawSame++;
    else if (raw.has(f.path) && norm(f.path) === f.oid) normSame++;
    else problems.push(`磁盘内容与索引记录的 blob 不同：${f.path}`);
  }
  return { numbers: { 已哈希: raw.size, 原始字节一致: rawSame, 仅换行符不同: normSame, 不一致: problems.length }, problems };
});

/* ---- B 行覆盖 ---- */
check('B', '行覆盖：每个文本文件的每个非空行都落在某个索引单元内', '独立读取每个文本文件，标记所有顶层单元的 [docStart|start, end] 行区间，统计未被覆盖的非空行', (ctx) => {
  const problems = [];
  let files = 0;
  let lines = 0;
  let nonBlank = 0;
  for (const f of ctx.index.files) {
    if (f.type === 'image' || f.binary) continue;
    files++;
    const { lines: ls } = readLines(f.path, ctx.overrides);
    lines += ls.length;
    let us = unitsOf(ctx, f.path);
    if (['js', 'sql', 'python', 'nginx'].includes(f.type)) us = us.filter((u) => !u.parent);
    else if (f.type === 'css') us = us.filter((u) => u.kind === 'section');
    else if (f.type === 'html') us = us.filter((u) => !u.parent && !u.inline);
    const cov = new Uint8Array(ls.length + 2);
    for (const u of us) for (let i = Math.max(1, u.docStart || u.start); i <= Math.min(ls.length, u.end); i++) cov[i] = 1;
    const miss = [];
    for (let i = 1; i <= ls.length; i++) { if (!ls[i - 1].trim()) continue; nonBlank++; if (!cov[i]) miss.push(i); }
    if (ls.length !== f.lines) problems.push(`${f.path}：行数 ${ls.length} 与索引记录 ${f.lines} 不符`);
    if (miss.length) problems.push(`${f.path}：${miss.length} 个非空行未被任何单元覆盖（如 L${miss.slice(0, 8).join(', L')}）`);
  }
  return { numbers: { 文本文件: files, 总行数: lines, 非空行: nonBlank, 未覆盖: problems.length ? '见问题列表' : 0 }, problems };
});

/* ---- C JS ---- */
function jsSources(ctx) {
  const out = [];
  for (const f of textFiles(ctx, ['js'])) out.push({ file: f.path, code: readLines(f.path, ctx.overrides).text, lineOffset: 0, dataJs: Boolean(f.dataJs), inline: false });
  for (const f of textFiles(ctx, ['html'])) {
    const scan = htmlScan(readLines(f.path, ctx.overrides).text);
    for (const s of scan.inline) if (s.kind === 'script' && (!s.type || /javascript|module/.test(s.type))) out.push({ file: f.path, code: s.code, lineOffset: s.lineOffset, dataJs: false, inline: true });
  }
  return out;
}
check('C1', 'JS 函数/类/顶层语句：第二解析器(meriyah)清点 ⇄ 索引', '用 meriyah（与提取器所用的 acorn 无关的另一个解析器）解析每个 JS 文件与内联脚本，取每个函数体、类体的 行:列 位置，与索引中 fn/method/cb/class 单元逐个比对；并比对顶层语句数、import 数、导出名', (ctx) => {
  const problems = [];
  let fnTotal = 0;
  let classTotal = 0;
  let topTotal = 0;
  let files = 0;
  const perFile = new Map();
  for (const s of jsSources(ctx)) {
    const c = jsCensus(s.code, s.lineOffset);
    if (c.error) { problems.push(`${s.file}：meriyah 解析失败：${c.error}`); continue; }
    if (!perFile.has(s.file)) perFile.set(s.file, { fns: [], classes: [], top: 0, imports: 0, exportsFound: [], inline: s.inline, dataJs: s.dataJs });
    const p = perFile.get(s.file);
    p.fns.push(...c.fns); p.classes.push(...c.classes); p.top += c.top; p.imports += c.imports; p.exportsFound.push(...c.exportsFound);
  }
  for (const [file, p] of perFile) {
    files++;
    const us = unitsOf(ctx, file);
    const js = p.inline ? us.filter((u) => u.inline === 'js') : us;
    const idxFns = js.filter((u) => ['fn', 'method', 'cb'].includes(u.kind)).map((u) => u.bodyAt);
    const idxClasses = js.filter((u) => u.kind === 'class').map((u) => u.bodyAt);
    fnTotal += p.fns.length; classTotal += p.classes.length; topTotal += p.top;
    const d = multisetDiff(p.fns, idxFns);
    for (const x of d.onlyA) problems.push(`${file}：源码中位于 ${x} 的函数没有对应的索引单元`);
    for (const x of d.onlyB) problems.push(`${file}：索引中位于 ${x} 的函数单元在源码中找不到`);
    const dc = multisetDiff(p.classes, idxClasses);
    for (const x of dc.onlyA) problems.push(`${file}：源码中位于 ${x} 的类没有对应的索引单元`);
    for (const x of dc.onlyB) problems.push(`${file}：索引中位于 ${x} 的类单元在源码中找不到`);
    const idxTop = js.filter((u) => (p.inline ? unitsOf(ctx, file).some((s) => s.id === u.parent && s.kind === 'script') : !u.parent) && u.kind !== 'comment' && u.kind !== 'path').length;
    if (idxTop !== p.top) problems.push(`${file}：顶层语句 ${p.top} 条，索引顶层单元 ${idxTop} 条`);
    const idxImports = js.filter((u) => u.kind === 'import').length;
    if (idxImports !== p.imports) problems.push(`${file}：import ${p.imports} 条，索引 ${idxImports} 条`);
    const idxExports = js.filter((u) => u.exported && !u.parent).map((u) => u.name).concat(listedExports(ctx.index, file)).sort();
    const de = multisetDiff([...p.exportsFound].sort(), idxExports);
    for (const x of de.onlyA) problems.push(`${file}：导出 ${x} 未在索引中标记为导出`);
    for (const x of de.onlyB) problems.push(`${file}：索引标记的导出 ${x} 在源码中找不到`);
  }
  return { numbers: { 'JS文件(含内联脚本所在HTML)': files, 函数: fnTotal, 类: classTotal, 顶层语句: topTotal }, problems };
});
check('C2', 'JS 声明：正则逐行扫描 ⇄ 索引', '不经过任何解析器，直接用正则逐行匹配 function 声明、函数赋值、class、顶格变量声明、addEventListener、process.env，再到索引里按「文件+行号+名字」查找', (ctx) => {
  const problems = [];
  const n = { function声明: 0, 函数赋值: 0, class: 0, 顶格变量: 0, addEventListener: 0, 'process.env': 0 };
  for (const f of textFiles(ctx, ['js'])) {
    if (f.dataJs) continue;
    const { lines } = readLines(f.path, ctx.overrides);
    const us = unitsOf(ctx, f.path);
    const has = (line, name, kinds) => us.some((u) => u.start === line && kinds.includes(u.kind) && (u.name === name || u.name.endsWith(`.${name}`)));
    let listeners = 0;
    const envSeen = [];
    let inBlockComment = false;
    lines.forEach((raw, i) => {
      const line = i + 1;
      let s = raw;
      if (inBlockComment) { if (s.includes('*/')) { inBlockComment = false; s = s.slice(s.indexOf('*/') + 2); } else return; }
      if (/^\s*\/\//.test(s)) return;
      if (/^\s*\/\*/.test(s) && !s.includes('*/')) { inBlockComment = true; return; }
      let m;
      if ((m = /^\s*(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s*\*?\s*([A-Za-z_$][\w$]*)\s*\(/.exec(s))) { n.function声明++; if (!has(line, m[1], ['fn'])) problems.push(`${f.path}:${line} function ${m[1]} 不在索引中`); }
      if ((m = /^\s*(?:export\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][\w$]*\s*=>)/.exec(s))) { n.函数赋值++; if (!has(line, m[1], ['fn'])) problems.push(`${f.path}:${line} 函数 ${m[1]} 不在索引中`); }
      if ((m = /^\s*(?:export\s+)?(?:default\s+)?class\s+([A-Za-z_$][\w$]*)/.exec(s))) { n.class++; if (!has(line, m[1], ['class'])) problems.push(`${f.path}:${line} class ${m[1]} 不在索引中`); }
      if ((m = /^(?:export\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)\b/.exec(s))) { n.顶格变量++; if (!has(line, m[1], ['const', 'let', 'var', 'fn', 'class'])) problems.push(`${f.path}:${line} 顶格声明 ${m[1]} 不在索引中`); }
      listeners += (s.match(/\.addEventListener\s*\(/g) || []).length;
      for (const e of s.matchAll(/process\.env\.([A-Za-z_][A-Za-z0-9_]*)/g)) envSeen.push(`${e[1]}@${line}`);
    });
    n.addEventListener += listeners;
    n['process.env'] += envSeen.length;
    const idxListeners = ctx.index.xref.events.filter((e) => e.file === f.path && e.op === 'add' && !e.inline).length;
    if (idxListeners !== listeners) problems.push(`${f.path}：正则数到 addEventListener ${listeners} 处，索引 ${idxListeners} 处`);
    const idxEnv = ctx.index.xref.env.filter((e) => e.file === f.path && e.name && !e.via).map((e) => `${e.name}@${e.line}`);
    const d = multisetDiff(envSeen, idxEnv);
    for (const x of d.onlyA) problems.push(`${f.path}：process.env.${x} 不在索引中`);
    for (const x of d.onlyB) problems.push(`${f.path}：索引中的环境变量 ${x} 正则未找到`);
  }
  return { numbers: n, problems };
});
function runtimeProbe(ctx) {
  if (!ctx.cache.probe) {
    const r = spawnSync(process.execPath, ['--no-warnings', path.join(TOOLS_DIR, 'runtime-probe.mjs')], { cwd: ROOT, encoding: 'utf8' });
    const line = (r.stdout || '').split('\n').filter((l) => l.startsWith('{')).pop();
    ctx.cache.probe = line ? JSON.parse(line) : { routes: [], exports: {}, errors: [`探针没有输出（退出码 ${r.status}）：${(r.stderr || '').slice(0, 300)}`] };
  }
  return ctx.cache.probe;
}
check('C3', '后端路由：运行时路由表 ⇄ 索引', '真实加载 app/server.js（Fastify 照常注册路由，不监听端口；数据库在系统临时目录），用 onRoute 钩子收集实际注册的路由，与索引的路由表比对', (ctx) => {
  const probe = runtimeProbe(ctx);
  const problems = probe.errors.map((e) => `探针错误：${e}`);
  const real = probe.routes.map((r) => `${r.method} ${r.url}`);
  const gets = new Set(probe.routes.filter((r) => r.method === 'GET').map((r) => r.url));
  const idx = ctx.index.xref.routes.map((r) => `${r.method} ${r.path}`);
  const autoHead = real.filter((r) => r.startsWith('HEAD ') && gets.has(r.slice(5)) && !idx.includes(r));
  const d = multisetDiff(real.filter((r) => !autoHead.includes(r)), idx);
  for (const x of d.onlyA) problems.push(`运行时存在而索引没有的路由：${x}`);
  for (const x of d.onlyB) problems.push(`索引有而运行时没有的路由：${x}`);
  return { numbers: { 运行时路由: real.length, '其中 Fastify 自动补的 HEAD': autoHead.length, 索引路由: idx.length }, problems };
});
check('C4', '后端导出：运行时模块导出名 ⇄ 索引', '对 app/ 下每个模块执行动态 import()，取 Object.keys(模块命名空间)，与索引中标记为导出的单元比对（admin.js 是命令行入口，不加载）', (ctx) => {
  const probe = runtimeProbe(ctx);
  const problems = probe.errors.map((e) => `探针错误：${e}`);
  let total = 0;
  for (const [file, names] of Object.entries(probe.exports)) {
    total += names.length;
    const idx = unitsOf(ctx, file).filter((u) => u.exported && !u.parent).map((u) => u.name).sort();
    const d = multisetDiff(names, idx);
    for (const x of d.onlyA) problems.push(`${file}：运行时导出 ${x}，索引未标记`);
    for (const x of d.onlyB) problems.push(`${file}：索引标记导出 ${x}，运行时不存在`);
  }
  return { numbers: { 模块: Object.keys(probe.exports).length, 导出名: total }, problems };
});

/* ---- D CSS ---- */
function cssSources(ctx) {
  const out = [];
  for (const f of textFiles(ctx, ['css'])) out.push({ file: f.path, code: readLines(f.path, ctx.overrides).text, lineOffset: 0, inline: false });
  for (const f of textFiles(ctx, ['html'])) for (const s of htmlScan(readLines(f.path, ctx.overrides).text).inline) if (s.kind === 'style') out.push({ file: f.path, code: s.code, lineOffset: s.lineOffset, inline: true });
  return out;
}
check('D1', 'CSS 规则：第二解析器(css-tree)清点 ⇄ 索引', '用 css-tree（与提取器所用的 postcss 无关）解析每个样式表与内联 <style>，取每条规则、每个 at 规则的起始行，与索引中 rule/atrule 单元比对', (ctx) => {
  const problems = [];
  let rules = 0;
  let ats = 0;
  for (const s of cssSources(ctx)) {
    const real = { rule: [], atrule: [] };
    const ast = csstree.parse(s.code, { positions: true, onParseError: (e) => problems.push(`${s.file}：css-tree 解析告警 ${e.message}`) });
    csstree.walk(ast, (node) => {
      if (node.type === 'Rule') real.rule.push(node.loc.start.line + s.lineOffset);
      else if (node.type === 'Atrule') real.atrule.push(node.loc.start.line + s.lineOffset);
    });
    const us = unitsOf(ctx, s.file).filter((u) => (s.inline ? u.inline === 'css' : true));
    for (const kind of ['rule', 'atrule']) {
      const d = multisetDiff(real[kind], us.filter((u) => u.kind === kind).map((u) => u.start));
      for (const x of d.onlyA) problems.push(`${s.file}：第 ${x} 行的 ${kind} 不在索引中`);
      for (const x of d.onlyB) problems.push(`${s.file}：索引中第 ${x} 行的 ${kind} 在源码中找不到`);
    }
    rules += real.rule.length; ats += real.atrule.length;
  }
  return { numbers: { 样式表: cssSources(ctx).length, 规则: rules, at规则: ats }, problems };
});
check('D2', 'CSS 规则：数花括号 ⇄ 索引', '不解析，去掉注释和字符串后直接数 "{" 的个数，应等于索引中 规则数 + 带块的 at 规则数', (ctx) => {
  const problems = [];
  let braces = 0;
  for (const s of cssSources(ctx)) {
    const stripped = s.code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '');
    const n = (stripped.match(/\{/g) || []).length;
    braces += n;
    const us = unitsOf(ctx, s.file).filter((u) => (s.inline ? u.inline === 'css' : true));
    const idx = us.filter((u) => u.kind === 'rule').length + us.filter((u) => u.kind === 'atrule' && u.rules !== undefined).length;
    if (n !== idx) problems.push(`${s.file}：数到 ${n} 个 "{"，索引中带块的规则共 ${idx}`);
  }
  return { numbers: { 花括号: braces }, problems };
});

/* ---- E HTML ---- */
check('E1', 'HTML id/class/data-*：第二解析器(htmlparser2)清点 ⇄ 索引', '用 htmlparser2（与提取器所用的 parse5 无关）流式解析每个 HTML，收集所有 id、class、data-* 及其行号，与索引交叉表比对', (ctx) => {
  const problems = [];
  const n = { HTML文件: 0, 元素: 0, id: 0, class: 0, 'data-*': 0 };
  const X = ctx.index.xref;
  for (const f of textFiles(ctx, ['html'])) {
    n.HTML文件++;
    const scan = htmlScan(readLines(f.path, ctx.overrides).text);
    n.元素 += scan.elements; n.id += scan.ids.length; n.class += scan.classes.length; n['data-*'] += scan.dataAttrs.length;
    const pairs = [
      ['id', scan.ids, X.htmlIds.filter((r) => r.file === f.path).map((r) => `${r.id}@${r.line}`)],
      ['class', scan.classes, X.htmlClasses.filter((r) => r.file === f.path).map((r) => `${r.name}@${r.line}`)],
      ['data-*', scan.dataAttrs, X.htmlDataAttrs.filter((r) => r.file === f.path).map((r) => `${r.name}@${r.line}`)],
    ];
    for (const [what, real, idx] of pairs) {
      const d = multisetDiff(real, idx);
      for (const x of d.onlyA) problems.push(`${f.path}：${what} ${x} 不在索引中`);
      for (const x of d.onlyB) problems.push(`${f.path}：索引中的 ${what} ${x} 在源码中找不到`);
    }
    const idxInline = unitsOf(ctx, f.path).filter((u) => (u.kind === 'script' && /\(inline\)/.test(u.name)) || u.kind === 'style').length;
    const realInline = scan.inline.length;
    if (realInline > idxInline) problems.push(`${f.path}：内联脚本/样式 ${realInline} 个，索引 ${idxInline} 个`);
    for (const r of X.htmlIds.filter((x) => x.file === f.path)) {
      if (!unitsOf(ctx, f.path).some((u) => u.htmlId === r.id && u.start === r.line)) problems.push(`${f.path}:${r.line} 带 id="${r.id}" 的元素没有对应单元`);
    }
  }
  return { numbers: n, problems };
});
check('E2', 'HTML id：正则扫描 ⇄ 索引', '把 <script>/<style>/注释内容挖空后，用正则匹配 id="…"，与索引中的 id 集合比对', (ctx) => {
  const problems = [];
  let total = 0;
  for (const f of textFiles(ctx, ['html'])) {
    const text = readLines(f.path, ctx.overrides).text.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
    const real = [...text.matchAll(/\sid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]);
    total += real.length;
    const d = multisetDiff(real, ctx.index.xref.htmlIds.filter((r) => r.file === f.path).map((r) => r.id));
    for (const x of d.onlyA) problems.push(`${f.path}：id="${x}" 不在索引中`);
    for (const x of d.onlyB) problems.push(`${f.path}：索引中的 id="${x}" 正则未找到`);
  }
  return { numbers: { id: total }, problems };
});

/* ---- F SQL ---- */
check('F1', 'SQLite schema：真实执行后查询系统表 ⇄ 索引', '把 sql/sqlite-schema.sql 在内存 SQLite（node:sqlite）里真实执行，再查 sqlite_master 与 PRAGMA table_info，得到实际的表、列、索引，与索引中该文件的单元比对', (ctx) => {
  const file = 'sql/sqlite-schema.sql';
  const problems = [];
  const db = new DatabaseSync(':memory:');
  db.exec(readLines(file, ctx.overrides).text);
  const master = db.prepare("SELECT type, name FROM sqlite_master WHERE name NOT LIKE 'sqlite_%'").all();
  const tables = master.filter((m) => m.type === 'table').map((m) => m.name);
  const indexes = master.filter((m) => m.type === 'index').map((m) => m.name);
  const columns = [];
  for (const t of tables) for (const c of db.prepare(`PRAGMA table_info("${t}")`).all()) columns.push(`${t}.${c.name}`);
  db.close();
  const us = unitsOf(ctx, file);
  const cmp = [
    ['表', tables, us.filter((u) => u.kind === 'table').map((u) => u.name)],
    ['列', columns, us.filter((u) => u.kind === 'column').map((u) => u.name)],
    ['索引', indexes, us.filter((u) => u.kind === 'index').map((u) => u.name)],
  ];
  for (const [what, real, idx] of cmp) {
    const d = multisetDiff(real, idx);
    for (const x of d.onlyA) problems.push(`数据库里实际存在的${what} ${x} 不在索引中`);
    for (const x of d.onlyB) problems.push(`索引中的${what} ${x} 在实际数据库里不存在`);
  }
  return { numbers: { 表: tables.length, 列: columns.length, 索引: indexes.length }, problems };
});
check('F2', 'SQL 语句：正则清点 ⇄ 索引', '去掉注释后数 CREATE TABLE、CREATE INDEX 与分号结尾的语句数，与每个 .sql 文件的索引单元数比对', (ctx) => {
  const problems = [];
  const n = { 'CREATE TABLE': 0, 'CREATE INDEX': 0, 语句: 0 };
  for (const f of textFiles(ctx, ['sql'])) {
    const text = readLines(f.path, ctx.overrides).text.replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const t = (text.match(/\bCREATE\s+(?:TEMP(?:ORARY)?\s+)?TABLE\b/gi) || []).length;
    const i = (text.match(/\bCREATE\s+(?:UNIQUE\s+)?INDEX\b/gi) || []).length;
    const s = text.replace(/'(?:[^']|'')*'/g, '').split(';').filter((x) => x.trim()).length;
    n['CREATE TABLE'] += t; n['CREATE INDEX'] += i; n.语句 += s;
    const us = unitsOf(ctx, f.path);
    const it = us.filter((u) => u.kind === 'table').length;
    const ii = us.filter((u) => u.kind === 'index').length;
    const is = us.filter((u) => ['table', 'index', 'stmt'].includes(u.kind)).length;
    if (t !== it) problems.push(`${f.path}：CREATE TABLE ${t} 条，索引 ${it} 条`);
    if (i !== ii) problems.push(`${f.path}：CREATE INDEX ${i} 条，索引 ${ii} 条`);
    if (s !== is) problems.push(`${f.path}：语句 ${s} 条，索引 ${is} 条`);
  }
  return { numbers: n, problems };
});

/* ---- H 素材 ---- */
check('H1', '图片素材：磁盘图片 ⇄ 索引条目 ⇄ 分组合计', '磁盘上按扩展名数出的图片文件，与索引中 type=image 的条目、各目录分组的 count 之和三方比对；并检查每张图都读到了宽高', (ctx) => {
  const disk = diskFiles(ctx).filter((p) => IMG.test(p));
  const idx = ctx.index.files.filter((f) => f.type === 'image');
  const groups = ctx.index.xref.assetGroups;
  const sum = groups.reduce((s, g) => s + g.count, 0);
  const problems = [];
  for (const x of diff(disk, idx.map((f) => f.path))) problems.push(`磁盘图片不在索引中：${x}`);
  for (const x of diff(idx.map((f) => f.path), disk)) problems.push(`索引图片不在磁盘上：${x}`);
  if (sum !== idx.length) problems.push(`分组合计 ${sum} ≠ 图片条目 ${idx.length}`);
  for (const g of groups) {
    const real = disk.filter((p) => p.slice(0, p.lastIndexOf('/')) === g.dir).length;
    if (real !== g.count) problems.push(`目录 ${g.dir} 实有 ${real} 张，索引分组记 ${g.count} 张`);
    if (g.referenced + g.unreferencedCount !== g.count) problems.push(`目录 ${g.dir}：已引用 + 未引用 ≠ 总数`);
  }
  const noDim = idx.filter((f) => !f.image || !f.image.w);
  for (const f of noDim) problems.push(`读不到宽高：${f.path}`);
  return { numbers: { 磁盘图片: disk.length, 索引图片: idx.length, 分组: groups.length, 分组合计: sum }, problems };
});
check('H2', '卡面资源映射：data/card-assets.json ⇄ 磁盘（双向）', '独立读取 data/card-assets.json，逐条检查 face/art 指向的文件是否存在；再反向检查 card-faces、card-art 目录里的每个文件是否都被该映射引用', (ctx) => {
  const base = 'public/_v024/minigames/pass';
  const map = JSON.parse(readLines('data/card-assets.json', ctx.overrides).text);
  const problems = [];
  const used = { face: new Set(), art: new Set() };
  let entries = 0;
  for (const [key, v] of Object.entries(map)) {
    entries++;
    for (const k of ['face', 'art']) {
      const rel = path.posix.normalize(`${base}/${v[k]}`);
      if (!fs.existsSync(path.join(ROOT, rel))) problems.push(`${key}.${k} 指向的文件不存在：${v[k]}`);
      used[k].add(rel);
    }
  }
  const dirFiles = (d) => fs.readdirSync(path.join(ROOT, base, 'media', d)).map((n) => `${base}/media/${d}/${n}`);
  const faces = dirFiles('card-faces');
  const arts = dirFiles('card-art');
  for (const x of diff(faces, [...used.face])) problems.push(`card-faces 中未被映射引用：${x}`);
  for (const x of diff(arts, [...used.art])) problems.push(`card-art 中未被映射引用：${x}`);
  return { numbers: { 映射条目: entries, 引用的卡面: used.face.size, 卡面文件: faces.length, 引用的立绘: used.art.size, 立绘文件: arts.length }, problems };
});

/* ---- I 语义描述 ---- */
check('I1', '说明齐全：每个应描述的单元 / 文件 / 素材目录都有说明', '读取合并后的 data/semantic.json，逐个核对 describe=true 的单元、全部非图片文件、全部素材分组', (ctx) => {
  const problems = [];
  if (!ctx.semantic) return { numbers: {}, problems: ['data/semantic.json 不存在（语义描述尚未合并）'] };
  const S = ctx.semantic;
  let need = 0;
  const by = { ok: 0, fixed: 0, author: 0 };
  for (const u of ctx.index.units) {
    if (!u.describe) continue;
    need++;
    const s = S.units[u.id];
    if (!s || typeof s.desc !== 'string' || s.desc.trim().length < 6) { problems.push(`缺少描述：${u.id}`); continue; }
    if (by[s.verified] === undefined) problems.push(`描述没有标明来源：${u.id}`); else by[s.verified]++;
  }
  let files = 0;
  for (const f of ctx.index.files) {
    if (f.type === 'image') continue;
    files++;
    const s = S.files[f.path];
    if (!s || typeof s.summary !== 'string' || s.summary.trim().length < 15) problems.push(`缺少文件小结：${f.path}`);
    else if (by[s.verified] === undefined) problems.push(`文件小结没有标明来源：${f.path}`);
  }
  for (const g of ctx.index.xref.assetGroups) {
    const s = S.units[g.id];
    if (!s || !s.desc) problems.push(`缺少素材目录描述：${g.dir}`);
  }
  return { numbers: { 应描述单元: need, 建索引时经第二方复核: by.ok + by.fixed, 随改动更新: by.author, 文件小结: files, 素材目录: ctx.index.xref.assetGroups.length }, problems };
});
check('I2', '说明没过期：每条说明的内容指纹 ⇄ 磁盘上的源码', '每条说明都存着写下或核对它时那段源码的指纹；这里从磁盘重新读源码算指纹逐条比对，源码变了而说明没有重新核对的都会报出来。同时检查说明里没有写死行号', (ctx) => {
  if (!ctx.semantic) return { numbers: {}, problems: ['data/semantic.json 不存在'] };
  const S = ctx.semantic;
  const problems = [];
  let same = 0;
  const cache = new Map();
  const linesOf = (p) => { if (!cache.has(p)) cache.set(p, readLines(p, ctx.overrides).lines); return cache.get(p); };
  const binary = new Set(ctx.index.files.filter((f) => f.binary).map((f) => f.path));
  const judge = (label, e, text, now) => {
    if (e.hash !== now) problems.push(`${label}：${e.why || '源码已改，说明没有重新核对'}`); else same++;
    if (hasLineRef(text)) problems.push(`${label}：说明里写了行号`);
  };
  for (const u of ctx.index.units) {
    const e = u.describe && S.units[u.id];
    if (!e) continue;
    judge(u.id, e, e.desc, u.hash && !binary.has(u.file) ? textHash(linesOf(u.file), u.docStart || u.start, u.end) + (u.hash.endsWith('!') ? '!' : '') : fingerprint(u, e.desc));
  }
  for (const f of ctx.index.files) {
    const e = f.type !== 'image' && S.files[f.path];
    if (e) judge(f.path, e, e.summary, f.binary ? f.hash : textHash(linesOf(f.path)));
  }
  for (const g of ctx.index.xref.assetGroups) { const e = S.units[g.id]; if (e) judge(g.id, e, e.desc, fingerprint(g, e.desc)); }
  return { numbers: { 对得上: same, 待核对: problems.length }, problems };
});
check('K', '总览没漏模块：每个后端模块、前端脚本 / 样式 / 页面都在总览里提到', '取 app/ 与前端目录下的每个 .js / .css / .html，按文件名在 data/overview.md 里查找', (ctx) => {
  const must = ctx.index.files.filter((f) => ['backend', 'frontend'].includes(f.category) && ['js', 'css', 'html'].includes(f.type) && !f.dataJs);
  return { numbers: { 应提到: must.length }, problems: must.filter((f) => !ctx.overview.includes(f.path.split('/').pop())).map((f) => `data/overview.md 没有提到 ${f.path}`) };
});

/* ---- J 文档 ---- */
check('J', '文档完整：每个文件、每个单元都出现在 Markdown 索引里', '给每个文件/单元算出确定性的锚点（sha1 前 10 位），在 code-index/*.md 中查找 <a id="…">；要求每个锚点恰好出现一次，且没有来历不明的锚点', (ctx) => {
  const problems = [];
  const found = new Map();
  for (const [name, text] of ctx.docs) for (const m of text.matchAll(/<a id="((?:f|u|g)-[0-9a-f]{10})"><\/a>/g)) { if (!found.has(m[1])) found.set(m[1], []); found.get(m[1]).push(name); }
  const expect = new Map();
  for (const f of ctx.index.files) expect.set(anchorOf('f', f.path), `文件 ${f.path}`);
  for (const u of ctx.index.units) expect.set(anchorOf('u', u.id), `单元 ${u.id}`);
  for (const g of ctx.index.xref.assetGroups) expect.set(anchorOf('g', g.id), `素材目录 ${g.dir}`);
  if (expect.size !== ctx.index.files.length + ctx.index.units.length + ctx.index.xref.assetGroups.length) problems.push('锚点哈希发生碰撞');
  for (const [a, what] of expect) {
    const where = found.get(a);
    if (!where) problems.push(`文档中找不到：${what}`);
    else if (where.length > 1) problems.push(`在文档中出现 ${where.length} 次：${what}`);
  }
  for (const a of found.keys()) if (!expect.has(a)) problems.push(`文档里有来历不明的锚点 ${a}（${found.get(a)[0]}）`);
  return { numbers: { 文档: ctx.docs.size, 应有锚点: expect.size, 实有锚点: found.size, 文件: ctx.index.files.length, 单元: ctx.index.units.length }, problems };
});

/* ====================================================================
 * 变异自测（阴性对照）：故意弄坏一处，确认对应校验会报错
 * ==================================================================== */
// 目标都从当前索引里现挑，不写死文件名（文件会被改、改名、删除）；优先挑没有未提交改动的文件，否则 A3 无从比较。
// 每条返回实际动了哪个目标。
const pickFile = (c, pred) => { const dirty = new Set(c.index.meta.uncommitted.map((x) => x.slice(2))); const list = c.index.files.filter(pred); return list.find((f) => !dirty.has(f.path)) || list[0]; };
const isText = (f) => f.type !== 'image' && !f.binary;
const isBackend = (f) => f.category === 'backend' && f.type === 'js' && f.path !== 'app/admin.js';
const pickFn = (c) => c.index.units.find((u) => u.kind === 'fn' && !u.parent && u.exported && u.describe && u.end - u.start > 6 && isBackend(c.index.files.find((f) => f.path === u.file)));
const dropUnit = (c, pred) => { const t = c.index.units.find(pred); c.index.units = c.index.units.filter((u) => u !== t); return t.id; };
const SCHEMA = 'sql/sqlite-schema.sql';
const MUTATIONS = [
  ['从索引里删掉一个文件条目', ['A1', 'A2', 'A3'], (c) => { const t = pickFile(c, isText); c.index.files = c.index.files.filter((f) => f !== t); return t.path; }],
  ['磁盘上多出一个未索引的文件（真实创建后删除）', ['A1', 'A2', 'A3'], (c) => {
    const p = path.join(ROOT, '__index_selftest__.tmp');
    c.cleanup = () => fs.rmSync(p, { force: true });
    fs.writeFileSync(p, 'selftest');
    c.cache = {};
    return path.basename(p);
  }],
  ['把一个文件的 blob 记录改掉', ['A3', 'A4'], (c) => { const t = pickFile(c, isText); t.oid = '0'.repeat(40); return t.path; }],
  ['在源码里追加一个新函数（只在内存中修改）', ['C1', 'C2'], (c) => { const t = pickFile(c, isBackend); c.overrides.set(t.path, `${fs.readFileSync(path.join(ROOT, t.path), 'utf8')}\nfunction __injected_for_selftest__() { return 1; }\n`); return t.path; }],
  ['从索引里删掉一个后端导出函数的单元', ['C1', 'C2', 'C4'], (c) => { const t = pickFn(c); return dropUnit(c, (u) => u === t); }],
  ['从索引里删掉一个 2 行以内的小回调单元', ['C1'], (c) => dropUnit(c, (u) => u.kind === 'cb' && !u.describe)],
  ['从索引里删掉一条路由', ['C3'], (c) => { const t = c.index.xref.routes[0]; c.index.xref.routes = c.index.xref.routes.filter((r) => r !== t); return `${t.method} ${t.path}`; }],
  ['从索引里删掉一条 CSS 规则单元', ['D1', 'D2'], (c) => dropUnit(c, (u) => u.kind === 'rule' && u.file.endsWith('.css') && !u.ctx)],
  ['从索引里删掉一个 HTML id', ['E1', 'E2'], (c) => { const t = c.index.xref.htmlIds[0]; c.index.xref.htmlIds = c.index.xref.htmlIds.filter((r) => r !== t); return `${t.file} #${t.id}`; }],
  ['从索引里删掉一个数据库列', ['F1'], (c) => dropUnit(c, (u) => u.file === SCHEMA && u.kind === 'column')],
  ['从索引里删掉一条 CREATE INDEX 单元', ['F1', 'F2'], (c) => dropUnit(c, (u) => u.file === SCHEMA && u.kind === 'index')],
  ['把一个顶层函数的行范围截短 3 行', ['B'], (c) => { const t = pickFn(c); t.end -= 3; return t.id; }],
  ['从索引里删掉一张图片条目', ['H1'], (c) => { const t = c.index.files.find((f) => f.type === 'image'); c.index.files = c.index.files.filter((f) => f !== t); return t.path; }],
  ['改掉一个函数的内容但不核对说明（只在内存中修改）', ['I2'], (c) => {
    const u = pickFn(c);
    const ls = fs.readFileSync(path.join(ROOT, u.file), 'utf8').split('\n');
    ls[u.start] = `  /* selftest */ ${ls[u.start]}`;
    c.overrides.set(u.file, ls.join('\n'));
    return u.id;
  }],
  ['总览里漏提一个后端模块', ['K'], (c) => { const name = pickFile(c, isBackend).path.split('/').pop(); c.overview = c.overview.replaceAll(name, ''); return name; }],
  ['删掉一条说明', ['I1'], (c) => { const t = pickFn(c); delete c.semantic.units[t.id]; return t.id; }],
  ['从 Markdown 里删掉一个单元的锚点', ['J'], (c) => { const [name, text] = [...c.docs.entries()].find(([, t]) => /<a id="u-[0-9a-f]{10}"><\/a>/.test(t)); c.docs.set(name, text.replace(/<a id="u-[0-9a-f]{10}"><\/a>/, '')); return name; }],
];

function selfTest(base) {
  const results = [];
  for (const [title, expectFail, mutate] of MUTATIONS) {
    const c = { index: structuredClone(base.index), semantic: base.semantic ? structuredClone(base.semantic) : null, docs: new Map(base.docs), overview: base.overview, overrides: new Map(), extraDisk: [], cache: base.cache };
    let outcome;
    let target = '';
    try {
      target = mutate(c);
      outcome = expectFail.map((id) => { const r = run(c, CHECKS.find((x) => x.id === id)); return { id, detected: !r.pass, sample: r.problems[0] || '' }; });
    } catch (error) {
      outcome = expectFail.map((id) => ({ id, detected: false, sample: `没能制造出这处问题：${error.message}` }));
    } finally { if (c.cleanup) c.cleanup(); }
    results.push({ title: target ? `${title}：${target}` : title, checks: outcome, detected: outcome.every((o) => o.detected) });
  }
  return results;
}

/* ====================================================================
 * 主流程
 * ==================================================================== */
const ctx = loadContext();
const results = CHECKS.map((c) => run(ctx, c));
const mutations = QUICK ? [] : selfTest(ctx);
const pass = results.every((r) => r.pass);
const mutPass = mutations.every((m) => m.detected);
const stamp = new Date().toISOString();
const commit = git(['rev-parse', 'HEAD']).trim();

for (const r of results) {
  console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.id.padEnd(3)} ${r.title}  ${JSON.stringify(r.numbers)}`);
  for (const p of r.problems.slice(0, 12)) console.log(`        - ${p}`);
  if (r.problemCount > 12) console.log(`        … 共 ${r.problemCount} 个问题`);
}
if (!QUICK) {
  console.log('\n变异自测（阴性对照）：');
  for (const m of mutations) console.log(`${m.detected ? 'DETECTED' : 'MISSED  '}  ${m.title}  → ${m.checks.map((c) => `${c.id}${c.detected ? '✔' : '✘'}`).join(' ')}`);
}
console.log(`\n结论：校验 ${results.filter((r) => r.pass).length}/${results.length} 通过${QUICK ? '' : `；变异 ${mutations.filter((m) => m.detected).length}/${mutations.length} 被检出`}`);

writeJson(path.join(DATA_DIR, 'verify-report.json'), { generatedAt: stamp, commit, pass, mutationsDetected: mutPass, results, mutations });

/* ---------- 写 EVIDENCE.md ---------- */
if (!QUICK) {
  const c = ctx.index.meta.counts;
  const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const num = (o) => Object.entries(o || {}).map(([k, v]) => `${k} ${v}`).join('，');
  const md = [];
  md.push('# 完整性证据');
  md.push('');
  md.push('> 本文件由 `tools/verify.mjs` 自动生成，不是手写的结论。每一行数字都来自一次真实的程序比对，可以随时重跑复现。');
  md.push('');
  md.push(`- 生成时间：${stamp}`);
  md.push(`- 对应提交：\`${commit}\`（分支 ${ctx.index.meta.branch}）${ctx.index.meta.uncommitted.length ? `，加上 ${ctx.index.meta.uncommitted.length} 个文件的未提交改动` : ''}`);
  md.push(`- 索引规模：文件 ${c.files}（图片 ${c.images} + 非图片 ${c.nonImages}），文本 ${c.textLines} 行，索引单元 ${c.units} 个（其中需语义描述 ${c.unitsToDescribe} 个）`);
  md.push(`- 总结论：**校验 ${results.filter((r) => r.pass).length}/${results.length} 通过；变异自测 ${mutations.filter((m) => m.detected).length}/${mutations.length} 被检出**`);
  md.push('');
  md.push('## 1. 「不漏」在这里的确切含义');
  md.push('');
  md.push('| 层次 | 判定标准 | 对应校验 |');
  md.push('|---|---|---|');
  md.push('| 文件 | 仓库里的每个文件（含还没提交的，不含 .gitignore 忽略的）都在索引里，且索引里没有多余文件；内容与当前工作区完全一致 | A1–A4 |');
  md.push('| 行 | 每个文本文件的每个非空行，都落在某个索引单元的行范围内 | B |');
  md.push('| 符号 | 每个函数（含匿名回调）、类、顶层语句、导出、路由、CSS 规则、HTML id/class、数据库表/列/索引都有对应条目 | C1–C4、D1–D2、E1–E2、F1–F2 |');
  md.push('| 素材 | 每张图片都在索引里并归入某个目录分组；资源映射与磁盘文件双向对得上 | H1–H2 |');
  md.push('| 说明 | 每个应描述的单元、每个文件、每个素材目录都有说明，且说明对应的是当前这版源码；总览提到了每个模块 | I1、I2、K |');
  md.push('| 文档 | 上述每个文件、每个单元都实际出现在 Markdown 索引中 | J |');
  md.push('');
  {
    const all = [...Object.values(ctx.semantic.units), ...Object.values(ctx.semantic.files)];
    const n = (...v) => all.filter((e) => v.includes(e.verified)).length;
    md.push(`说明文字的来源：${n('ok', 'fixed')} 条是首次建索引时写的，由另一个代理对照源码复核过（其中改正 ${n('fixed')} 条）；${n('author')} 条是之后随代码改动更新的，由改代码的人对照源码填写，没有第二方复核。`);
    md.push('');
  }
  md.push('为避免「提取器自己检查自己」，校验刻意使用了与提取不同的手段：另一套解析器、不经解析的正则扫描、真实运行。');
  md.push('');
  md.push('| 对象 | 提取时用的 | 校验时用的 |');
  md.push('|---|---|---|');
  md.push('| 文件清单 | `git ls-files` | 磁盘递归遍历、`git ls-tree HEAD`、`git diff HEAD`、`git hash-object` 重新哈希 |');
  md.push('| JavaScript | acorn（AST） | meriyah（另一个 AST 解析器）+ 正则逐行扫描 + 运行时 `import()` |');
  md.push('| 后端路由 | 静态分析 `app.get/post(...)` 调用 | 真实加载 `app/server.js`，读取 Fastify 实际注册的路由表 |');
  md.push('| CSS | postcss | css-tree + 直接数花括号 |');
  md.push('| HTML | parse5 | htmlparser2 + 正则 |');
  md.push('| SQL | 手写分词 | 在内存 SQLite 中真实执行 schema 后查系统表 + 正则 |');
  md.push('| 图片 | 读取文件头得到宽高 | 磁盘按扩展名重新清点、读取资源映射 JSON 反查 |');
  md.push('');
  md.push('## 2. 校验结果');
  md.push('');
  md.push('| 编号 | 校验项 | 结果 | 实测数字 |');
  md.push('|---|---|---|---|');
  for (const r of results) md.push(`| ${r.id} | ${esc(r.title)} | ${r.pass ? '✅ 通过' : `❌ ${r.problemCount} 个问题`} | ${esc(num(r.numbers))} |`);
  md.push('');
  md.push('### 各项的做法');
  md.push('');
  for (const r of results) {
    md.push(`- **${r.id} ${r.title}**：${r.method}。`);
    for (const p of r.problems.slice(0, 20)) md.push(`  - ❌ ${esc(p)}`);
  }
  md.push('');
  md.push('## 3. 变异自测（阴性对照）');
  md.push('');
  md.push('「全部通过」只有在校验确实能发现遗漏时才有意义。下面每一行都是：故意制造一处遗漏或篡改，再跑对应的校验，看它会不会报错。全部被检出，说明上面的「通过」不是空转。');
  md.push('');
  md.push('| 故意制造的问题 | 应当报错的校验 | 是否检出 | 校验给出的报错（节选） |');
  md.push('|---|---|---|---|');
  for (const m of mutations) md.push(`| ${esc(m.title).replace(/：(.+)$/, '：`$1`')} | ${m.checks.map((x) => x.id).join('、')} | ${m.detected ? '✅ 全部检出' : '❌ 有漏检'} | ${esc((m.checks.find((x) => x.sample) || {}).sample || '').slice(0, 110)} |`);
  md.push('');
  md.push('## 4. 已知边界（索引不包含什么）');
  md.push('');
  md.push('- 函数内部的局部变量、单条 CSS 声明（属性: 值）、没有 id 的普通 HTML 元素不单独成条目——它们所在的函数 / 规则 / 区块有条目，行范围覆盖到。');
  md.push('- 不超过 2 行的匿名回调、import 语句、单条 CSS 规则只有机械条目（位置、名称、所属上级），没有单独的文字说明。');
  md.push('- 说明里引用的别处代码如果只是改了行为、名字还在，I2 发现不了；名字被删掉的会报。');
  md.push('- 调用关系按名字解析，是近似的：动态调用、通过对象属性间接调用的不会出现。');
  md.push('- class 在 JS 中的使用位置按「字符串里出现同名词」匹配，拼接出来的 class 名（如 `tier-${x}`）匹配不到。');
  md.push('- 预览压缩包分卷只索引到「压缩包内的文件列表」，没有解压逐个分析。');
  md.push(`- 索引自身所在的 \`${SELF_DIR}/\` 目录不在索引范围内。`);
  md.push('');
  md.push('## 5. 如何复现');
  md.push('');
  md.push('```bash');
  md.push(`npm install --prefix ${SELF_DIR}/tools   # 仅首次：安装解析器（与项目本身的依赖无关）`);
  md.push(`node ${SELF_DIR}/tools/update.mjs        # 重新提取、渲染、校验 + 变异自测 → 本文件`);
  md.push('```');
  md.push('');
  fs.writeFileSync(path.join(INDEX_DIR, 'EVIDENCE.md'), md.join('\n'));
}
process.exit(pass && mutPass ? 0 : 1);
