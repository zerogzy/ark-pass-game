import Fastify from 'fastify';
import { config } from './config.js';
import { closeDb, query } from './db.js';
import { HttpError } from './errors.js';
import { checkRate } from './limits.js';
import { getCatalogPayload, quoteKeysForSeries } from './catalog.js';
import { draw, setAutoSell } from './draw.js';
import { registerDuel } from './duel/index.js';
import {
  farmAction,
  getFarmSocial,
  getFarmState,
  readInbox,
  removeFriend,
  respondFriendRequest,
  sendFriendRequest,
  stealFarm,
  visitFarm,
} from './farm.js';
import { registerExpedition } from './expedition/index.js';
import { startMaintenance, stopMaintenance } from './maintenance.js';
import {
  closePosition,
  marketRank,
  marketSnapshot,
  openPosition,
  protectPosition,
  startMarket,
  stopMarket,
  tradeSpot,
} from './market.js';
import { registerPlay } from './play/routes.js';
import { saveProfile, sendAvatar } from './profile.js';
import { recycle } from './recycle.js';
import { releaseInfo, sendApk } from './release.js';
import { getPublicShowcase, setShowcase } from './showcase.js';
import {
  checkPlayerHeader,
  clearSessionCookie,
  createGuest,
  deleteGuestAccount,
  getSessionDetailed,
  login,
  logout,
  registerAccount,
  requireSession,
  resetPassword,
  setSessionCookie,
} from './auth.js';
import { applyDynamicState, parseState, publicState } from './state.js';
import {
  broadcastsResponse,
  portfolioPulseResponse,
  serialLookupResponse,
  systemStockResponse,
} from './stubs.js';
import { nowSec } from './util.js';
import { claimCheckin, claimRelief, welfareStatus } from './welfare.js';

const app = Fastify({
  logger: { level: config.logLevel },
  trustProxy: config.trustProxy,
  bodyLimit: config.bodyLimit,
  disableRequestLogging: true,
});

app.removeAllContentTypeParsers();
app.addContentTypeParser('application/json', { parseAs: 'string' }, (req, body, done) => {
  if (!body || !String(body).trim()) {
    done(null, {});
    return;
  }
  try {
    done(null, JSON.parse(body));
  } catch (error) {
    error.statusCode = 400;
    done(error, undefined);
  }
});

app.addHook('onSend', async (req, reply, payload) => {
  if (!reply.hasHeader('Cache-Control')) reply.header('Cache-Control', 'no-store');
  reply.header('X-Content-Type-Options', 'nosniff');
  return payload;
});

function stateForSession(session) {
  const state = parseState(session.state_json);
  return publicState(applyDynamicState(state, {
    player: session.player_id,
    email: session.email || null,
    now: nowSec(),
  }));
}

app.get('/healthz', async () => ({ ok: true }));

// A save is only readable with a real session. The old anonymous path that
// silently created a guest here is intentionally gone: entering a save must go
// through login or the explicit device-bound guest entry.
app.post('/api/state', async (req) => {
  const session = await requireSession(req);
  return stateForSession(session);
});

app.post('/api/guest', async (req, reply) => {
  checkRate(req, 'guest', config.guestRateLimit, 600);
  const guest = await createGuest(req);
  setSessionCookie(reply, req, guest.token);
  const state = parseState(guest.stateJson);
  return {
    ...publicState(applyDynamicState(state, { player: guest.playerId, email: null, now: nowSec() })),
    resumed: guest.resumed,
    starter: guest.starter !== false,
  };
});

// 昵称和头像。头像地址用随机编号，不需要登录。
app.post('/api/profile', async (req) => {
  const session = await requireSession(req);
  checkRate(req, 'profile', 30, 600);
  return saveProfile(session, req.body || {});
});
app.get('/api/avatar/:token', (req, reply) => sendAvatar(req.params.token, reply));

// The landing page uses this as its session probe, and the market screen uses
// it for per-card price summaries. No market is implemented yet, so every card
// gets a valid empty quote.
app.post('/api/quotes', async (req, reply) => {
  await requireSession(req);
  const series = Number(req.body?.series);
  if (!Number.isInteger(series) || series < 0) throw new HttpError(400, '参数错误。');
  const keys = quoteKeysForSeries(series);
  if (!keys) throw new HttpError(400, '期数不存在。');
  const quotes = {};
  for (const key of keys) {
    quotes[key] = { trend: [], count: 0, low: null };
  }
  return { series, server_time: nowSec(), quotes };
});

