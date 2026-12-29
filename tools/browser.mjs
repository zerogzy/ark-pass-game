// 开发工具共用：用本机的 Edge 或 Chrome 无头打开一个网页，在里面执行脚本。走真实显卡，需要 Node 22 以上（用内置的 WebSocket）。
import { spawn } from 'node:child_process';
import fs from 'node:fs';

/** 按扩展名给的内容类型。 */
export const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

/** 本机的 Edge 或 Chrome。 */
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
export async function openPage(url, profile) {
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
  if (!target) throw new Error('网页没有打开。');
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

/** 等网页把标题换成 ready，说明脚本都装好了。 */
export async function untilReady(page) {
  for (let tries = 0; await page.evaluate('document.title') !== 'ready'; tries++) {
    if (tries > 100) throw new Error('网页没有加载好，检查脚本有没有语法错误。');
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}
