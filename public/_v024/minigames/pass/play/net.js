// 请求接口：带上设备号和玩家编号，断网、超时、服务器出错都换成能看懂的话，登录过期交给主站。
import { host } from './host.js?v=20261230-88';

const DEVICE_KEY = 'ark-device-id';
const DEVICE_COOKIE = 'ark_device_id';
const TIMEOUT_MS = 20000;
const VALID_DEVICE = /^[0-9a-f]{32,128}$/;
let device = '';
let player = '';

const randomHex = (bytes) => [...crypto.getRandomValues(new Uint8Array(bytes))]
  .map((byte) => byte.toString(16).padStart(2, '0')).join('');

/** 同一次操作用同一个编号，服务器靠它只执行一次。 */
export const requestId = () => randomHex(16);

/** 设备号和主站共用一份，localStorage 和 cookie 各存一处，规则同主站 app.js 的 ensureDeviceId()。 */
function deviceId() {
  if (device) return device;
  const cookie = document.cookie.split('; ').find((item) => item.startsWith(`${DEVICE_COOKIE}=`))?.split('=')[1] || '';
  let stored = '';
  try {
    stored = localStorage.getItem(DEVICE_KEY) || '';
  } catch { /* 读不到就看 cookie */ }
  device = [stored, cookie].find((id) => VALID_DEVICE.test(id)) || randomHex(32);
  try {
    if (stored !== device) localStorage.setItem(DEVICE_KEY, device);
  } catch { /* 存不了就靠 cookie */ }
  if (cookie !== device) {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${DEVICE_COOKIE}=${device}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  }
  return device;
}

/** 单独打开时由 shell.js 告诉它现在是谁；嵌在主站里时问主站。 */
export const setPlayer = (id) => {
  player = id || '';
};

function problem(message, status) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function send(path, body) {
  const headers = { 'Content-Type': 'application/json', 'X-RI-Device': deviceId() };
  const who = host ? host.player() : player;
  if (who) headers['X-RI-Player'] = who;
  try {
    return await fetch(new URL(`../api/${path}`, import.meta.url), {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout?.(TIMEOUT_MS),
    });
  } catch (error) {
    if (error.name === 'TimeoutError') throw problem('网络太慢了，稍后再试。', 0);
    throw Object.assign(problem('网络断了，连上再试。', 0), { offline: true });
  }
}

/**
 * 调接口，成功返回数据，失败抛出 Error：message 可以直接给玩家看，status 是状态码，0 表示没连上。
 * once 会自动带上 request_id；retry 是没连上时隔一会儿原样再发一次，只能给重发也不会多做一次的请求用，默认跟着 once。
 */
export async function api(path, body = {}, { once = false, retry = once } = {}) {
  const payload = once ? { request_id: requestId(), ...body } : body;
  let response;
  try {
    response = await send(path, payload);
  } catch (error) {
    if (!retry || !error.offline) throw error;
    await new Promise((resolve) => setTimeout(resolve, 700));
    response = await send(path, payload);
  }
  const data = await response.json().catch(() => null);
  if (response.ok && data) return data;
  if (response.status === 401) {
    if (host) host.expired();
    else location.replace('../');
    throw problem('登录已过期，请重新登录。', 401);
  }
  throw problem(data?.error || '服务器忙不过来，稍后再试。', response.status);
}
