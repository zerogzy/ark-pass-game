#!/usr/bin/env node
/**
 * 图标只有这一份定义：改了形状或颜色就在仓库根目录运行 node design/icon/make-icon.mjs，网页和安卓要的格式全部重新生成。
 * 画的是一张带翼的通行证：中间是有挂绳孔、尖底的卡，卡心是一块琥珀色晶体（缘元），两侧各三片硬切的翼刃。全部自己画，不含官方标志。
 *
 * 输出：
 *   网页 public/_v024/minigames/pass/ 的 favicon.svg（切角底板）、emblem.svg（只有徽记，透明底）、
 *     icon-180.png、icon-512.png（铺满）、icon-mask-512.png（留出系统裁切的边）
 *   安卓 android/res/drawable/ 的 icon_back.xml、icon_card.xml、icon_mono.xml、splash_icon.xml
 * PNG 用本机的 Edge 或 Chrome 画，需要 Node 22 以上。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openPage } from '../../tools/browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const web = path.join(root, 'public/_v024/minigames/pass');
const droid = path.join(root, 'android/res/drawable');

/** 画布 512×512。翼刃和卡框左亮右暗，像光从左上照过来；每片翼刃再分成上下两个切面。 */
const COLOR = {
  back: '#12161c', side: '#1a2028', line: '#ffffff', hole: '#0c0f13',
  left: ['#ffffff', '#c4cdd7'], right: ['#a3aebb', '#667280'],
  gem: ['#fff3c4', '#ffc21a', '#ffab00', '#c96f00'],
};
const CENTER = [256, 267];
/** 每片翼刃：尖、根部上角、根部下角、下缘的缺口。只写左边，右边镜像。 */
const BLADES = [
  [[44, 86], [178, 168], [178, 240], [106, 196]],
  [[78, 206], [178, 262], [178, 322], [126, 284]],
  [[112, 318], [178, 344], [178, 392], [146, 364]],
];
const GEM = { x: 256, y: 268, wide: 36, tall: 112 };
const SLOT = [[228, 92], [284, 92], [284, 105], [228, 105]];

/** 卡的外形：上面两角切掉，下面收成尖。 */
const cardOf = (left, right, top, bottom, cut, tip) => [
  [left + cut, top], [right - cut, top], [right, top + cut], [right, bottom - tip],
  [256, bottom], [left, bottom - tip], [left, top + cut],
];
const OUTER = cardOf(192, 320, 76, 458, 24, 64);
const INNER = cardOf(210, 302, 122, 433, 16, 46);
const mirror = (points) => points.map(([x, y]) => [512 - x, y]);

function emblem() {
  const shapes = [];
  const add = (fill, ...points) => shapes.push({ fill, points });
  for (const [tip, high, low, notch] of BLADES) {
    const middle = [high[0], (high[1] + low[1]) / 2];
    for (const [flip, tone] of [[(points) => points, COLOR.left], [mirror, COLOR.right]]) {
      add(tone[0], ...flip([tip, high, middle]));
      add(tone[1], ...flip([tip, middle, low, notch]));
    }
  }
  add(COLOR.left[0], ...OUTER);
  add(COLOR.right[0], [256, 76], [296, 76], [320, 100], [320, 394], [256, 458]);
  add(COLOR.hole, ...INNER);
  add(COLOR.hole, ...SLOT);
  const { x, y, wide, tall } = GEM;
  const [top, bottom, fold] = [[x, y - tall], [x, y + tall], [x, y - 14]];
  const [west, east] = [[x - wide, y - 26], [x + wide, y - 26]];
  [[top, fold, west], [top, east, fold], [west, fold, bottom], [east, bottom, fold]].forEach((points, index) => add(COLOR.gem[index], ...points));
  return shapes;
}

const text = (points) => points.map(([x, y]) => `${+x.toFixed(2)},${+y.toFixed(2)}`).join(' ');
const polygons = (shapes) => shapes.map(({ fill, points }) => `<polygon points="${text(points)}" fill="${fill}"/>`).join('\n  ');
/** 底板上的准星：断开的圆环和四边的短线。 */
const RING = '<circle cx="256" cy="262" r="206" stroke-dasharray="250 60 420 40 300 224"/><path d="M0 262H34M478 262H512M256 0V30M256 482V512"/>';
const deco = `<g fill="none" stroke="${COLOR.line}" stroke-opacity=".2" stroke-width="3">${RING}</g>`;
/** 切角底板，左上和右下各切掉一块。 */
const TILE = [[84, 0], [512, 0], [512, 428], [428, 512], [0, 512], [0, 84]];

