/**
 * 九宫对弈的接口测试：开局、走棋、重发、暗手不泄漏、守擂进度和发奖。用临时数据库，npm test 运行。
 */
import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import {
  DAY, LOAN, MONDAY, addPlayer, balanceOf, cleanUp, lastMove, one, play, playOut, query, start, status,
} from './duel-lab.mjs';

const { KEEPERS, todayMatch } = await import('../app/duel/keepers.js');
const { LOAN_KEYS } = await import('../app/duel/values.js');

after(cleanUp);

const first = { mode: 'keeper', target: KEEPERS[0].id };
const today = { mode: 'today' };

/** 一直走第一张能走的牌，直到下完，每一步的响应交给 check。 */
async function playThrough(session, opening, check) {
  let { match } = opening;
  check(opening);
  while (!match.result) {
    const body = { match_id: match.id, turn: match.turn, hand: match.hand[0].slot, cell: match.board.indexOf(null) };
    const response = await play.moveMatch(session, body, MONDAY);
    check(response);
    match = response.match;
  }
  return match;
}

test('大厅：新玩家直接能打第一位，其他都没解锁', async () => {
  const me = await addPlayer('RI-HOME');
  const home = await play.duelHome(me, {}, MONDAY);
  assert.deepEqual(home.chapters.flatMap((one) => one.keepers).map((one) => one.open), [true, ...Array(11).fill(false)]);
  assert.deepEqual([home.active, home.defense, home.decks, home.today.done, home.arena.rank], [null, null, [null, null, null], false, null]);
  assert.deepEqual(home.owned, []);
  assert.equal(home.today.key, todayMatch('2027-02-01', 0).key);
  assert.equal(JSON.stringify(home).includes('"deck"'), false);
});

test('整局：手牌、盘面和事件一直对得上，结束时有结果', async () => {
  const me = await addPlayer('RI-WHOLE');
  const opening = await start(me, first, MONDAY);
  const match = await playThrough(me, opening, ({ events, match: view }) => {
    assert.equal(view.board.filter(Boolean).length, view.turn);
    assert.equal(view.score.me + view.score.foe, 10);
    assert.equal(view.hand.length + view.foe_hand.length, 10 - view.turn);
    assert.ok(view.result || view.next === 'me');
    for (const event of events.filter((one) => one.type === 'place')) assert.equal(view.board[event.cell].key, event.key);
  });
  assert.ok(['win', 'lose'].includes(match.result.outcome));
  assert.deepEqual((await play.currentMatch(me)).match, match);
  await assert.rejects(play.forfeitMatch(me, { match_id: match.id }, MONDAY), status(409));
});

test('事件：只照着事件一件件播，盘面和服务端给的完全一样', async () => {
  const me = await addPlayer('RI-EVENTS');
  await play.duelHome(me, {}, MONDAY);
  const cleared = Object.fromEntries(KEEPERS.map((one) => [one.id, '2026-01-05']));
  await query('UPDATE duel_players SET keepers_json = ? WHERE player_id = ?', [JSON.stringify(cleared), 'RI-EVENTS']);
  const kinds = new Set();
  for (const target of ['texas', 'silverash', 'logos', 'logos', 'gladiia']) {
    const board = Array(9).fill(null);
    let tie = null;
    await playThrough(me, await start(me, { mode: 'keeper', target }, MONDAY), ({ events, match }) => {
      for (const event of events) {
        kinds.add(event.type);
        if (event.type === 'place') board[event.cell] = { side: event.side, edges: event.edges };
        if (event.type === 'boost') for (const { cell, edges } of event.cells) board[cell].edges = edges;
        if (event.type === 'flip') tie = event.side;
        if (event.type === 'flip') for (const cell of event.cells) board[cell].side = event.side;
      }
      assert.deepEqual(board, match.board.map((one) => one && { side: one.side, edges: one.edges }));
      assert.equal(match.tie, tie || match.first);
    });
  }
  assert.ok(['place', 'boost', 'flip', 'end'].every((kind) => kinds.has(kind)));
});

