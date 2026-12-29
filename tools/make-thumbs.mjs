#!/usr/bin/env node
/**
 * 重画仓库、图鉴和抽卡结果里用的小图 media/thumbs/<干员>_<阶段>.webp：和点开的 3D 卡是同一套画法，正对着看的样子。
 * 改了卡面的画法（着色器、立体字、星级）或者加了新卡，就跑一遍，再把 app/catalog.js 的 ART_VERSION 加 1。
 *
 *   node tools/make-thumbs.mjs [--only-new] [--cards=char_113_cqbw:3,char_350_surtr:3] [--jobs=3]
 *
 * --only-new 只补还没有的，--cards 只画点名的，--jobs 是同时开几个浏览器。用本机的 Edge 或 Chrome，找不到时用环境变量 ARK_BROWSER 指定。
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCatalogPayload } from '../app/catalog.js';
import { TYPES, openPage, untilReady } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'public/_v024/minigames/pass');
const folder = path.join(site, 'media/thumbs');
const option = (name) => process.argv.find((arg) => arg.startsWith(`--${name}=`))?.split('=')[1];
const fileOf = (card) => path.join(folder, `${card.id}_${card.stage}.webp`);

const picked = option('cards')?.split(',');
const queue = getCatalogPayload().cards.filter((card) => (picked ? picked.includes(card.key) : !process.argv.includes('--only-new') || !fs.existsSync(fileOf(card))));
const total = queue.length;
if (!total) {
  console.log('没有要画的小图。');
  process.exit(0);
}

function serve(req, res) {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const file = url === '/thumbs' ? path.join(root, 'tools/make-thumbs.html') : path.join(site, url.replace(/^\/site\//, ''));
  fs.readFile(file, (error, body) => {
    if (error || url.includes('..')) res.writeHead(404).end();
    else res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(body);
  });
}

/** 同一张卡每次画出来都一样，不同的卡花纹错开。 */
const seedOf = (key) => [...key].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 99991, 7);

function sheetOf(card) {
  return {
    rarity: card.rarity, stars: card.stars, prism: card.prism, finish: 0, name: card.name, title: card.title, sub: '',
    image: card.face, fallback: `./media/cards/${card.id}.jpg`, cutout: card.art, pair: card.pair, serial: false, wear: 0, seed: seedOf(card.key),
  };
}

const server = http.createServer(serve);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
fs.mkdirSync(folder, { recursive: true });
let done = 0;

async function work() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-thumbs-'));
  const page = await openPage(`http://127.0.0.1:${server.address().port}/thumbs`, profile);
  try {
    await untilReady(page);
    for (let card = queue.shift(); card; card = queue.shift()) {
      const url = await page.evaluate(`shoot(${JSON.stringify(sheetOf(card))}, 14)`);
      if (!url.startsWith('data:image/webp')) throw new Error('这个浏览器存不了 webp。');
      fs.writeFileSync(fileOf(card), Buffer.from(url.split(',')[1], 'base64'));
      done += 1;
      if (done % 50 === 0 || done === total) console.log(`${done} / ${total}`);
    }
  } finally {
    await page.close();
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
}

try {
  await Promise.all(Array.from({ length: Math.min(total, Number(option('jobs')) || 3) }, work));
} finally {
  server.close();
}
