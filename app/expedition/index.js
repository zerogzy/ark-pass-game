/** 残响远征的接口，全部是 POST /api/expedition/*，需要登录。 */
import { requireSession } from '../auth.js';
import { checkRate } from '../limits.js';
import { guide } from './guide.js';
import { act, getPreview, getRank, getRoster, getState, startRun } from './store.js';

export { expeditionSummary } from './store.js';

async function call(req, handler) {
  const session = await requireSession(req);
  checkRate(req, 'expedition', 300, 60);
  return handler(session, req.body || {});
}

export function registerExpedition(app) {
  app.post('/api/expedition/state', (req) => call(req, getState));
  app.post('/api/expedition/guide', (req) => call(req, guide));
  app.post('/api/expedition/roster', (req) => call(req, getRoster));
  app.post('/api/expedition/preview', (req) => call(req, getPreview));
  app.post('/api/expedition/start', (req) => call(req, startRun));
  app.post('/api/expedition/action', (req) => call(req, act));
  app.post('/api/expedition/rank', (req) => call(req, getRank));
}