app.get('/api/catalog', async () => getCatalogPayload());

// 安卓安装包：查最新版本和下载，都不需要登录。
app.get('/api/app_release', async () => releaseInfo());
app.get('/api/app_download', async (req, reply) => sendApk(reply));

app.post('/api/draw', async (req) => {
  const session = await requireSession(req);
  return draw(session, req.body || {});
});

app.post('/api/set_auto_sell', async (req) => {
  const session = await requireSession(req);
  return setAutoSell(session, req.body || {});
});

app.post('/api/recycle', async (req) => {
  const session = await requireSession(req);
  return recycle(session, req.body || {});
});

app.post('/api/showcase', async (req) => {
  const session = await requireSession(req);
  return setShowcase(session, req.body || {});
});

app.get('/api/public_showcase/:player', async (req) => getPublicShowcase(req.params.player));

// 模拟股市。下单和平仓只登记请求，由行情循环按下一跳价格成交。
app.post('/api/market_snapshot', async (req) => {
  const session = await requireSession(req);
  return marketSnapshot(session, req.body || {});
});

app.post('/api/market_open', async (req) => {
  const session = await requireSession(req);
  checkRate(req, 'market', 120, 60);
  return openPosition(session, req.body || {});
});

// 囤股：买入和卖出共用一条路由，由 body.action 区分。
app.post('/api/market_spot', async (req) => {
  const session = await requireSession(req);
  checkRate(req, 'market', 120, 60);
  return tradeSpot(session, req.body || {});
});

app.post('/api/market_close', async (req) => {
  const session = await requireSession(req);
  return closePosition(session, req.body || {});
});

app.post('/api/market_protect', async (req) => {
  const session = await requireSession(req);
  checkRate(req, 'market', 120, 60);
  return protectPosition(session, req.body || {});
});

app.post('/api/market_rank', async (req) => {
  const session = await requireSession(req);
  return marketRank(session);
});

// 农庄：读存档会顺带推进时间，动作由 body.action 区分。
async function farmCall(req, handler) {
  const session = await requireSession(req);
  checkRate(req, 'farm', 240, 60);
  return handler(session, req.body || {});
}
app.post('/api/farm/state', (req) => farmCall(req, getFarmState));
app.post('/api/farm/action', (req) => farmCall(req, farmAction));
app.post('/api/farm/social', (req) => farmCall(req, getFarmSocial));
app.post('/api/farm/friend/request', (req) => farmCall(req, sendFriendRequest));
app.post('/api/farm/friend/respond', (req) => farmCall(req, respondFriendRequest));
app.post('/api/farm/friend/remove', (req) => farmCall(req, removeFriend));
app.post('/api/farm/visit', (req) => farmCall(req, visitFarm));
app.post('/api/farm/steal', (req) => farmCall(req, stealFarm));
app.post('/api/farm/inbox/read', (req) => farmCall(req, readInbox));

// 新玩法：首页摘要、九宫对弈、残响远征。
registerPlay(app);
registerDuel(app);
registerExpedition(app);

// 每日签到与每周低保。
app.post('/api/welfare', async (req) => {
  const session = await requireSession(req);
  return welfareStatus(session);
});

app.post('/api/welfare_checkin', async (req) => {
  const session = await requireSession(req);
  return claimCheckin(session);
});

app.post('/api/welfare_relief', async (req) => {
  const session = await requireSession(req);
  return claimRelief(session);
});

// Lightweight session probe for the new minimal frontend. Unlike the entry
// page's old quotes probe this returns 200 for an anonymous visitor instead of
// a console-visible 401.
app.post('/api/session', async (req, reply) => {
  const result = await getSessionDetailed(req);
  if (!result.session) {
    // A copied guest cookie must not be able to open the save on another
    // device. Drop it so the entry gate can show the normal login form.
    if (result.reason === 'guest_device' || result.reason === 'expired') {
      clearSessionCookie(reply, req);
    }
    return { authenticated: false, reason: result.reason || 'none' };
  }
  checkPlayerHeader(req, result.session);
  return {
    authenticated: true,
    player: result.session.player_id,
    registered: Boolean(result.session.account_id),
  };
});

