#!/usr/bin/env node
/**
 * 代码行数规范：单文件不超过 400 行，也不许靠压缩排版（删空行、并行、超长行）凑行数。
 * 由 test/code-style.test.mjs 调用。
 *
 * 规范建立之前就超标的文件记在 tools/code-style-baseline.json，只许变好，不许变差。
 * 拆分完旧文件后运行 node tools/code-style.mjs --tighten 收紧记录；它只会收紧，不会放宽。
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const MAX_LINES = 400;
const MAX_WIDTH = 160;
/** 超过这个行数才查排版：小文件没有压缩的动机。 */
const LAYOUT_FROM = 300;
/** 接近上限的文件，不许净删空行。 */
const NEAR_LIMIT = 360;
/** 空行占比的下限（%）；HTML 不查。 */
const MIN_BLANK_PCT = { css: 2, other: 4 };

const BASELINE = 'tools/code-style-baseline.json';
const CODE = /\.(js|mjs|cjs|css|html|py|java|sh)$/;
/** tools/sync-farm.mjs 生成的文件，源头另有检查。 */
const GENERATED = /\/farm\/(js\/(engine-[\w-]+|data)\.js|css\/light\.css)$/;

const splitLines = (text) => text.replace(/\r?\n$/, '').split(/\r?\n/);
const blankPct = (m) => Math.floor((m.blank / m.lines) * 1000) / 10;

