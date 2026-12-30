/**
 * 认玩家地址的测试：真的服务端进程，前面放一层照 nginx 那样「在后面追加」的代理，伪造 X-Forwarded-For 也绕不过限流。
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
import { config, proxyHops } from '../app/config.js';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-proxy-'));
const LIMIT = 4;
const closing = [];
after(async () => {
  for (const close of closing) await close();
  fs.rmSync(dir, { recursive: true, force: true });
});

const freePort = async () => {
  const probe = net.createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const { port } = probe.address();
  probe.close();
  await once(probe, 'close');
  return port;
};

async function startServer(name, extra) {
  const port = await freePort();
  const env = {
    ...process.env, ARK_HOST: '127.0.0.1', ARK_PORT: String(port), ARK_DB_PATH: path.join(dir, `${name}.sqlite`),
    ARK_MARKET_ENABLED: 'false', ARK_FX_ENABLED: 'false', ARK_LOG_LEVEL: 'warn', ARK_LOGIN_RATE_LIMIT: String(LIMIT), ARK_GUEST_RATE_LIMIT: String(LIMIT), ...extra,
  };
  if (!('ARK_TRUST_PROXY' in extra)) delete env.ARK_TRUST_PROXY;
  const child = spawn(process.execPath, [path.resolve('app/server.js')], { env, stdio: ['ignore', 'ignore', 'inherit'] });
  closing.push(async () => {
    child.kill();
    if (child.exitCode === null && child.signalCode === null) await once(child, 'exit');
  });
  for (let i = 0; i < 300; i += 1) {
    if (await fetch(`http://127.0.0.1:${port}/healthz`).then((res) => res.ok, () => false)) return port;
    if (child.exitCode !== null) break;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('服务没起来');
}

/** nginx 的 $proxy_add_x_forwarded_for：客户端带来的原样留着，把对方的地址接在后面。对方地址由测试用 peer 头指定。 */
async function startProxy(target) {
  const server = http.createServer((req, res) => {
    const { peer, ...headers } = req.headers;
    const sent = headers['x-forwarded-for'];
    headers['x-forwarded-for'] = sent ? `${sent}, ${peer}` : peer;
    req.pipe(http.request({ host: '127.0.0.1', port: target, method: req.method, path: req.url, headers }, (reply) => {
      res.writeHead(reply.statusCode, reply.headers);
      reply.pipe(res);
    }));
  }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  closing.push(() => new Promise((resolve) => {
    server.close(resolve);
    server.closeAllConnections();
  }));
  return server.address().port;
}

let device = 0;
const post = async (port, url, headers) => {
  device += 1;
  const res = await fetch(`http://127.0.0.1:${port}/api/${url}`, {
    method: 'POST', body: '{}', headers: { 'Content-Type': 'application/json', 'X-RI-Device': String(device).padStart(32, '0'), ...headers },
  });
  await res.arrayBuffer();
  return res.status;
};
/** 每次换一个伪造的头，连发 LIMIT + 3 次，返回被拦下的次数。 */
const spam = async (port, url, peer, forge) => {
  let blocked = 0;
  for (let i = 0; i < LIMIT + 3; i += 1) if (await post(port, url, { peer, ...forge(i) }) === 429) blocked += 1;
  return blocked;
};
const FORGED = [
  (i) => ({ 'X-Forwarded-For': `1.2.3.${i}` }),
  (i) => ({ 'X-Forwarded-For': `1.2.4.${i}, 5.6.7.${i}, 127.0.0.1` }),
  (i) => ({ 'X-Real-IP': `9.9.9.${i}`, Forwarded: `for=9.9.8.${i}` }),
];

test('默认只信 nginx 一层：换着伪造头照样按真实来源拦，别的玩家不受牵连', async () => {
  const proxy = await startProxy(await startServer('one', {}));
  for (const [index, url] of ['login', 'guest'].entries()) {
    for (const [which, forge] of FORGED.entries()) {
      assert.equal(await spam(proxy, url, `203.0.113.${index * 10 + which}`, forge), 3, `${url} 第 ${which + 1} 种伪造`);
    }
    assert.notEqual(await post(proxy, url, { peer: '198.51.100.7' }), 429, `${url} 换个真实来源不该被拦`);
  }
});

test('两层代理：填 2 按 CDN 报来的玩家地址分开算，再往左伪造的不算', async () => {
  const nginx = await startProxy(await startServer('two', { ARK_TRUST_PROXY: '2' }));
  const viaCdn = (player, forge = '') => ({ 'X-Forwarded-For': `${forge}${player}` });
  const cdn = '192.0.2.1';
  assert.equal(await spam(nginx, 'login', cdn, (i) => viaCdn('203.0.113.1', `1.2.3.${i}, `)), 3);
  assert.equal(await spam(nginx, 'login', cdn, (i) => viaCdn(`203.0.113.${i + 10}`)), 0);
});

test('不信代理时完全不看请求头', async () => {
  const port = await startServer('none', { ARK_TRUST_PROXY: 'false' });
  assert.equal(await spam(port, 'login', '', FORGED[0]), 3);
});

test('ARK_TRUST_PROXY 的写法：层数、true、false，其他写法直接报错', () => {
  assert.deepEqual([undefined, '', 'true', ' 1 ', '2', 'false', 'FALSE', '0'].map((value) => proxyHops(value)), [1, 1, 1, 1, 2, 0, 0, 0]);
  for (const value of ['yes', '-1', '1.5', '10', '127.0.0.1']) assert.throws(() => proxyHops(value), /ARK_TRUST_PROXY/, value);
  assert.notEqual(typeof config.trustProxy, 'number');
});

test('只有一处认玩家地址：别的代码不自己读代理头', () => {
  const files = fs.readdirSync('app', { recursive: true }).filter((name) => name.endsWith('.js') && name !== 'dev.js');
  for (const name of files) assert.doesNotMatch(fs.readFileSync(path.join('app', name), 'utf8'), /['"]x-(forwarded-for|real-ip)['"]|remoteAddress/i, name);
});
