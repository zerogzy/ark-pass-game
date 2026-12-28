#!/usr/bin/env node
/**
 * 农庄数值/引擎同步 + 前端静态资源版本号一键升级（只改本地源码，不触碰服务器）。
 * 本文件位于 source/tools/ 下：请在 source/ 目录执行：
 *   cd source && node tools/sync-farm.mjs [--bump=20261228-45]
 * 若在交接包根目录，请用包根的脚本：node dev-tools/sync-farm.mjs [--bump=...]
 *
 * 作用：
 *  1. 以 source/data/farm-catalog.json 为准，重写前端 farm/js/data.js 中的 DATA 数据段（保留原有辅助函数）。
 *  2. 把服务端 5 个 app/farm-engine/*.js 同步到前端 farm/js/engine-*.js，保证两份引擎一致。
 *  3. 传入 --bump=<版本> 时，同步更新 VERSION.txt、主站 index.html/app.js、showcase.html、农庄 index.html
 *     以及 farm/styles.css 里 10 个 @import 的 ?v= 参数（修复 @import 无缓存参数的坑）。
 *
 * 不执行：git 提交、上传服务器、修改数据库、重启服务。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// 本脚本位于 source/tools/ 下：pkgRoot 即 source/ 目录本身。
const srcDir = pkgRoot;
const farmClientJs = path.join(srcDir, 'public', '_v024', 'minigames', 'pass', 'farm', 'js');
const farmClientDir = path.dirname(farmClientJs);
const passDir = path.join(srcDir, 'public', '_v024', 'minigames', 'pass');

const bumpArg = process.argv.find((a) => a.startsWith('--bump='));
const bumpVersion = bumpArg ? bumpArg.slice('--bump='.length).trim() : null;
if (bumpVersion !== null && !/^[A-Za-z0-9._-]+$/.test(bumpVersion)) {
  console.error('Invalid --bump version. Use letters/digits/dot/dash/underscore only.');
  process.exit(1);
}

const report = { dataJsSynced: false, enginesSynced: [], bumped: {} };

// 1. Sync data.js DATA object from farm-catalog.json.
const catalogPath = path.join(srcDir, 'data', 'farm-catalog.json');
const dataJsPath = path.join(farmClientJs, 'data.js');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const oldJs = fs.readFileSync(dataJsPath, 'utf8');
const startMark = 'const DATA = ';
const startIdx = oldJs.indexOf(startMark);
const tailMatch = oldJs.slice(startIdx >= 0 ? startIdx : 0).match(/;\r?\n\s*function byId\(/);
if (startIdx < 0 || !tailMatch) {
  throw new Error('farm/js/data.js layout changed; refusing to overwrite blindly (keep a backup check first).');
}
const tailStart = (startIdx >= 0 ? startIdx : 0) + tailMatch.index;
const header = oldJs.slice(0, startIdx + startMark.length);
const tail = oldJs.slice(tailStart); // begins with ';' before helper functions
const nextJs = `${header}${JSON.stringify(catalog, null, 2)}${tail}`;
if (nextJs !== oldJs) {
  fs.writeFileSync(dataJsPath, nextJs, 'utf8');
  report.dataJsSynced = true;
}

// 2. Sync the 5 engine files from server engine to client engine folder.
for (const name of ['engine-farm.js', 'engine-inn.js', 'engine-pond.js', 'engine-ranch.js', 'engine-state.js']) {
  const from = path.join(srcDir, 'app', 'farm-engine', name);
  const to = path.join(farmClientJs, name);
  const buf = fs.readFileSync(from);
  const prev = fs.existsSync(to) ? fs.readFileSync(to) : null;
  if (!prev || !prev.equals(buf)) {
    fs.writeFileSync(to, buf);
    report.enginesSynced.push(name);
  }
}

// 3. Optional static asset version bump.
function replaceInFile(absPath, regex, replacement, label) {
  const before = fs.readFileSync(absPath, 'utf8');
  let count = 0;
  const after = before.replace(regex, (...args) => {
    count += 1;
    return typeof replacement === 'function' ? replacement(...args) : replacement;
  });
  if (after !== before) fs.writeFileSync(absPath, after, 'utf8');
  report.bumped[label] = count;
}

if (bumpVersion) {
  const versionFile = path.join(srcDir, 'VERSION.txt');
  let vText = fs.readFileSync(versionFile, 'utf8');
  if (/^UI\/线上版本：.*$/m.test(vText)) {
    vText = vText.replace(/^UI\/线上版本：.*$/m, `UI/线上版本：${bumpVersion}`);
  } else {
    vText = vText.replace(/^\d{8}-\d+$/m, bumpVersion);
  }
  fs.writeFileSync(versionFile, vText, 'utf8');
  report.bumped.versionTxt = bumpVersion;

  replaceInFile(path.join(passDir, 'index.html'), /\?v=[0-9A-Za-z._-]+/g, `?v=${bumpVersion}`, 'pass/index.html');
  replaceInFile(path.join(passDir, 'app.js'), /\?v=[0-9A-Za-z._-]+/g, `?v=${bumpVersion}`, 'pass/app.js');
  const showcaseHtml = path.join(passDir, 'showcase.html');
  if (fs.existsSync(showcaseHtml)) {
    replaceInFile(showcaseHtml, /\?v=[0-9A-Za-z._-]+/g, `?v=${bumpVersion}`, 'pass/showcase.html');
  }
  replaceInFile(path.join(farmClientDir, 'index.html'), /\?v=[0-9A-Za-z._-]+/g, `?v=${bumpVersion}`, 'farm/index.html');

  // @import url('css/base.css') -> @import url('css/base.css?v=<version>')
  replaceInFile(
    path.join(farmClientDir, 'styles.css'),
    /@import\s+url\((['"]?)([^'")]+)\1\)/g,
    (_m, _q, urlPath) => {
      const clean = urlPath.split('?')[0];
      return `@import url('${clean}?v=${bumpVersion}')`;
    },
    'farm/styles.css @imports',
  );
}

console.log(JSON.stringify(report, null, 2));