/** 去掉同一行里的字符串和注释，免得把里面的分号算成语句。 */
const stripLine = (line) => line
  .replace(/(['"`])(?:\\.|(?!\1).)*\1/g, '""')
  .replace(/\/\*.*?\*\//g, '')
  .replace(/(^|\s)\/\/.*$/, '');

/** 一行里挤了多条语句：不在花括号里的有 2 条以上，或者总共有 4 条以上。 */
function isCrowded(line, ext) {
  if (!['js', 'mjs', 'cjs', 'css', 'java'].includes(ext)) return false;
  let parens = 0;
  let braces = 0;
  let outside = 0;
  let total = 0;
  for (const char of stripLine(line)) {
    if (char === '(' || char === '[') parens += 1;
    else if (char === ')' || char === ']') parens -= 1;
    else if (char === '{') braces += 1;
    else if (char === '}') braces -= 1;
    else if (char === ';' && parens <= 0) {
      total += 1;
      if (braces <= 0) outside += 1;
    }
  }
  return total >= 4 || outside >= 2;
}

export function measure(file, text) {
  const ext = file.split('.').pop();
  const lines = splitLines(text);
  const pick = (test) => lines.flatMap((line, index) => (test(line) ? [index + 1] : []));
  return {
    ext,
    text: lines,
    lines: lines.length,
    blank: pick((line) => !line.trim()).length,
    long: pick((line) => line.length > MAX_WIDTH),
    crowded: pick((line) => isCrowded(line, ext)),
  };
}

const at = (numbers) => `第 ${numbers.slice(0, 8).join('、')} 行${numbers.length > 8 ? ' 等' : ''}`;

/** 检查一个文件，返回问题说明。allowed 是旧账，before 是上次提交时的 measure 结果。 */
export function checkFile(now, allowed = {}, before = null) {
  const problems = [];
  const maxLines = Math.max(MAX_LINES, allowed.lines ?? 0);
  if (now.lines > maxLines) {
    const limit = allowed.lines ? `这个旧文件只许减、不许增，上限 ${maxLines} 行` : `上限 ${MAX_LINES} 行`;
    problems.push(`共 ${now.lines} 行，${limit}，超出 ${now.lines - maxLines} 行。按职责把一部分代码拆到新文件。`);
  }
  if (Math.max(now.lines, before?.lines ?? 0) <= LAYOUT_FROM) return problems;

  // 旧文件原来就有违规行时，只指出上次提交里没有的那些。
  const old = new Set(before?.text);
  const where = (list) => {
    const added = list.filter((number) => !old.has(now.text[number - 1]));
    return before && added.length ? `本次新增或改动的是${at(added)}` : at(list);
  };
  const count = (list, max) => `${list.length} 行${max ? `（原有 ${max} 行，不许增加）` : ''}`;
  if (now.long.length > (allowed.long ?? 0)) {
    problems.push(`超过 ${MAX_WIDTH} 个字符的行有 ${count(now.long, allowed.long)}：${where(now.long)}。把长行正常折开。`);
  }
  if (now.crowded.length > (allowed.crowded ?? 0)) {
    problems.push(`一行挤了多条语句的有 ${count(now.crowded, allowed.crowded)}：${where(now.crowded)}。每条语句单独一行。`);
  }
  if (now.ext === 'html') return problems;

  const minPct = Math.min(now.ext === 'css' ? MIN_BLANK_PCT.css : MIN_BLANK_PCT.other, allowed.blankPct ?? 100);
  if (blankPct(now) < minPct) {
    problems.push(`空行只占 ${blankPct(now)}%，至少要 ${minPct}%。函数、规则和逻辑段落之间要留空行。`);
  }
  if (before && Math.max(now.lines, before.lines) > NEAR_LIMIT) {
    const codeRemoved = before.lines - before.blank - (now.lines - now.blank);
    const blankRemoved = before.blank - now.blank;
    const mayRemove = Math.max(0, Math.ceil(codeRemoved / 2));
    if (blankRemoved > mayRemove) {
      problems.push(`比上次提交少了 ${blankRemoved} 个空行，代码却没有相应减少，像是删空行凑行数。至少补回 ${blankRemoved - mayRemove} 个空行。`);
    }
  }
  return problems;
}

/** 旧账比上次提交放宽了哪些；第一次建立时没有可比的。 */
export function loosened(now, before) {
  if (!before) return [];
  return Object.entries(now).flatMap(([file, entry]) => Object.entries(entry).flatMap(([key, value]) => {
    const old = before[file]?.[key];
    const worse = key === 'blankPct' ? value < (old ?? 100) : value > (old ?? 0);
    return worse ? [`${file} 的 ${key} 从 ${old ?? '无'} 改成了 ${value}`] : [];
  }));
}

function debtOf(m) {
  const debt = {};
  if (m.lines > MAX_LINES) debt.lines = m.lines;
  if (m.long.length) debt.long = m.long.length;
  if (m.crowded.length) debt.crowded = m.crowded.length;
  if (m.ext !== 'html' && blankPct(m) < (m.ext === 'css' ? MIN_BLANK_PCT.css : MIN_BLANK_PCT.other)) debt.blankPct = blankPct(m);
  return debt;
}

function git(root, args, input) {
  try {
    return execFileSync('git', ['-c', 'core.quotepath=off', ...args], {
      cwd: root, input, maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'ignore'],
    });
  } catch {
    return null;
  }
}

/** 一次取回多个文件上次提交时的内容；没有的不在结果里。 */
function readHead(root, files) {
  const found = new Map();
  const out = files.length ? git(root, ['cat-file', '--batch'], files.map((file) => `HEAD:${file}\n`).join('')) : null;
  let offset = 0;
  for (const file of out ? files : []) {
    const end = out.indexOf(10, offset);
    const header = out.toString('utf8', offset, end);
    offset = end + 1;
    if (header.endsWith(' missing')) continue;
    const size = Number(header.split(' ').pop());
    found.set(file, out.toString('utf8', offset, offset + size));
    offset += size + 1;
  }
  return found;
}

export function scan(root) {
  const listed = git(root, ['ls-files', '-co', '--exclude-standard', '-z']);
  if (!listed) throw new Error('代码规范检查要在 git 仓库里运行，并且能用 git 命令。');
  const files = [...new Set(listed.toString('utf8').split('\0'))]
    .filter((file) => CODE.test(file) && !GENERATED.test(file) && fs.existsSync(path.join(root, file)));
  const changed = new Set((git(root, ['diff', '--name-only', '--no-renames', '-z', 'HEAD']) ?? '').toString('utf8').split('\0'));
  const head = readHead(root, [...files.filter((file) => changed.has(file)), BASELINE]);
  const baselineFile = path.join(root, BASELINE);
  return {
    baseline: fs.existsSync(baselineFile) ? JSON.parse(fs.readFileSync(baselineFile, 'utf8')) : {},
    oldBaseline: head.has(BASELINE) ? JSON.parse(head.get(BASELINE)) : null,
    files: files.map((file) => ({
      file,
      now: measure(file, fs.readFileSync(path.join(root, file), 'utf8')),
      before: head.has(file) ? measure(file, head.get(file)) : null,
    })),
  };
}

/** 检查整个仓库，返回可以直接照着改的说明；没有问题时返回空字符串。 */
export function report(root) {
  const { baseline, oldBaseline, files } = scan(root);
  const blocks = files.flatMap(({ file, now, before }) => {
    const problems = checkFile(now, baseline[file], before);
    if (baseline[file]?.lines && now.lines <= MAX_LINES) {
      problems.push('已经降到上限以内，运行 node tools/code-style.mjs --tighten 收紧记录。');
    }
    return problems.length ? [`${file}\n${problems.map((text) => `  - ${text}`).join('\n')}`] : [];
  });
  const relaxed = loosened(baseline, oldBaseline);
  if (relaxed.length) {
    blocks.push(`${BASELINE}\n  - 旧账只能收紧，不能放宽，请改回去：${relaxed.join('；')}。确实要放宽，由用户决定。`);
  }
  if (!blocks.length) return '';
  return `代码规范检查不通过，${blocks.length} 个文件有问题：\n\n${blocks.join('\n\n')}\n\n`
    + '行数超了就拆文件，不要删空行、并行或写超长行。以上就是全部原因，不用再读测试代码。';
}

/** 收紧旧账。记录文件还不存在时，把现状全部记下来。 */
function tighten(root) {
  const { baseline, files } = scan(root);
  const first = !Object.keys(baseline).length;
  const next = {};
  for (const { file, now } of files) {
    const debt = debtOf(now);
    const old = baseline[file];
    const entries = Object.entries(debt).filter(([key]) => first || old?.[key] !== undefined).map(([key, value]) => {
      if (first) return [key, value];
      return [key, key === 'blankPct' ? Math.max(value, old[key]) : Math.min(value, old[key])];
    });
    if (entries.length) next[file] = Object.fromEntries(entries);
  }
  const body = Object.keys(next).sort().map((file) => `  ${JSON.stringify(file)}: ${JSON.stringify(next[file])}`).join(',\n');
  fs.writeFileSync(path.join(root, BASELINE), `{\n${body}\n}\n`);
  console.log(`已更新 ${BASELINE}，还有 ${Object.keys(next).length} 个旧文件记录在案。`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  if (process.argv.includes('--tighten')) {
    tighten(root);
  } else {
    const text = report(root);
    console.log(text || '代码规范检查通过。');
    if (text) process.exitCode = 1;
  }
}