test('走棋校验：不是这张牌、不是空格、步数对不上都不动局面', async () => {
  const me = await addPlayer('RI-CHECK');
  const { match } = await start(me, first, MONDAY);
  const body = { match_id: match.id, turn: match.turn, hand: 0, cell: match.board.indexOf(null) };
  const send = (more) => play.moveMatch(me, { ...body, ...more }, MONDAY);
  for (const more of [{ hand: 5 }, { hand: '0' }, { hand: -1 }, { cell: 9 }, { cell: 1.5 }, { cell: undefined }]) {
    await assert.rejects(send(more), status(400));
  }
  await assert.rejects(send({ turn: match.turn + 2 }), status(409));
  await assert.rejects(send({ match_id: 'nope' }), status(409));
  assert.deepEqual((await play.currentMatch(me)).match, match);
  await send({});
  await assert.rejects(send({ turn: match.turn + 2, hand: 0 }), status(400));
});

test('重发同一步：结果一样，不会多走；同一步换了内容会被拒绝', async () => {
  const me = await addPlayer('RI-AGAIN');
  const { match } = await start(me, first, MONDAY);
  const cells = [...match.board.keys()].filter((cell) => !match.board[cell]);
  const body = { match_id: match.id, turn: match.turn, hand: 2, cell: cells[0] };
  const [one1, two] = await Promise.all([play.moveMatch(me, body, MONDAY), play.moveMatch(me, body, MONDAY)]);
  assert.deepEqual(two, one1);
  assert.equal((await play.currentMatch(me)).match.turn, one1.match.turn);
  await assert.rejects(play.moveMatch(me, { ...body, cell: cells[1] }, MONDAY), status(409));
});

test('重发最后一步和认输：奖励和战绩只记一次', async () => {
  const me = await addPlayer('RI-LAST');
  await start(me, first, MONDAY);
  const body = await lastMove(me, 'win');
  const [a, b] = await Promise.all([play.moveMatch(me, body, MONDAY), play.moveMatch(me, body, MONDAY)]);
  assert.deepEqual(a, b);
  assert.deepEqual([a.events.at(-1).coins, a.balance, await balanceOf('RI-LAST')], [20, 120, 120]);

  const { match } = await start(me, first, MONDAY);
  const lost = await play.forfeitMatch(me, { match_id: match.id }, MONDAY);
  assert.deepEqual(await play.forfeitMatch(me, { match_id: match.id }, MONDAY), lost);
  assert.deepEqual([lost.events[0].outcome, lost.events[0].reason], ['lose', 'forfeit']);
  assert.deepEqual((await play.duelHome(me, {}, MONDAY)).stats, { wins: 1, losses: 1 });
});

test('张数一样：最后翻子的一方赢，照常发奖；重发结果不变', async () => {
  const me = await addPlayer('RI-TIE');
  const { match } = await start(me, first, MONDAY);
  assert.equal(match.tie, match.first);
  const body = await lastMove(me, 'tie-win');
  const done = await play.moveMatch(me, body, MONDAY);
  const { outcome, reason, score, coins } = done.events.at(-1);
  assert.deepEqual([outcome, reason, score, coins, done.match.tie], ['win', 'flips', { me: 5, foe: 5 }, 20, 'me']);
  assert.deepEqual(await play.moveMatch(me, body, MONDAY), done);
  assert.equal(await balanceOf('RI-TIE'), 120);
});

test('开局：并发只成一局，同一编号重发拿到同一局，换了内容会被拒绝', async () => {
  const me = await addPlayer('RI-TWICE');
  const results = await Promise.allSettled([start(me, first, MONDAY), start(me, today, MONDAY)]);
  assert.deepEqual(results.map((one) => one.status).sort(), ['fulfilled', 'rejected']);
  assert.equal(results.find((one) => one.reason).reason.status, 409);

  const other = await addPlayer('RI-SAME');
  const body = { ...first, request_id: 'same' };
  const [a, b] = await Promise.all([start(other, body, MONDAY), start(other, body, MONDAY)]);
  assert.deepEqual(a, b);
  await assert.rejects(start(other, { ...today, request_id: 'same' }, MONDAY), status(409));
  await assert.rejects(start(other, { ...first, request_id: '' }, MONDAY), status(400));
});

