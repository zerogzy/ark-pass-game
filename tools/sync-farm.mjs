#!/usr/bin/env node
/**
 * 农庄网页端的几份文件是照着别处生成的，改了源头就运行一次：node tools/sync-farm.mjs
 *
 *   app/farm-engine/engine-*.js  →  farm/js/engine-*.js   规则两边用同一份
 *   data/farm-catalog.json       →  farm/js/data.js       数值表，只换 DATA 那一段
 *
 * 只写有变化的文件，并列出来；加 --check 时只检查，有没同步的就以 1 退出。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const engineDir = path.join(root, 'app', 'farm-engine');
const farmDir = path.join(root, 'public', '_v024', 'minigames', 'pass', 'farm');
const read = (file) => fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

// ---------- 数值表 ----------

function dataJs(old) {
  const start = old.indexOf('const DATA = ') + 'const DATA = '.length;
  const end = old.search(/;\n\s*function byId\(/);
  if (start < 20 || end < start) throw new Error('data.js 里找不到 DATA 那一段');
  return old.slice(0, start) + JSON.stringify(JSON.parse(read(path.join(root, 'data', 'farm-catalog.json'))), null, 2) + old.slice(end);
}

// ---------- 写文件 ----------

const checkOnly = process.argv.includes('--check');
const dataFile = path.join(farmDir, 'js', 'data.js');
const targets = [
  ...fs.readdirSync(engineDir).map((name) => [path.join(farmDir, 'js', name), read(path.join(engineDir, name))]),
  [dataFile, dataJs(read(dataFile))],
];
const stale = targets.filter(([file, text]) => !fs.existsSync(file) || read(file) !== text);
if (!checkOnly) for (const [file, text] of stale) fs.writeFileSync(file, text);
for (const [file] of stale) console.log(`${checkOnly ? '没同步' : '已更新'} ${path.relative(root, file)}`);
if (!stale.length) console.log('农庄网页端已是最新。');
if (checkOnly && stale.length) process.exit(1);
