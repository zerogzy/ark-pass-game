/** 残响远征的接口，全部是 POST /api/expedition/*，需要登录。 */
import { requireSession } from '../auth.js';
import { checkRate } from '../limits.js';
import { guide } from './guide.js';
import { act, getCodex, getPreview, getRank, getRoster, getState, getSummary, startRun } from './store.js';

async function call(req, handler) {
  const session = await requireSession(req);
  checkRate(req, 'expedition', 300, 60);
  return handler(session, req.body || {});
}

/** 玩法入口上的一句话：{ line, hot }。 */
export function expeditionSummary(session) {
  return getSummary(session);
}

export function registerExpedition(app) {
  app.post('/api/expedition/state', (req) => call(req, getState));
  app.post('/api/expedition/guide', (req) => call(req, guide));
  app.post('/api/expedition/roster', (req) => call(req, getRoster));
  app.post('/api/expedition/preview', (req) => call(req, getPreview));
  app.post('/api/expedition/start', (req) => call(req, startRun));
  app.post('/api/expedition/action', (req) => call(req, act));
  app.post('/api/expedition/rank', (req) => call(req, getRank));
  app.post('/api/expedition/codex', (req) => call(req, getCodex));
}