test('开局核对卡：没有的不行；开局后卡没了照样下', async () => {
  const chen = 'char_010_chen:1';
  const cards = [chen, ...LOAN.slice(0, 4)];
  const poor = await addPlayer('RI-POOR');
  await assert.rejects(start(poor, { ...first, cards }, MONDAY), status(409));

  const me = await addPlayer('RI-OWNER', { keys: [chen, chen] });
  const { match } = await start(me, { ...first, cards }, MONDAY);
  assert.deepEqual(match.hand.map((one) => one.loan), [false, true, true, true, true]);
  await query("UPDATE players SET state_json = json_set(state_json, '$.instances', json('[]')) WHERE player_id = 'RI-OWNER'");
  const cell = match.board.indexOf(null);
  const { match: next } = await play.moveMatch(me, { match_id: match.id, turn: match.turn, hand: 0, cell }, MONDAY);
  assert.equal(next.board[cell].key, chen);
});

test('暗手：对手盖着的牌打出来之前，任何返回里都没有', async () => {
  const me = await addPlayer('RI-HIDDEN');
  await play.duelHome(me, {}, MONDAY);
  const cleared = Object.fromEntries(KEEPERS.map((one) => [one.id, '2026-01-05']));
  await query('UPDATE duel_players SET keepers_json = ? WHERE player_id = ?', [JSON.stringify(cleared), 'RI-HIDDEN']);

  for (const keeper of KEEPERS.filter((one) => one.rules.includes('hidden'))) {
    const opening = await start(me, { mode: 'keeper', target: keeper.id }, MONDAY);
    const { state_json: json } = await one('SELECT state_json FROM duel_matches WHERE player_id = ?', ['RI-HIDDEN']);
    const { covered, table } = JSON.parse(json);
    const played = opening.events.filter((event) => event.type === 'place').map((event) => event.key);
    const secret = new Set([
      ...covered[1].map((slot) => table.hands[1][slot]?.key).filter(Boolean),
    ]);
    assert.equal(secret.size + played.length >= 2, true);
    assert.equal(covered[0].length, 2);

    await playThrough(me, opening, (response) => {
      for (const event of response.events) if (event.type === 'place') secret.delete(event.key);
      const text = JSON.stringify(response);
      for (const key of secret) assert.equal(text.includes(key), false, key);
      for (const card of response.match.foe_hand) if (card.covered) assert.deepEqual(Object.keys(card), ['slot', 'covered']);
    });
    const later = JSON.stringify([await play.currentMatch(me), await play.duelHome(me, {}, MONDAY)]);
    for (const key of secret) assert.equal(later.includes(key), false, key);
  }
});

test('守擂：赢了解锁下一位；每周首胜才有奖励，输了没有', async () => {
  const me = await addPlayer('RI-KEEP');
  const second = { mode: 'keeper', target: KEEPERS[1].id };
  await assert.rejects(start(me, second, MONDAY), status(409));
  await assert.rejects(start(me, { mode: 'keeper', target: 'nobody' }, MONDAY), status(400));
  await assert.rejects(start(me, { mode: 'other' }, MONDAY), status(400));

  const resultOf = async (...args) => (await playOut(me, ...args)).match.result;
  for (const [wanted, reason] of [['tie-lose', 'flips'], ['lose', 'full']]) {
    const result = await resultOf(first, wanted, MONDAY);
    assert.deepEqual([result.outcome, result.reason, result.coins, result.unlocked], ['lose', reason, 0, null]);
  }
  const won = await resultOf(first, 'win', MONDAY);
  assert.deepEqual([won.coins, won.unlocked, won.line], [20, KEEPERS[1].id, KEEPERS[0].lines.lose]);
  assert.deepEqual([(await resultOf(first, 'win', MONDAY + DAY)).coins, await balanceOf('RI-KEEP')], [0, 120]);
  assert.equal((await resultOf(second, 'win', MONDAY + DAY)).coins, 22);
  assert.equal((await play.duelSummary(me, MONDAY + DAY)).line, '本周击败 2 / 12');

  const nextWeek = MONDAY + 7 * DAY;
  assert.equal((await play.duelSummary(me, nextWeek)).line, '本周击败 0 / 12');
  const again = await resultOf(first, 'win', nextWeek);
  assert.deepEqual([again.coins, again.unlocked], [20, null]);
});

