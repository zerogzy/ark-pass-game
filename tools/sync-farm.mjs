#!/usr/bin/env node
/**
 * 农庄网页端的几份文件是照着别处生成的，改了源头就运行一次：node tools/sync-farm.mjs
 *
 *   app/farm-engine/engine-*.js  →  farm/js/engine-*.js   规则两边用同一份
 *   data/farm-catalog.json       →  farm/js/data.js       数值表，只换 DATA 那一段
 *   farm/css/*.css               →  farm/css/light.css    浅色主题：把深色样式里的颜色按明暗翻过来
 *
 * 只写有变化的文件，并列出来；加 --check 时只检查，有没同步的就以 1 退出。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const engineDir = path.join(root, 'app', 'farm-engine');
const farmDir = path.join(root, 'public', '_v024', 'minigames', 'pass', 'farm');
const cssDir = path.join(farmDir, 'css');
const read = (file) => fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

// ---------- 数值表 ----------

function dataJs(old) {
  const start = old.indexOf('const DATA = ') + 'const DATA = '.length;
  const end = old.search(/;\n\s*function byId\(/);
  if (start < 20 || end < start) throw new Error('data.js 里找不到 DATA 那一段');
  return old.slice(0, start) + JSON.stringify(JSON.parse(read(path.join(root, 'data', 'farm-catalog.json'))), null, 2) + old.slice(end);
}

// ---------- 浅色主题 ----------

/** 夜景插画和上面的字、自带底色的图标和印章，浅色下保持原样。 */
const KEEP_DARK = /\.(map-|pin-|guest-|inn-stage(?!-panel)|inn-scene|inn-slots|patience|dish-picker-label|glyph-token|art-|creature-|brand-mark|title-seal|profile-seal)/;
const DARK_SCENES = 'html[data-theme="light"] .map-card, html[data-theme="light"] .inn-stage';
/** 去掉底色、边框的声明没有颜色，也要带上，不然会被前面规则的浅色版盖住。 */
const CLEARS = /^(background(-color)?|border(-\w+)*|box-shadow): (transparent|none|0)$/;
const COLOR = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi;

function parseColor(text) {
  if (text[0] === '#') {
    const hex = text.length < 6 ? [...text.slice(1)].map((c) => c + c).join('') : text.slice(1);
    const [r, g, b, a = 255] = hex.match(/../g).map((part) => parseInt(part, 16));
    return [r, g, b, a / 255];
  }
  const [r, g, b, a = 1] = text.match(/[\d.]+/g).map(Number);
  return [r, g, b, a];
}
const printColor = ([r, g, b], a) => (a >= 1 ? `#${[r, g, b].map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}` : `rgba(${[r, g, b].map(Math.round).join(', ')}, ${Number(a.toFixed(3))})`);

/** 保持色相，把亮度翻过来：深底变浅底，浅字变深字，对比度大致不变。 */
function flip([r, g, b]) {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  const light = (max + min) / 2;
  const chroma = max - min;
  const saturation = chroma ? chroma / (1 - Math.abs(2 * light - 1)) : 0;
  const target = light < 0.5 ? 0.985 - light * 0.75 : Math.max(0.1, 0.92 - light * 0.88);
  const next = Math.min(saturation, target > 0.8 ? 0.36 : 0.62) * (1 - Math.abs(2 * target - 1));
  const base = target - next / 2;
  return [r, g, b].map((n) => (base + (chroma ? ((n / 255 - min) / chroma) * next : 0)) * 255);
}

function lightValue(property, value) {
  return value.replace(COLOR, (text) => {
    const [r, g, b, a] = parseColor(text);
    if (property === 'text-shadow') return printColor([r, g, b], a * 0.08);
    if (/shadow|filter/.test(property)) return printColor([r, g, b], r + g + b < 180 ? a * 0.3 : a);
    return printColor(flip([r, g, b]), a);
  });
}

const lightSelector = (selector) => selector.split(',').map((part) => {
  const text = part.trim();
  const rooted = text.match(/^(:root|html)([^\s>+~]*)(.*)$/s);
  return rooted ? `html[data-theme="light"]${rooted[2]}${rooted[3]}` : `html[data-theme="light"] ${text}`;
}).join(', ');

/** 逐条规则挑出带颜色的声明，写成浅色版；@media 照原样套着。 */
function lightRules(css) {
  let out = '';
  let at = 0;
  while (at < css.length) {
    const open = css.indexOf('{', at);
    if (open < 0) break;
    let close = open + 1;
    for (let depth = 1; depth; close += 1) depth += css[close] === '{' ? 1 : css[close] === '}' ? -1 : 0;
    const selector = css.slice(at, open).trim().replace(/\s+/g, ' ');
    const body = css.slice(open + 1, close - 1);
    at = close;
    if (/^@(media|supports)/.test(selector)) {
      const inner = lightRules(body);
      if (inner) out += `${selector} {\n${inner}}\n`;
    } else if (selector[0] !== '@' && !KEEP_DARK.test(selector)) {
      const lines = body.split(';').map((line) => line.trim()).filter(Boolean).flatMap((line) => {
        const colon = line.indexOf(':');
        const [property, value] = [line.slice(0, colon).trim(), line.slice(colon + 1).trim().replace(/\s+/g, ' ')];
        const next = lightValue(property, value);
        return next === value && !CLEARS.test(`${property}: ${value}`) ? [] : [`${property}: ${next};`];
      });
      if (lines.length) out += `${lightSelector(selector)} { ${lines.join(' ')} }\n`;
    }
  }
  return out;
}

function lightCss() {
  const order = [...read(path.join(farmDir, 'index.html')).matchAll(/href="css\/([\w-]+\.css)/g)].map((match) => match[1]).filter((name) => name !== 'light.css');
  const [, dark] = read(path.join(cssDir, 'base.css')).match(/:root \{\n([\s\S]*?)\n\}/);
  const vars = dark.split('\n').filter((line) => line.search(COLOR) > 0 && !line.includes('--shadow')).map((line) => line.trim());
  const parts = order.map((name) => `/* ${name} */\n${lightRules(read(path.join(cssDir, name)).replace(/\/\*[\s\S]*?\*\//g, ''))}`);
  return `/* 由 tools/sync-farm.mjs 照着其他样式生成，不要手改。 */\n${parts.join('')}/* 夜景里的字仍用深色主题的颜色 */\n${DARK_SCENES} { ${vars.join(' ')} color: var(--ink); }\n`;
}

// ---------- 写文件 ----------

const checkOnly = process.argv.includes('--check');
const dataFile = path.join(farmDir, 'js', 'data.js');
const targets = [
  ...fs.readdirSync(engineDir).map((name) => [path.join(farmDir, 'js', name), read(path.join(engineDir, name))]),
  [dataFile, dataJs(read(dataFile))],
  [path.join(cssDir, 'light.css'), lightCss()],
];
const stale = targets.filter(([file, text]) => !fs.existsSync(file) || read(file) !== text);
if (!checkOnly) for (const [file, text] of stale) fs.writeFileSync(file, text);
for (const [file] of stale) console.log(`${checkOnly ? '没同步' : '已更新'} ${path.relative(root, file)}`);
if (!stale.length) console.log('农庄网页端已是最新。');
if (checkOnly && stale.length) process.exit(1);
