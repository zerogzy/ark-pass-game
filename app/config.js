import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = process.env.ARK_DATA_DIR || path.join(rootDir, 'data');

function intEnv(name, fallback) {
  const value = Number.parseInt(process.env[name] || '', 10);
  return Number.isFinite(value) ? value : fallback;
}

/**
 * 前面有几层自己的代理。玩家地址从 X-Forwarded-For 的右边往左数这么多个：
 * 右边是自己的代理追加的，再往左是客户端自己带来的，能随便写。
 * 不写或 true 是 1（只有 nginx），false 或 0 是一层都不信，前面还有 CDN 就把层数加上去。
 */
export function proxyHops(value = '') {
  const text = value.trim().toLowerCase();
  if (text === '' || text === 'true') return 1;
  if (text === 'false') return 0;
  if (/^\d$/.test(text)) return Number(text);
  throw new Error(`ARK_TRUST_PROXY 只能填 0 到 9 的层数、true 或 false，现在是「${value}」`);
}

const hops = proxyHops(process.env.ARK_TRUST_PROXY);

export const config = {
  nodeEnv: process.env.NODE_ENV || 'production',
  host: process.env.ARK_HOST || '127.0.0.1',
  port: intEnv('ARK_PORT', 3010),
  cookieName: process.env.ARK_COOKIE_NAME || 'ark_sid',
  sessionDays: intEnv('ARK_SESSION_DAYS', 30),
  sessionTtlSec: intEnv('ARK_SESSION_DAYS', 30) * 86400,
  dataDir,
  seedPath: path.join(dataDir, 'seed-state.json'),
  catalogPath: path.join(dataDir, 'catalog.json'),
  sqlitePath: process.env.ARK_DB_PATH || path.join(dataDir, 'ark-game.sqlite'),
  releaseDir: process.env.ARK_RELEASE_DIR || path.join(dataDir, 'app'),
  // 不能直接给 Fastify 数字：它会当成谁都不信，所有玩家就都成了 nginx 的地址，共用一份限流。
  trustProxy: hops > 0 && ((address, hop) => hop < hops),
  bodyLimit: intEnv('ARK_BODY_LIMIT', 2 * 1024 * 1024),
  logLevel: process.env.ARK_LOG_LEVEL || 'info',
  loginRateLimit: intEnv('ARK_LOGIN_RATE_LIMIT', 60),
  loginRateWindowSec: intEnv('ARK_LOGIN_RATE_WINDOW_SEC', 300),
  guestRateLimit: intEnv('ARK_GUEST_RATE_LIMIT', 30),
  recoveryCodeTtlSec: intEnv('ARK_RECOVERY_TTL_HOURS', 2) * 3600,
  dailyResetHour: intEnv('ARK_DAILY_RESET_HOUR', 4),
  marketEnabled: process.env.ARK_MARKET_ENABLED !== 'false',
  marketPool: Math.max(1000, intEnv('ARK_MARKET_POOL', 50000)),
  fxEnabled: process.env.ARK_FX_ENABLED !== 'false',
  fxBaseUrl: (process.env.ARK_FX_BASE_URL || 'https://api.frankfurter.dev').replace(/\/+$/, ''),
};
