/**
 * 九宫对弈的点数表、守擂人和组牌：数值约束和校验。npm test 运行。
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getCard } from '../app/catalog.js';
import { buildDeck } from '../app/duel/builder.js';
import { checkDeck, decksView, editDeck, setDefense } from '../app/duel/decks.js';
import { CHAPTERS, KEEPERS, SPARRING_IDS, seasonRules, sparringPartner, todayMatch } from '../app/duel/keepers.js';
import { allDuelCards, costOf, duelCard } from '../app/duel/points.js';
import { RULE_CODES } from '../app/duel/rules.js';
import { seededRandom } from '../app/duel/seed.js';
import { ARENA, BUDGET, LOAN_KEYS, REWARDS, SPARRING_TIERS, TODAY_TIERS, TOTALS, seasonCoins, tierOf } from '../app/duel/values.js';

const cards = allDuelCards();
const sum = (edges) => edges.reduce((total, edge) => total + edge, 0);
const average = (list) => sum(list) / list.length;
const of = (profession, stars) => cards.filter((one) => one.profession === profession && one.stars === stars && one.stage === 1);

test('点数：都在 1–10，总和按星级和阶段落在各自的范围，没有四边都 9 以上的', () => {
  for (const { edges, stars, stage, key } of cards) {
    assert.ok(edges.length === 4 && edges.every((edge) => Number.isInteger(edge) && edge >= 1 && edge <= 10), key);
    const extra = sum(edges) - TOTALS[stars] - [0, 0, 2, 3, 3][stage];
    assert.ok(extra === 0 || extra === 1, key);
    assert.ok(edges.some((edge) => edge < 9), key);
  }
  for (let stars = 2; stars <= 6; stars += 1) assert.ok(TOTALS[stars] > TOTALS[stars - 1]);
});

test('点数：同一位干员精二每条边都不低于精一，低星至少有一条硬边', () => {
  for (const one of cards) {
    if (one.stage > 1) {
      const base = duelCard(`${one.id}:1`);
      assert.ok(one.edges.every((edge, i) => edge >= base.edges[i]), one.key);
    }
    if (one.stars <= 3) assert.ok(Math.max(...one.edges) >= (one.profession === 'tank' ? 6 : 7), one.key);
  }
});

test('点数：职业各有偏向', () => {
  for (const stars of [5, 6]) {
    for (const { edges, key } of of('tank', stars)) assert.ok(Math.max(...edges) - Math.min(...edges) <= 2, key);
    for (const { edges, key } of of('special', stars)) {
      const top = edges.indexOf(Math.max(...edges));
      assert.ok(edges[top] >= 9 && edges[(top + 2) % 4] <= 3, key);
    }
    const side = (list, at) => average(list.map(({ edges }) => average(at.map((i) => edges[i]))));
    assert.ok(side(of('pioneer', stars), [0, 3]) > side(of('pioneer', stars), [1, 2]) + 2);
    assert.ok(side(of('warrior', stars), [0, 2]) > side(of('warrior', stars), [1, 3]) + 2);
    const peak = (profession) => average(of(profession, stars).map(({ edges }) => Math.max(...edges)));
    assert.ok(Math.min(peak('sniper'), peak('caster')) > Math.max(peak('medic'), peak('support')));
    assert.ok(Math.min(peak('medic'), peak('support')) > peak('tank'));
  }
});

test('费用：全 6 星带不下，五张 5 星精一刚好带得下，最便宜的也要 2', () => {
  const cheapest = (stars) => Math.min(...cards.filter((one) => one.stars === stars).map((one) => one.cost));
  assert.equal(Math.min(...cards.map((one) => one.cost)), 2);
  assert.ok(cheapest(6) * 3 + 2 * 2 <= BUDGET && cheapest(6) * 4 > BUDGET);
  assert.ok(cheapest(5) * 5 <= BUDGET && cheapest(5) * 5 >= BUDGET - 2);
});

test('借用牌：8–10 张低星，干员不重复，随便挑五张都合规', () => {
  assert.ok(LOAN_KEYS.length >= 8 && LOAN_KEYS.length <= 10);
  assert.equal(new Set(LOAN_KEYS.map((key) => duelCard(key).id)).size, LOAN_KEYS.length);
  assert.ok(LOAN_KEYS.every((key) => duelCard(key).stars <= 3));
  assert.deepEqual(checkDeck(LOAN_KEYS.slice(0, 5), new Set([LOAN_KEYS[0]])), LOAN_KEYS.slice(1, 5));
});

test('组牌校验：张数、认不认识、重复干员、费用、没有的牌', () => {
  const loan = LOAN_KEYS.slice(0, 4);
  const all = new Set(cards.map((one) => one.key));
  assert.throws(() => checkDeck(loan, all), /选满 5 张/);
  assert.throws(() => checkDeck(null, all), /选满 5 张/);
  assert.throws(() => checkDeck([...loan, 'char_none:1'], all), /不认识/);
  assert.throws(() => checkDeck([...loan, { key: 1 }], all), /不认识/);
  assert.throws(() => checkDeck([...loan.slice(0, 3), 'char_010_chen:1', 'char_010_chen:2'], all), /同一位干员/);
  const heavy = cards.filter((one) => one.stars === 6 && one.stage === 1).slice(0, 5).map((one) => one.key);
  assert.throws(() => checkDeck(heavy, all), /费用超了/);
  assert.throws(() => checkDeck([...loan, 'char_010_chen:1'], new Set()), /还没有/);
});

test('存牌组：清空守阵那套会一起撤掉守阵，空牌组不能守阵', () => {
  const row = { decks: [null, null, null], defense: null };
  const owned = new Set();
  editDeck(row, { slot: 1, cards: LOAN_KEYS.slice(0, 5), defense: true }, owned);
  assert.equal(row.defense, 1);
  assert.deepEqual(decksView(row.decks, new Set([LOAN_KEYS[0]]))[1].cards.map((one) => one.loan), [false, true, true, true, true]);
  assert.throws(() => setDefense(row, { slot: 0 }), /空的/);
  assert.throws(() => setDefense(row, { slot: 3 }), /没有这套/);
  editDeck(row, { slot: 1, cards: [] }, owned);
  assert.deepEqual([row.decks[1], row.defense], [null, null]);
});

test('守擂人：四章各三位，牌组合规，规约不超过两条，奖励递增', () => {
  assert.equal(KEEPERS.length, 12);
  for (const { id } of CHAPTERS) assert.equal(KEEPERS.filter((one) => one.chapter === id).length, 3);
  const all = new Set(cards.map((one) => one.key));
  KEEPERS.forEach((keeper, index) => {
    checkDeck(keeper.deck, all);
    assert.equal(keeper.deck[0], keeper.key);
    assert.equal(keeper.name, getCard(keeper.key).name);
    assert.ok(keeper.rules.length <= 2 && keeper.rules.every((code) => RULE_CODES.includes(code)));
    assert.equal(keeper.terrain.some(Boolean), keeper.rules.includes('terrain'));
    assert.ok(Object.values(keeper.lines).every((line) => line.length > 0 && line.length <= 16), keeper.name);
    if (index) assert.ok(keeper.level >= KEEPERS[index - 1].level && REWARDS.keepers[index] > REWARDS.keepers[index - 1]);
  });
  assert.deepEqual([REWARDS.keepers.length, REWARDS.keepers[0], REWARDS.keepers.at(-1)], [12, 20, 60]);
});

test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规', () => {
  const all = new Set(cards.map((one) => one.key));
  const seen = new Set();
  for (let i = 1; i <= 28; i += 1) {
    const day = `2027-02-${String(i).padStart(2, '0')}`;
    const today = todayMatch(day, 12);
    assert.deepEqual(todayMatch(day, 12), today);
    for (const { from, level, budget } of TODAY_TIERS) {
      const { deck, ...rest } = todayMatch(day, from);
      const { deck: full, ...same } = today;
      assert.deepEqual({ ...rest, level: 0 }, { ...same, level: 0 });
      checkDeck(deck, all);
      assert.equal(deck[0], full[0]);
      assert.ok(rest.level === level && costOf(deck) <= budget && costOf(deck) >= budget - 3);
    }
    seen.add(today.key);
    for (const { rules, terrain } of [today, seasonRules(day)]) {
      assert.ok(rules.length >= 1 && rules.length <= 2 && new Set(rules).size === rules.length);
      const marks = terrain.filter(Boolean).length;
      assert.ok(rules.includes('terrain') ? marks >= 1 && marks <= 3 : marks === 0);
    }
  }
  assert.ok(seen.size > 20);
});

test('陪练和随机牌组都合规，费用基本用满', () => {
  const all = new Set(cards.map((one) => one.key));
  for (const { from, level, budget } of SPARRING_TIERS) {
    for (const id of SPARRING_IDS) {
      const partner = sparringPartner(id, '2027-02-01', from);
      checkDeck(partner.deck, all);
      assert.ok(partner.level === level && costOf(partner.deck) <= budget && costOf(partner.deck) >= budget - 3);
    }
  }
  const rand = seededRandom('decks');
  for (let i = 0; i < 30; i += 1) {
    const deck = buildDeck(rand);
    checkDeck(deck, all);
    assert.ok(costOf(deck) >= BUDGET - 3);
  }
});

test('难度分档：最后一档兜底，进度越高越难；起步分上下的陪练在同一档', () => {
  for (const tiers of [TODAY_TIERS, SPARRING_TIERS]) {
    assert.equal(tiers.at(-1).from, 0);
    assert.equal(tiers[0].budget, BUDGET);
    tiers.slice(1).forEach((tier, at) => assert.ok(tier.from < tiers[at].from && tier.level <= tiers[at].level && tier.budget <= tiers[at].budget));
  }
  assert.equal(tierOf(SPARRING_TIERS, ARENA.start - 60), tierOf(SPARRING_TIERS, ARENA.start + 60));
});

test('赛季奖励分档', () => {
  assert.deepEqual([0, 999, 1000, 1149, 1150, 1300, 2000].map(seasonCoins), [50, 50, 100, 100, 200, 300, 300]);
});
