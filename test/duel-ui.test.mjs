/**
 * 九宫对弈的前端测试：预览和先演的那一步要和服务端算的一致，自动组牌要合规。npm test 运行。
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openMatch, takeTurn, viewOf } from '../app/duel/match.js';
import { allDuelCards, costOf, duelCard } from '../app/duel/points.js';
import { RULE_CODES } from '../app/duel/rules.js';
import { shuffled } from '../app/duel/seed.js';
import { BUDGET, LOAN_KEYS } from '../app/duel/values.js';
import { autoDeck } from '../public/_v024/minigames/pass/duel/js/auto-deck.js';
import { applyEvent, playOut, winnerOf } from '../public/_v024/minigames/pass/duel/js/rules.js';
import { seeded } from './seeded.mjs';

const JOBS = ['pioneer', 'warrior', 'tank', 'sniper', 'caster', 'medic', 'support', 'special'];
const info = (key) => duelCard(key);

/** 随机开一局。同阵营的牌放在一起，共鸣和同数才常出现。 */
function randomMatch(rand) {
  const { team } = shuffled(allDuelCards(), rand)[0];
  const pool = shuffled(allDuelCards(), rand).sort((a, b) => (b.team === team) - (a.team === team)).map((card) => card.key);
  const rules = shuffled(RULE_CODES, rand).slice(0, Math.floor(rand() * 4));
  const terrain = Array.from({ length: 9 }, () => (rand() < 0.4 ? shuffled(JOBS, rand)[0] : ''));
  const foe = { name: '对手', key: pool[5], deck: pool.slice(5, 10), level: 1, lines: null, bot: true, avatar: '' };
  return openMatch({ id: 'x', mode: 'keeper', ref: 'x', deck: pool.slice(0, 5), loans: [], foe, rules, terrain, now: 0 }, rand);
}

test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁', () => {
  const rand = seeded(20270101);
  const seen = new Set();
  for (let round = 0; round < 250; round += 1) {
    const { match } = randomMatch(rand);
    while (viewOf(match).next) {
      const view = viewOf(match);
      const card = shuffled(view.hand, rand)[0];
      const cell = shuffled([...view.board.keys()].filter((at) => !view.board[at]), rand)[0];
      const untouched = JSON.stringify(view);
      const guess = playOut(view, 'me', card.key, cell, info);
      assert.equal(JSON.stringify(view), untouched);

      const events = takeTurn(match, card.slot, cell, rand);
      const reply = events.findIndex((event) => event.type === 'place' && event.side === 'foe');
      const mine = reply < 0 ? events : events.slice(0, reply);
      assert.deepEqual([{ ...guess[0], slot: card.slot }, ...guess.slice(1)], mine);

      for (const event of events) {
        applyEvent(view, event);
        seen.add(event.reason || event.type);
      }
      const now = viewOf(match);
      for (const part of ['board', 'hand', 'foe_hand', 'score', 'tie', 'turn']) assert.deepEqual(view[part], now[part]);
      if (!now.next) assert.ok(['me', 'foe'].includes(winnerOf(view)));
    }
  }
  for (const kind of ['same', 'plus', 'chain', 'normal', 'boost']) assert.ok(seen.has(kind), `没有遇到 ${kind}`);
});

test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组', () => {
  const rand = seeded(7);
  const loans = LOAN_KEYS.map(duelCard);
  for (const cards of [loans, [...loans, ...shuffled(allDuelCards(), rand).slice(0, 60)], allDuelCards()]) {
    const keys = autoDeck(cards, BUDGET);
    assert.equal(new Set(keys.map((key) => duelCard(key).id)).size, 5);
    assert.ok(costOf(keys) <= BUDGET);
    for (let at = 0; at < 4; at += 1) assert.ok(Math.max(...keys.map((key) => duelCard(key).edges[at])) >= 8);
  }
  assert.equal(autoDeck(loans.slice(0, 4), BUDGET), null);
});
