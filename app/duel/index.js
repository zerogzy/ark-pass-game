/** 九宫对弈的对外入口：注册路由，汇总给玩法列表用的一行字。接口都是 POST /api/duel/*，除了不变的牌表。 */
import { requireSession } from '../auth.js';
import { checkRate } from '../limits.js';
import { UNKNOWN, chooseMove } from './ai.js';
import {
  claimPrize, currentMatch, duelArena, duelHome, duelRank, duelSummary as readSummary, forfeitMatch, moveMatch, saveDeck, saveDefense, startMatch,
} from './play.js';
import { allDuelCards } from './points.js';
import { RULES, TIE_TEXT, createTable } from './rules.js';
import { ARENA, BUDGET, DECK_SLOTS, HAND_SIZE, LOAN_KEYS, REWARDS } from './values.js';

/** 玩法列表上的一行状态 { line, hot }。 */
export const duelSummary = (session) => readSummary(session);

/** 全部牌的点数和费用：{ 卡: [上, 右, 下, 左, 费用] }，连同规约说明和数值，启动后不变。 */
const cardsPayload = {
  budget: BUDGET,
  hand_size: HAND_SIZE,
  deck_slots: DECK_SLOTS,
  loans: LOAN_KEYS,
  rules: RULES,
  tie: TIE_TEXT,
  rewards: REWARDS,
  arena: { start: ARENA.start, tries: ARENA.tries, rank_size: ARENA.rankSize },
  cards: Object.fromEntries(allDuelCards().map((card) => [card.key, [...card.edges, card.cost]])),
};

async function duelCall(req, handler) {
  const session = await requireSession(req);
  checkRate(req, 'duel', 240, 60);
  return handler(session, req.body || {});
}

/** 先空想几步，把搜索代码跑热；不然开服后头几局会想得格外久。 */
function warmUp() {
  const hands = [0, 1].map(() => Array(HAND_SIZE).fill({ ...UNKNOWN }));
  for (let i = 0; i < 8; i += 1) chooseMove(createTable({ hands, rules: i % 2 ? ['echo', 'plus'] : [] }), 4);
}

export function registerDuel(app) {
  warmUp();
  app.get('/api/duel/cards', async () => cardsPayload);
  app.post('/api/duel/home', (req) => duelCall(req, duelHome));
  app.post('/api/duel/deck', (req) => duelCall(req, saveDeck));
  app.post('/api/duel/defense', (req) => duelCall(req, saveDefense));
  app.post('/api/duel/arena', (req) => duelCall(req, duelArena));
  app.post('/api/duel/rank', (req) => duelCall(req, duelRank));
  app.post('/api/duel/claim', (req) => duelCall(req, claimPrize));
  app.post('/api/duel/start', (req) => duelCall(req, startMatch));
  app.post('/api/duel/match', (req) => duelCall(req, currentMatch));
  app.post('/api/duel/move', (req) => duelCall(req, moveMatch));
  app.post('/api/duel/forfeit', (req) => duelCall(req, forfeitMatch));
}
