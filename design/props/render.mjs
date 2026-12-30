/**
 * 房间物件和官方没有的收藏品：用 three.js 搭模型，渲染成透明底 PNG。
 * node design/props/render.mjs three目录 relics或props 输出目录 [只画这几件，逗号隔开] [浏览器程序]
 * relics 是收藏品，交给 design/icons；props 是房间物件，交给同目录的 bake.py。
 * three 放在仓库外（npm pack three@0.170.0），不提交。
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const [three, set, out, only = '', browser = EDGE] = process.argv.slice(2);
const TYPES = { '.js': 'text/javascript', '.html': 'text/html;charset=utf-8' };
fs.mkdirSync(out, { recursive: true });
let count = 0;

async function bodyOf(request) {
  const parts = [];
  for await (const part of request) parts.push(part);
  return Buffer.concat(parts);
}

function fileOf(pathname) {
  if (pathname === '/') return path.join(import.meta.dirname, 'page.html');
  if (pathname.startsWith('/three/')) return path.join(three, path.normalize(pathname.slice(7)));
  return path.join(import.meta.dirname, path.normalize(pathname));
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (url.pathname === '/save') {
    fs.writeFileSync(path.join(out, `${path.basename(url.searchParams.get('name'))}.png`), await bodyOf(request));
    count += 1;
    response.end();
    return;
  }
  if (url.pathname === '/done') {
    console.log(`画好 ${count} 件`, String(await bodyOf(request)));
    response.end();
    child.kill();
    server.close();
    server.closeAllConnections();
    return;
  }
  fs.readFile(fileOf(url.pathname), (error, data) => {
    response.writeHead(error ? 404 : 200, { 'content-type': TYPES[path.extname(url.pathname) || '.html'] || 'text/plain' });
    response.end(data);
  });
});

await new Promise((ready) => { server.listen(0, '127.0.0.1', ready); });
const child = spawn(browser, [
  '--headless=new', '--no-first-run', '--ignore-gpu-blocklist', `--user-data-dir=${path.resolve(out, '.profile')}`,
  `http://127.0.0.1:${server.address().port}/?set=${set}&only=${encodeURIComponent(only)}`,
], { stdio: 'ignore' });
