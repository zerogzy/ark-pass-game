/**
 * 把小人的某一刻画成透明底 PNG。
 * node design/units/still.mjs 任务单.json 输出目录 [浏览器程序]
 * 任务：{ out, id, clip, at（0–1，不写就是命中那一刻）, scale（一个骨架单位几像素）, flip }
 * 顺手写一份 roots.json：每张图里脚底中心的位置，裁图时按它对齐。
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const [list, out, browser = EDGE] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, '../../public');
const TYPES = { '.js': 'text/javascript', '.html': 'text/html;charset=utf-8' };
const roots = {};
fs.mkdirSync(out, { recursive: true });

async function bodyOf(request) {
  const parts = [];
  for await (const part of request) parts.push(part);
  return Buffer.concat(parts);
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (url.pathname === '/save') {
    const name = path.basename(url.searchParams.get('name'));
    fs.writeFileSync(path.join(out, `${name}.png`), await bodyOf(request));
    roots[name] = url.searchParams.get('root').split(',').map(Number);
    response.end();
    return;
  }
  if (url.pathname === '/done') {
    const troubles = JSON.parse(await bodyOf(request));
    fs.writeFileSync(path.join(out, 'roots.json'), JSON.stringify(roots));
    console.log(`画好 ${Object.keys(roots).length} 张`, troubles.join('\n'));
    response.end();
    child.kill();
    server.close();
    server.closeAllConnections();
    return;
  }
  const file = url.pathname === '/' ? path.join(import.meta.dirname, 'still.html')
    : url.pathname === '/jobs' ? list : path.join(root, path.normalize(url.pathname));
  fs.readFile(file, (error, data) => {
    response.writeHead(error ? 404 : 200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    response.end(data);
  });
});

await new Promise((ready) => { server.listen(0, '127.0.0.1', ready); });
const child = spawn(browser, [
  '--headless=new', '--no-first-run', '--ignore-gpu-blocklist', `--user-data-dir=${path.resolve(out, '.profile')}`,
  `http://127.0.0.1:${server.address().port}/`,
], { stdio: 'ignore' });
