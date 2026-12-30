/**
 * 本地预览 app/dev.js 的测试：网页、接口转发、越界路径。npm test 运行。
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-dev-'));
const freePort = async () => {
  const probe = net.createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const { port } = probe.address();
  probe.close();
  await once(probe, 'close');
  return port;
};
const [api, web] = [await freePort(), await freePort()];
const child = spawn(process.execPath, [path.resolve('app/dev.js')], {
  env: { ...process.env, ARK_PORT: String(api), ARK_DEV_PORT: String(web), ARK_DEV_HOST: '', ARK_DB_PATH: path.join(root, 'dev.sqlite'), ARK_FX_ENABLED: 'false' },
  stdio: ['ignore', 'pipe', 'inherit'],
});
after(async () => {
  child.kill();
  if (child.exitCode === null && child.signalCode === null) await once(child, 'exit');
  fs.rmSync(root, { recursive: true, force: true });
});
await Promise.race([
  new Promise((resolve) => child.stdout.on('data', (text) => String(text).includes('打开 http') && resolve())),
  once(child, 'exit').then(() => { throw new Error('没启动起来'); }),
]);

// 不用 fetch：它会先把路径里的 .. 化简掉。
const get = async (url, options = {}) => {
  const req = http.request({ host: '127.0.0.1', port: web, path: url, ...options }).end(options.body);
  const [res] = await once(req, 'response');
  const chunks = [];
  for await (const chunk of res) chunks.push(chunk);
  return { status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) };
};
const HOME = '/_v024/minigames/pass/';

test('打开根路径跳到游戏，页面和图片都能取到', async () => {
  const jump = await get('/');
  assert.equal(jump.status, 302);
  assert.equal(jump.headers.location, HOME);
  const page = await get(HOME);
  assert.equal(page.status, 200);
  assert.match(page.headers['content-type'], /text\/html/);
  assert.match(String(page.body), /app\.js/);
  const image = await get(`${HOME}media/thumbs/char_002_amiya_1.webp?v=7`);
  assert.equal(image.status, 200);
  assert.equal(image.headers['content-type'], 'image/webp');
});

test('页面引用的图标都在，浏览器自己要的 favicon.ico 也有', async () => {
  const jump = await get('/favicon.ico');
  assert.equal(jump.status, 302);
  assert.equal(jump.headers.location, `${HOME}favicon.png`);
  const urls = new Set([jump.headers.location]);
  const add = (from, list) => list.forEach((url) => urls.add(new URL(url, `http://dev${from}`).pathname));
  for (const page of ['', 'showcase.html', 'farm/', 'duel/', 'expedition/']) {
    const icons = [...String((await get(`${HOME}${page}`)).body).matchAll(/<link rel="(?:apple-touch-)?icon" href="([^"]+)"/g)].map(([, url]) => url);
    assert.ok(icons.length > 0, page);
    add(`${HOME}${page}`, icons);
  }
  add(HOME, JSON.parse((await get(`${HOME}manifest.webmanifest`)).body).icons.map((icon) => icon.src));
  for (const url of urls) {
    const image = await get(url);
    assert.equal(image.status, 200, url);
    assert.equal(image.headers['content-type'], 'image/png', url);
  }
});

test('农庄页有没有斜杠都能打开，图片能取到', async () => {
  const jump = await get(`${HOME}farm`);
  assert.equal(jump.status, 301);
  assert.equal(jump.headers.location, `${HOME}farm/`);
  const page = await get(`${HOME}farm/`);
  assert.equal(page.status, 200);
  for (const [, url] of String(page.body).matchAll(/(?:src|href)="((?:css|js)\/[^"]+)"/g)) assert.equal((await get(`${HOME}farm/${url}`)).status, 200, url);
  const image = await get(`${HOME}farm/assets/customers/yifeng.webp`);
  assert.equal(image.headers['content-type'], 'image/webp');
});

test('两个新玩法的页面能打开，引用的脚本和样式都在', async () => {
  for (const mode of ['duel', 'expedition']) {
    const page = await get(`${HOME}${mode}/`);
    assert.equal(page.status, 200, mode);
    const files = [...String(page.body).matchAll(/(?:src|href)="([^"]+\.(?:css|js)[^"]*)"/g)].map(([, url]) => url);
    assert.ok(files.length > 0, mode);
    for (const url of files) assert.equal((await get(new URL(url, `http://dev${HOME}${mode}/`).pathname)).status, 200, `${mode} ${url}`);
  }
});

test('接口转发到服务端，登录状态能带上', async () => {
  const catalog = await get(`${HOME}api/catalog`);
  assert.equal(catalog.status, 200);
  assert.ok(JSON.parse(catalog.body).cards.length > 0);
  const post = (name, headers = {}) => get(`${HOME}api/${name}`, { method: 'POST', body: '{}', headers: { 'Content-Type': 'application/json', 'X-RI-Device': 'd'.repeat(32), ...headers } });
  const guest = await post('guest');
  assert.equal(guest.status, 200);
  const cookie = guest.headers['set-cookie'][0].split(';')[0];
  const state = await post('state', { Cookie: cookie, 'X-RI-Player': JSON.parse(guest.body).player });
  assert.equal(state.status, 200);

  assert.equal((await post('play_summary')).status, 401);
  const summary = await post('play_summary', { Cookie: cookie });
  assert.equal(summary.status, 200);
  assert.deepEqual(Object.keys(JSON.parse(summary.body)), ['duel', 'expedition']);
});

test('走不出 public 目录，奇怪的路径也不会让它停掉', async () => {
  for (const url of ['/../package.json', '/%2e%2e/package.json', '/..%5cpackage.json', '/_v024/../../package.json', '//package.json', '/.git/config', '/_v024/']) {
    assert.equal((await get(url)).status, 404, url);
  }
  assert.equal((await get('/%zz')).status, 400);
  assert.equal((await get(HOME)).status, 200);
});
