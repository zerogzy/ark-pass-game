// 运行时探针：真实加载 app/server.js（不监听端口、数据库放在系统临时目录），
// 输出 Fastify 实际注册的路由表，以及每个后端模块运行时的导出名。
// 用法：node runtime-probe.mjs   → stdout 一行 JSON
import { registerHooks } from 'node:module';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ROOT, TOOLS_DIR } from './lib/common.mjs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-index-probe-'));
process.env.ARK_DB_PATH = path.join(tmp, 'probe.sqlite');
process.env.ARK_LOG_LEVEL = 'silent';
process.env.ARK_HOST = '127.0.0.1';

const appUrl = pathToFileURL(path.join(ROOT, 'app') + path.sep).href;
const shim = (name) => pathToFileURL(path.join(TOOLS_DIR, 'probe-shims', name)).href;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (context.parentURL && context.parentURL.startsWith(appUrl)) {
      if (specifier === 'fastify') return { url: shim('fastify.mjs'), shortCircuit: true };
      if (specifier === 'better-sqlite3') return { url: shim('better-sqlite3.mjs'), shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

const out = { routes: [], exports: {}, errors: [] };
const realExit = process.exit;
let exitCalled = null;
process.exit = (code) => { exitCalled = code; throw new Error(`process.exit(${code}) called by app code`); };
try {
  await import(pathToFileURL(path.join(ROOT, 'app', 'server.js')).href);
  out.routes = globalThis.__arkProbe ? globalThis.__arkProbe.routes : [];
  out.listened = Boolean(globalThis.__arkProbe && globalThis.__arkProbe.listened);
} catch (error) {
  out.errors.push(`server.js: ${error && error.stack ? error.stack.split('\n').slice(0, 4).join(' | ') : error}`);
}
for (const name of fs.readdirSync(path.join(ROOT, 'app'), { recursive: true }).map((f) => f.split(path.sep).join('/')).filter((f) => f.endsWith('.js')).sort()) {
  if (name === 'admin.js') continue; // 命令行入口：加载即执行命令，不在探针里跑
  if (name.startsWith('farm-engine/engine-')) continue; // 要先由 farm-engine 的入口备好 window 才能加载
  try {
    const ns = await import(pathToFileURL(path.join(ROOT, 'app', name)).href);
    out.exports[`app/${name}`] = Object.keys(ns).sort();
  } catch (error) {
    out.errors.push(`${name}: ${error && error.message ? error.message : error}`);
  }
}
if (exitCalled !== null) out.errors.push(`app 调用了 process.exit(${exitCalled})`);
process.stdout.write(`${JSON.stringify(out)}\n`);
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* Windows 上 sqlite 文件可能仍被占用，留给系统临时目录清理 */ }
realExit(out.errors.length ? 1 : 0);
