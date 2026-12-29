#!/usr/bin/env node
/**
 * 图标只有这一份定义：改了构图或颜色就在仓库根目录运行 node design/icon/make-icon.mjs，网页和安卓要的格式全部重新生成。
 * 画的是德克萨斯的面部特写，浅底加一道琥珀色斜带；人物一直画到底，带黑边的大字直接压在衣服和头发上，中间没有分隔。人物来自 texas.webp（由 make-face.py 做）。
 *
 * 输出：
 *   网页 public/_v024/minigames/pass/ 的 icon-180.png、icon-512.png、icon-mask-512.png（留出系统裁切的边），
 *     以及不带字、小尺寸也看得清的 face.webp 和 favicon.png
 *   安卓 android/res/ 的 drawable/icon_back.xml、drawable-xxxhdpi/icon_front.webp、icon_mono.webp（安卓 13 起跟随壁纸配色）
 * 位图用本机的 Edge 或 Chrome 画，需要 Node 22 以上。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openPage } from '../../tools/browser.mjs';
import { BIG } from '../../public/_v024/minigames/pass/intro-title.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const web = path.join(root, 'public/_v024/minigames/pass');
const droid = path.join(root, 'android/res');
const texas = `data:image/webp;base64,${fs.readFileSync(path.join(here, 'texas.webp')).toString('base64')}`;

const INK = '#14171c';
const AMBER = '#ffb400';
/** 画布以 512×512 为准，view 是实际画出来的范围。figure 是人物的位置和边长，word 是字的基线和缩放。 */
const FULL = { view: [0, 0, 512], figure: [-176, -84, 950], word: [490, 0.118] };
/** 系统会裁成圆形或圆角，四周多画一圈，字往上提、缩小一点，免得被切掉。安卓的图标画布正好是可见范围的 1.5 倍。 */
const SAFE = { view: [-128, -128, 768], figure: [-156, -66, 897], word: [446, 0.1] };
const MASK = { ...SAFE, view: [-64, -64, 640] };
/** 不带字的脸部特写，给顶栏、标签页和默认头像。 */
const FACE = { view: [0, 0, 512], figure: [-306, -226, 1336] };

/** 浅底和琥珀色斜带，一直画到画布外面。 */
const ground = `<linearGradient id="paper" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d0d8"/></linearGradient>
  <path d="M-128-128H640V640H-128Z" fill="url(#paper)"/>
  <path d="M354-128H640V640H135Z" fill="${AMBER}"/><path d="M322-128H338L119 640H103Z" fill="${INK}"/>`;

function svg({ view: [x, y, size], figure, word }, layers = 'all') {
  const parts = layers === 'front' ? [] : [ground];
  parts.push(`<image href="${texas}" x="${figure[0]}" y="${figure[1]}" width="${figure[2]}" height="${figure[2]}"/>`);
  if (word) {
    const [line, scale] = word;
    const at = `translate(${256 - BIG.wide * scale / 2} ${line}) scale(${scale})`;
    // 黑边往右下多压一层，字像贴在前面的一块；它和深色的衣服、头发连成一片，看不出边界。
    parts.push(`<g transform="${at}" fill="${INK}" stroke="${INK}"><path transform="translate(60 70)" stroke-width="260" d="${BIG.path}"/>
      <path stroke-width="150" d="${BIG.path}"/></g><path transform="${at}" fill="#fff" d="${BIG.path}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${size} ${size}">${parts.join('')}</svg>`;
}

/** 安卓图标的底层：和 ground 一样的浅底和斜带，画布 108 对应 768。 */
const back = `<?xml version="1.0" encoding="utf-8"?>
<!-- 图标底板：浅底和琥珀色斜带。由 design/icon/make-icon.mjs 生成，不要手改 -->
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="768" android:viewportHeight="768">
    <path android:fillColor="#E6EAEE" android:pathData="M0,0H768V768H0Z" />
    <path android:fillColor="${AMBER.toUpperCase()}" android:pathData="M482,0H768V768H263Z" />
    <path android:fillColor="${INK.toUpperCase()}" android:pathData="M450,0H466L247,768H231Z" />
</vector>
`;

/** 在页面里把 SVG 画成位图。mono 为真时只留形状：越黑越实，脸和字是镂空的。 */
async function paint(source, size, type, mono) {
  const image = new Image(size, size);
  image.src = `data:image/svg+xml,${encodeURIComponent(source.replace('<svg ', `<svg width="${size}" height="${size}" `))}`;
  await image.decode();
  const canvas = Object.assign(document.createElement('canvas'), { width: size, height: size });
  const pen = canvas.getContext('2d');
  pen.drawImage(image, 0, 0, size, size);
  if (mono) {
    const shot = pen.getImageData(0, 0, size, size);
    for (let at = 0; at < shot.data.length; at += 4) {
      const [r, g, b, a] = shot.data.subarray(at, at + 4);
      const light = (r * 0.3 + g * 0.59 + b * 0.11) / 255;
      shot.data.set([255, 255, 255, a * Math.min(1, Math.max(0, (0.52 - light) / 0.12))], at);
    }
    pen.putImageData(shot, 0, 0);
  }
  return canvas.toDataURL(type, 0.92);
}

const jobs = [
  [path.join(web, 'icon-180.png'), svg(FULL), 180],
  [path.join(web, 'icon-512.png'), svg(FULL), 512],
  [path.join(web, 'icon-mask-512.png'), svg(MASK), 512],
  [path.join(web, 'favicon.png'), svg(FACE), 64],
  [path.join(web, 'face.webp'), svg(FACE), 240],
  [path.join(droid, 'drawable-xxxhdpi/icon_front.webp'), svg(SAFE, 'front'), 432],
  [path.join(droid, 'drawable-xxxhdpi/icon_mono.webp'), svg(SAFE, 'front'), 432, true],
];

fs.mkdirSync(path.join(droid, 'drawable-xxxhdpi'), { recursive: true });
fs.writeFileSync(path.join(droid, 'drawable/icon_back.xml'), back);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-icon-'));
const page = await openPage('about:blank', profile);
try {
  for (const [file, source, size, mono = false] of jobs) {
    const type = file.endsWith('.png') ? 'image/png' : 'image/webp';
    const url = await page.evaluate(`(${paint})(${JSON.stringify(source)}, ${size}, '${type}', ${mono})`);
    fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'));
  }
} finally {
  await page.close();
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
console.log('图标已全部重新生成。');
