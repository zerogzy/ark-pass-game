// 公共工具：路径、文本读取、行号计算、单元(unit)构造。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const TOOLS_DIR = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const INDEX_DIR = path.dirname(TOOLS_DIR);
export const ROOT = path.dirname(INDEX_DIR);
export const DATA_DIR = path.join(INDEX_DIR, 'data');
// 索引自身所在目录（相对仓库根），清点文件时排除它。
export const SELF_DIR = path.relative(ROOT, INDEX_DIR).split(path.sep).join('/');

export const IMAGE_EXT = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif']);

export function extOf(p) {
  const base = p.split('/').pop();
  const i = base.lastIndexOf('.');
  if (i <= 0) return i === 0 ? base.slice(1) : '';
  return base.slice(i + 1).toLowerCase();
}

export function abs(rel) {
  return path.join(ROOT, ...rel.split('/'));
}

export function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

/** 读文本：返回 { text(去 BOM), bom, lines(行数组，不含行尾), lineCount } */
export function readText(rel) {
  const buf = fs.readFileSync(abs(rel));
  let text = buf.toString('utf8');
  const bom = text.charCodeAt(0) === 0xfeff;
  if (bom) text = text.slice(1);
  const lines = text.split('\n').map((l) => (l.endsWith('\r') ? l.slice(0, -1) : l));
  // 以 "\n" 结尾的文件，split 末尾会多出一个空串，不算一行。
  if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop();
  return { text, bom, lines, lineCount: lines.length, bytes: buf.length };
}

/** 由字符偏移求 1 起始行号的查找器 */
export function lineLocator(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) === 10) starts.push(i + 1);
  return (offset) => {
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= offset) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
}

export function clip(s, n = 120) {
  const t = String(s).replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
}

/**
 * 单元(unit)：索引的最小条目。
 * id 形如  <file>#<kind>:<name>@<startLine>  ，同一文件内若冲突追加 ~2、~3。
 */
export class UnitSink {
  constructor(file) {
    this.file = file;
    this.units = [];
    this.seen = new Map();
  }
  add({ kind, name, start, end, parent = null, describe = true, ...rest }) {
    const safe = clip(String(name), 80);
    let id = `${this.file}#${kind}:${safe}@${start}`;
    const n = (this.seen.get(id) || 0) + 1;
    this.seen.set(id, n);
    if (n > 1) id = `${id}~${n}`;
    const unit = { id, file: this.file, kind, name: safe, start, end, parent, describe, ...rest };
    this.units.push(unit);
    return unit;
  }
}

/** 非空行中未被任何单元 [docStart||start, end] 覆盖的行号列表 */
export function uncoveredLines(lines, units, { ignore = () => false } = {}) {
  const covered = new Uint8Array(lines.length + 2);
  for (const u of units) {
    const s = Math.max(1, u.docStart || u.start);
    const e = Math.min(lines.length, u.end);
    for (let i = s; i <= e; i++) covered[i] = 1;
  }
  const out = [];
  for (let i = 1; i <= lines.length; i++) {
    const line = lines[i - 1];
    if (!line.trim()) continue;
    if (covered[i]) continue;
    if (ignore(line, i)) continue;
    out.push(i);
  }
  return out;
}

export function ranges(nums) {
  const out = [];
  let s = null;
  let p = null;
  for (const n of nums) {
    if (s === null) { s = n; p = n; continue; }
    if (n === p + 1) { p = n; continue; }
    out.push(s === p ? `${s}` : `${s}-${p}`);
    s = n; p = n;
  }
  if (s !== null) out.push(s === p ? `${s}` : `${s}-${p}`);
  return out;
}

export function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 1)}\n`);
}

export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
}

/** 文件里用 export { a, b } 写出的导出名。 */
export const listedExports = (index, file) => index.xref.exports.filter((item) => item.file === file).map((item) => item.name);