function svg({ plate = 'full', scale = 1 } = {}) {
  const clip = plate === 'tile' ? `<clipPath id="tile"><polygon points="${text(TILE)}"/></clipPath>` : '';
  const board = `<rect width="512" height="512" fill="${COLOR.back}"/><path d="M256 0H512V512H256Z" fill="${COLOR.side}"/>${deco}`;
  const back = plate === 'none' ? '' : `<g${clip ? ' clip-path="url(#tile)"' : ''}>${board}</g>`;
  const place = scale === 1 ? '' : ` transform="translate(256 256) scale(${scale}) translate(${-CENTER[0]} ${-CENTER[1]})"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${clip}\n  ${back}\n  <g${place}>${polygons(emblem())}</g>\n</svg>\n`;
}

/** 安卓图标画布 108×108，系统最多裁到中间直径 72 的圆，翼尖要留在里面。 */
const DROID = 0.128;
const seat = ([x, y]) => [54 + (x - CENTER[0]) * DROID, 54 + (y - CENTER[1]) * DROID];
const trace = (points) => `M${points.map((point) => seat(point).map((n) => +n.toFixed(2)).join(',')).join('L')}Z`;
const vector = (note, body) => `<?xml version="1.0" encoding="utf-8"?>
<!-- ${note}。由 design/icon/make-icon.mjs 生成，不要手改 -->
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
${body}
</vector>
`;
const inked = (fill, data, more = '') => `    <path android:fillColor="${fill.toUpperCase()}"${more} android:pathData="${data}" />`;
const card = () => emblem().map(({ fill, points }) => inked(fill, trace(points))).join('\n');

function androidFiles() {
  const board = [inked(COLOR.back, 'M0,0H108V108H0Z'), inked(COLOR.side, 'M54,0H108V108H54Z')];
  board.push('    <path android:strokeColor="#33FFFFFF" android:strokeWidth="0.5" android:pathData="M54,22a32,32 0 0 1 32,32M54,86a32,32 0 0 1 -32,-32M0,54H20M88,54H108M54,0V16M54,92V108" />');
  // 单色图标：翼刃、卡框和晶体是实的，卡面和挂绳孔镂空。
  const whole = [...BLADES.flatMap(([tip, high, low, notch]) => [[tip, high, low, notch], mirror([tip, high, low, notch])]), OUTER, INNER, SLOT];
  const { x, y, wide, tall } = GEM;
  whole.push([[x, y - tall], [x + wide, y - 26], [x, y + tall], [x - wide, y - 26]]);
  // 启动图是一块切角底板加徽记，浅色和深色的启动背景上都看得清。
  const tile = 'M23,14H94V85L85,94H14V23Z';
  return {
    'icon_back.xml': vector('图标底板', board.join('\n')),
    'icon_card.xml': vector('图标主体：带翼的通行证', card()),
    'icon_mono.xml': vector('单色图标，安卓 13 起跟随壁纸配色', inked('#ffffff', whole.map(trace).join(''), ' android:fillType="evenOdd"')),
    'splash_icon.xml': vector('启动图：切角底板加徽记', `${inked(COLOR.back, tile)}\n${card()}`),
  };
}

/** 把一张 SVG 画成 PNG。 */
const paint = (source, size) => `(async () => {
  const image = new Image(${size}, ${size});
  image.src = 'data:image/svg+xml,' + encodeURIComponent(${JSON.stringify(source.replace('<svg ', `<svg width="${size}" height="${size}" `))});
  await image.decode();
  const canvas = Object.assign(document.createElement('canvas'), { width: ${size}, height: ${size} });
  canvas.getContext('2d').drawImage(image, 0, 0, ${size}, ${size});
  return canvas.toDataURL('image/png');
})()`;

fs.writeFileSync(path.join(web, 'favicon.svg'), svg({ plate: 'tile' }));
fs.writeFileSync(path.join(web, 'emblem.svg'), svg({ plate: 'none' }));
for (const [name, body] of Object.entries(androidFiles())) fs.writeFileSync(path.join(droid, name), body);

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-icon-'));
const page = await openPage('about:blank', profile);
try {
  const jobs = { 'icon-180.png': [svg({ scale: 0.92 }), 180], 'icon-512.png': [svg(), 512], 'icon-mask-512.png': [svg({ scale: 0.74 }), 512] };
  for (const [name, [source, size]] of Object.entries(jobs)) {
    const url = await page.evaluate(paint(source, size));
    fs.writeFileSync(path.join(web, name), Buffer.from(url.split(',')[1], 'base64'));
  }
} finally {
  await page.close();
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
console.log('图标已全部重新生成。');
