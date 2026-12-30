/**
 * 本地预览：npm run dev。一条命令同时启动服务端和网页，不用装 nginx，只用于开发。
 * 网页的路径和转发规则跟 deploy/ark-game.nginx.conf 一致。
 *
 *   ARK_DEV_PORT  网页端口，默认 8080
 *   ARK_DEV_HOST  网页监听地址，默认 127.0.0.1；想用手机在同一个局域网里看，设为 0.0.0.0
 *   ARK_DB_PATH   数据库，默认 data/dev.sqlite，删掉就从头开始
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const HOME = '/_v024/minigames/pass/';
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

process.env.ARK_DB_PATH ||= path.join(root, 'data', 'dev.sqlite');
process.env.ARK_LOG_LEVEL ||= 'warn';
process.env.ARK_HOST = '127.0.0.1';

function forward(req, res, port) {
  const headers = { ...req.headers, 'x-forwarded-for': req.socket.remoteAddress, 'x-forwarded-proto': 'http' };
  const upstream = http.request({ host: '127.0.0.1', port, method: req.method, path: req.url.slice(HOME.length - 1), headers }, (reply) => {
    res.writeHead(reply.statusCode, reply.headers);
    reply.pipe(res);
  });
  upstream.on('error', () => {
    if (res.headersSent) res.destroy();
    else res.writeHead(502).end();
  });
  req.pipe(upstream);
}

function sendFile(res, pathname) {
  let file;
  try {
    file = path.join(publicDir, decodeURIComponent(pathname));
  } catch {
    return res.writeHead(400).end();
  }
  if (pathname.endsWith('/')) file = path.join(file, 'index.html');
  // 不能走出 public/，也不给点开头的文件。
  const inside = path.relative(publicDir, file);
  if (path.isAbsolute(inside) || inside.split(path.sep).some((part) => part.startsWith('.'))) return res.writeHead(404).end();
  // 目录要以 / 结尾，页面里的相对路径才对；nginx 也是这样跳转的。
  if (fs.existsSync(path.join(file, 'index.html'))) return res.writeHead(301, { Location: `${pathname}/` }).end();
  const stream = fs.createReadStream(file);
  stream.on('open', () => {
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    stream.pipe(res);
  });
  stream.on('error', () => {
    if (res.headersSent) res.destroy();
    else res.writeHead(404).end();
  });
  res.on('close', () => stream.destroy());
}

console.log(fs.existsSync(process.env.ARK_DB_PATH) ? '正在启动……' : '第一次启动，要先生成一周的行情，等十几秒……');
const { config } = await import('./config.js');
try {
  await import('./server.js');
} catch (error) {
  if (!/better.sqlite3|fastify/i.test(error.message)) throw error;
  console.error(`依赖没装好：${error.message}\n用 Node.js 20、22 或 23 运行 npm ci 再试，现在是 ${process.version}。`);
  process.exit(1);
}

const web = http.createServer((req, res) => {
  const pathname = req.url.split('?')[0];
  if (pathname.startsWith(`${HOME}api/`)) forward(req, res, config.port);
  else if (pathname === '/') res.writeHead(302, { Location: HOME }).end();
  else if (pathname === '/favicon.ico') res.writeHead(302, { Location: `${HOME}favicon.png` }).end();
  else sendFile(res, pathname);
});
web.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE' ? '网页端口被占用了，用环境变量 ARK_DEV_PORT 换一个。' : error);
  process.exit(1);
});
web.listen(Number(process.env.ARK_DEV_PORT || 8080), process.env.ARK_DEV_HOST || '127.0.0.1', () => {
  console.log(`打开 http://127.0.0.1:${web.address().port}${HOME}`);
});