test('今日对局：每天首胜 40；跨零点下完算原来那天；同一设备换存档不能重复领', async () => {
  const me = await addPlayer('RI-TODAY', { device: 'phone' });
  const night = MONDAY + 11 * 3600;
  await start(me, today, night);
  const late = await play.moveMatch(me, await lastMove(me, 'win'), night + 2 * 3600);
  assert.equal(late.match.result.coins, 40);
  assert.equal((await play.duelHome(me, {}, night)).today.done, true);
  assert.equal((await play.duelHome(me, {}, night + 2 * 3600)).today.done, false);
  assert.equal((await playOut(me, today, 'win', night + 2 * 3600)).match.result.coins, 40);
  assert.equal((await playOut(me, today, 'win', night + 2 * 3600)).match.result.coins, 0);

  await query("DELETE FROM players WHERE player_id = 'RI-TODAY'");
  assert.equal((await one("SELECT COUNT(*) AS n FROM duel_players WHERE player_id = 'RI-TODAY'")).n, 0);
  assert.equal((await one("SELECT COUNT(*) AS n FROM duel_matches WHERE player_id = 'RI-TODAY'")).n, 0);
  const alt = await addPlayer('RI-ALT', { device: 'phone' });
  assert.equal((await playOut(alt, today, 'win', night)).match.result.coins, 0);
  assert.equal(await balanceOf('RI-ALT'), 100);
});

test('一行字：没玩过不建存档，有残局时提醒', async () => {
  const me = await addPlayer('RI-LINE');
  assert.deepEqual(await play.duelSummary(me, MONDAY), { line: '本周击败 0 / 12', hot: false });
  assert.equal(await one("SELECT * FROM duel_players WHERE player_id = 'RI-LINE'"), null);
  await start(me, first, MONDAY);
  const summary = await play.duelSummary(me, MONDAY);
  assert.deepEqual(summary, { line: '有一局没下完', hot: true });
  assert.equal((await play.duelHome(me, {}, MONDAY)).active.name, KEEPERS[0].name);
});

test('接着下的局带着原来那五张牌，打出去、被翻走都还在；旧局没有就是 null', async () => {
  const me = await addPlayer('RI-DECK');
  const cards = LOAN_KEYS.slice(5, 10);
  const { match } = await start(me, { ...first, cards }, MONDAY);
  assert.deepEqual(match.deck, cards);
  await play.moveMatch(me, { match_id: match.id, turn: match.turn, hand: 0, cell: match.board.indexOf(null) }, MONDAY);
  assert.deepEqual((await play.currentMatch(me)).match.deck, cards);
  await query("UPDATE duel_matches SET state_json = json_remove(state_json, '$.deck') WHERE player_id = 'RI-DECK'");
  assert.equal((await play.currentMatch(me)).match.deck, null);
});

test('没下完的局 30 天后作废：不能再下完领旧奖励，能直接开新的', async () => {
  const me = await addPlayer('RI-OLD', { device: 'old' });
  const alt = await addPlayer('RI-OLD2', { device: 'old' });
  await start(alt, today, MONDAY);
  assert.equal((await playOut(me, today, 'win', MONDAY)).match.result.coins, 40);
  const step = await lastMove(alt, 'win');
  const end = MONDAY + 30 * DAY;
  assert.equal((await play.duelSummary(alt, end - 1)).line, '有一局没下完');
  assert.ok((await play.duelHome(alt, {}, end - 1)).active);

  assert.equal((await play.duelSummary(alt, end)).hot, false);
  assert.equal((await play.duelHome(alt, {}, end)).active, null);
  assert.equal((await play.currentMatch(alt, {}, end)).match, null);
  await assert.rejects(play.moveMatch(alt, step, end), status(409));
  await assert.rejects(play.forfeitMatch(alt, step, end), status(409));
  assert.ok((await start(alt, first, end)).match);
  assert.equal((await play.currentMatch(me, {}, end)).match.result.coins, 40);
});