app.post('/api/login', async (req, reply) => {
  checkRate(req, 'login', config.loginRateLimit, config.loginRateWindowSec);
  const { email, password } = req.body || {};
  const result = await login(req, email, password);
  setSessionCookie(reply, req, result.token);
  return { ok: true };
});

app.post('/api/register', async (req, reply) => {
  checkRate(req, 'register', config.loginRateLimit, config.loginRateWindowSec);
  const session = await requireSession(req);
  await registerAccount(req, session, req.body || {});
  return { ok: true };
});

app.post('/api/delete_guest', async (req, reply) => {
  const session = await requireSession(req);
  await deleteGuestAccount(session);
  clearSessionCookie(reply, req);
  return { ok: true };
});

app.post('/api/logout', async (req, reply) => {
  await logout(req);
  clearSessionCookie(reply, req);
  return { ok: true };
});

app.post('/api/reset_password', async (req, reply) => {
  checkRate(req, 'reset', config.loginRateLimit, config.loginRateWindowSec);
  await resetPassword(req, req.body || {});
  return { ok: true };
});

// A few read-only endpoints the client polls or opens. Their rich display
// shapes stay valid while there is no economy data yet.
app.post('/api/broadcasts', async (req, reply) => {
  await requireSession(req);
  return broadcastsResponse();
});

app.post('/api/system_stock', async (req, reply) => {
  await requireSession(req);
  return systemStockResponse();
});

app.post('/api/app_portfolio_pulse', async (req, reply) => {
  await requireSession(req);
  return portfolioPulseResponse();
});

app.post('/api/serial_lookup', async (req, reply) => {
  await requireSession(req);
  return serialLookupResponse(req.body || {});
});

// Only reached if a city page redirects the player here while the city module
// is not part of this deployment.
app.post('/api/lungmen', async (req, reply) => {
  const session = await requireSession(req);
  if ((req.body?.action || 'state') === 'state') {
    return { me: { player: session.player_id } };
  }
  throw new HttpError(501, '街市功能尚未开放。');
});

// Every other mutating action is intentionally not implemented yet. Returning
// a JSON error keeps the client's toast/retry logic well-defined.
app.post('/api/:action', async (req, reply) => {
  req.log.warn({ action: req.params.action, player: req.headers['x-ri-player'] || null }, 'unimplemented action');
  throw new HttpError(501, '该功能尚未开放。');
});

app.setNotFoundHandler((req, reply) => {
  reply.code(404).send({ error: '接口不存在。' });
});

app.setErrorHandler((error, req, reply) => {
  if (error instanceof HttpError) {
    if (error.retryAfter) reply.header('Retry-After', String(error.retryAfter));
    return reply.code(error.status).send({ error: error.message });
  }
  if (error && error.statusCode === 400) {
    return reply.code(400).send({ error: '请求格式错误。' });
  }
  if (error && error.statusCode === 413) {
    return reply.code(413).send({ error: '请求过大。' });
  }
  if (error && error.statusCode === 415) {
    return reply.code(415).send({ error: '请求格式错误。' });
  }
  req.log.error(error);
  return reply.code(500).send({ error: '服务器暂时出错，请稍后再试。' });
});

let closing = false;
async function shutdown(signal) {
  if (closing) return;
  closing = true;
  app.log.info({ signal }, 'shutting down');
  stopMaintenance();
  try {
    await app.close().finally(stopMarket);
  } finally {
    try {
      await closeDb();
    } finally {
      process.exit(0);
    }
  }
}

process.on('SIGINT', () => { shutdown('SIGINT').catch(() => process.exit(1)); });
process.on('SIGTERM', () => { shutdown('SIGTERM').catch(() => process.exit(1)); });

try {
  await query('SELECT 1');
  await startMaintenance(app.log);
  await startMarket(app.log);
  await app.listen({ host: config.host, port: config.port });
  app.log.info({ host: config.host, port: config.port }, 'ark-game API listening');
} catch (error) {
  app.log.error(error, 'failed to start');
  process.exit(1);
}
