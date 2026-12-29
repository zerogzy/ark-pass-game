#!/usr/bin/env node
/**
 * 着色器新旧对比：同一张卡、同一时刻、同一角度，量每帧耗时并逐像素比较。只用于开发。
 *
 *   node tools/shader-bench.mjs [基准提交，默认是本分支从 main 分出来的地方] [--cards=流火,猩红] [--shots=目录]
 *
 * 用本机的 Edge 或 Chrome 无头运行，走真实显卡；找不到时用环境变量 ARK_BROWSER 指定。
 * 需要 Node 22 以上（用内置的 WebSocket）。像素差是 0–255 的色阶，2 以内肉眼看不出。
 */
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCard } from '../app/catalog.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = 'public/_v024/minigames/pass';
const option = (name) => process.argv.find((arg) => arg.startsWith(`--${name}=`))?.split('=')[1];
const base = process.argv.slice(2).find((arg) => !arg.startsWith('--'))
  || execFileSync('git', ['merge-base', 'main', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim().slice(0, 7);

/** 名称：[卡片, 款式, 磨损]。每种着色器、有无磨损都占到。 */
const SAMPLES = {
  普通素面: ['char_240_wyvern:1', 0, 0.02],
  普通珠光旧: ['char_192_falco:1', 2, 0.45],
  立体: ['char_355_ethan:2', 2, 0.1],
  星河: ['char_250_phatom:1', 3, 0.2],
  流火: ['char_250_phatom:2', 3, 0.12],
  日冕很旧: ['char_197_poca:2', 1, 0.9],
  猩红: ['char_400_weedy:3', 0, 0.05],
  幻晶: ['char_113_cqbw:4', 4, 0.3],
};

const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

function serve(req, res) {
  const [, side, ...rest] = decodeURIComponent(req.url.split('?')[0]).split('/');
  const file = rest.join('/');
  try {
    let body;
    if (side === 'bench') body = fs.readFileSync(path.join(root, 'tools/shader-bench.html'));
    else if (file.split('/').includes('..')) throw new Error('路径不对');
    else if (side === 'old' && file.endsWith('.js')) body = execFileSync('git', ['show', `${base}:${site}/${file}`], { cwd: root, maxBuffer: 1 << 26 });
    else body = fs.readFileSync(path.join(root, site, file));
    res.writeHead(200, { 'Content-Type': side === 'bench' ? 'text/html' : TYPES[path.extname(file)] || 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}

function browserPath() {
  const spots = [
    process.env.ARK_BROWSER,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ];
  const found = spots.find((spot) => spot && fs.existsSync(spot));
  if (!found) throw new Error('找不到 Edge 或 Chrome，用环境变量 ARK_BROWSER 指定。');
  return found;
}

/** 打开网址，返回在页面里执行表达式的函数。 */
async function openPage(url, profile) {
  const child = spawn(browserPath(), [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--ignore-gpu-blocklist', '--mute-audio', url,
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  const port = await new Promise((resolve, reject) => {
    let text = '';
    child.stderr.on('data', (chunk) => {
      text += chunk;
      const found = text.match(/ws:\/\/127\.0\.0\.1:(\d+)/);
      if (found) resolve(found[1]);
    });
    child.on('exit', () => reject(new Error(`浏览器没有启动：${text.slice(-400)}`)));
  });
  let target;
  for (let tries = 0; !target && tries < 50; tries++) {
    const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    target = pages.find((page) => page.type === 'page' && page.url.startsWith(url));
    if (!target) await new Promise((resolve) => setTimeout(resolve, 100));
  }
  if (!target) throw new Error('测速页没有打开。');
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });

  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const { id, result } = JSON.parse(data);
    waiting.get(id)?.(result);
    waiting.delete(id);
  };
  let last = 0;
  const evaluate = async (expression) => {
    last += 1;
    const id = last;
    const reply = new Promise((resolve) => waiting.set(id, resolve));
    socket.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
    const { result, exceptionDetails } = await reply;
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
    return result.value;
  };
  return { evaluate, close: () => new Promise((resolve) => {
    child.once('exit', resolve);
    child.kill();
  }) };
}

function cardOf([key, finish, wear]) {
  const card = getCard(key);
  return {
    rarity: card.rarity, stars: card.stars, prism: card.prism, finish, name: card.name, title: card.title, sub: 'No.1234',
    image: card.face, serial: 1234, cutout: card.art, pair: card.pair, wear, seed: 73519,
  };
}

const server = http.createServer(serve);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-bench-'));
const page = await openPage(`http://127.0.0.1:${server.address().port}/bench`, profile);
try {
  for (let tries = 0; await page.evaluate('document.title') !== 'ready'; tries++) {
    if (tries > 100) throw new Error('测速页没有加载好，检查脚本有没有语法错误。');
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  const wanted = option('cards')?.split(',') || Object.keys(SAMPLES);
  const rows = [];
  for (const name of wanted) {
    if (!SAMPLES[name]) throw new Error(`没有「${name}」，可选：${Object.keys(SAMPLES).join('、')}`);
    const { gpu, views } = await page.evaluate(`run(${JSON.stringify(cardOf(SAMPLES[name]))}, { frames: 25, rounds: 5 })`);
    if (!rows.length) console.log(`显卡：${gpu}\n基准：${base}\n`);
    for (const [view, { shots, ...data }] of Object.entries(views)) {
      rows.push(data);
      const saved = Math.round((1 - data.new / data.old) * 100);
      console.log(`${name} ${view}：${data.old.toFixed(3)} → ${data.new.toFixed(3)} 毫秒（省 ${saved}%）；色差 最大 ${data.max}，平均 ${data.mean.toFixed(3)}，超过 2 的 ${data.over2} 个，超过 8 的 ${data.over8} 个`);
      if (option('shots')) {
        fs.mkdirSync(option('shots'), { recursive: true });
        for (const side of ['old', 'new']) fs.writeFileSync(path.join(option('shots'), `${name}-${view}-${side}.png`), Buffer.from(shots[side].split(',')[1], 'base64'));
      }
    }
  }
  const total = (side) => rows.reduce((sum, row) => sum + row[side], 0);
  console.log(`\n合计省 ${Math.round((1 - total('new') / total('old')) * 100)}%，最大色差 ${Math.max(...rows.map((row) => row.max))}`);
} finally {
  await page.close();
  server.close();
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
