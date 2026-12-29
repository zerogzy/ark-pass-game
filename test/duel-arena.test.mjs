/**
 * 九宫对弈的擂台测试：挑对手、陪练、积分、次数、赛季更替和榜单。用临时数据库，npm test 运行。
 */
import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import {
  DAY, LOAN, MONDAY, addPlayer, balanceOf, cleanUp, one, play, playOut, query, start, status,
} from './duel-lab.mjs';

const { pointsChange } = await import('../app/duel/arena.js');

after(cleanUp);
beforeEach(async () => {
  await query('DELETE FROM players');
  await query('DELETE FROM play_rewards');
});

const NEXT_WEEK = MONDAY + 7 * DAY;
const pointsOf = async (id) => (await one('SELECT points FROM duel_players WHERE player_id = ?', [id])).points;
const setPoints = (id, points) => query('UPDATE duel_players SET points = ? WHERE player_id = ?', [points, id]);
const offersOf = async (me, now = MONDAY, body = {}) => (await play.duelArena(me, body, now)).offers;

/** 建一位摆好守阵的玩家。 */
async function defender(id, points = 1000, more = {}) {
  const session = await addPlayer(id, more);
  await play.saveDeck(session, { slot: 1, cards: LOAN, defense: true }, MONDAY);
  await setPoints(id, points);
  return session;
}

/** 打擂台里第一位符合条件的对手。 */
async function fight(me, outcome, now = MONDAY, wanted = () => true) {
  const offer = (await offersOf(me, now)).find(wanted);
  return { offer, ...(await playOut(me, { mode: 'arena', target: offer.id }, outcome, now)) };
}

test('没有别的玩家时全是陪练，并且标明', async () => {
  const me = await defender('RI-ALONE');
  const offers = await offersOf(me);
  assert.equal(offers.length, 3);
  assert.ok(offers.every((offer) => offer.bot === true && offer.name.startsWith('陪练·')));
  assert.equal(new Set(offers.map((offer) => offer.name)).size, 3);
  assert.deepEqual(await offersOf(me), offers);
  const { match } = await start(me, { mode: 'arena', target: offers[0].id }, MONDAY);
  assert.deepEqual([match.foe.bot, match.foe.name, match.ref], [true, offers[0].name, null]);
});

test('挑积分接近的玩家，不够才用陪练补；没设守阵的不会被挑到', async () => {
  const me = await addPlayer('RI-ME');
  await defender('RI-A', 1010, { nickname: '<b>甲</b>' });
  await defender('RI-B', 990);
  await play.duelHome(await addPlayer('RI-NODEF'), {}, MONDAY);
  const offers = await offersOf(me);
  assert.deepEqual(offers.map((offer) => offer.bot), [false, false, true]);
  assert.deepEqual(offers.slice(0, 2).map((offer) => offer.name).sort(), ['<b>甲</b>', 'PASS-RIB'].sort());
  assert.equal(JSON.stringify(offers).includes('"RI-'), false);

  for (let i = 0; i < 9; i += 1) await defender(`RI-FAR${i}`, i < 7 ? 1020 : 2500);
  const near = await offersOf(me, MONDAY, { refresh: true });
  assert.ok(near.every((offer) => !offer.bot && offer.points < 1100));
});

test('积分：赢加输扣；对手越强赢得越多；打陪练只算一半', () => {
  assert.deepEqual(['win', 'lose'].map((outcome) => pointsChange(1000, 1000, outcome, false)), [16, -16]);
  assert.equal(pointsChange(1000, 1000, 'win', true), 8);
  assert.ok(pointsChange(1000, 1200, 'win', false) > pointsChange(1000, 900, 'win', false));
  assert.ok(pointsChange(1000, 1200, 'lose', false) > pointsChange(1000, 900, 'lose', false));
  assert.deepEqual([pointsChange(3000, 0, 'win', false), pointsChange(0, 3000, 'lose', false)], [8, -6]);
});

test('打完改双方积分：守方被打赢小扣，守住小加，张数一样时按最后翻子算；分数不会低于 0', async () => {
  const me = await addPlayer('RI-ME');
  await defender('RI-DEF');
  const real = (offer) => !offer.bot;
  const won = await fight(me, 'win', MONDAY, real);
  assert.deepEqual(won.match.result.points, { before: 1000, after: 1016, change: 16 });
  assert.equal(await pointsOf('RI-DEF'), 996);
  await fight(me, 'lose', MONDAY, real);
  assert.equal(await pointsOf('RI-DEF'), 999);
  await fight(me, 'tie-win', MONDAY + DAY, real);
  assert.equal(await pointsOf('RI-DEF'), 995);
  await fight(me, 'tie-lose', MONDAY + DAY, real);
  assert.equal(await pointsOf('RI-DEF'), 998);
  const guardOf = async (now) => (await play.duelHome({ player_id: 'RI-DEF' }, {}, now)).arena.guard;
  assert.deepEqual(await guardOf(MONDAY + DAY), { wins: 2, losses: 2 });

  await setPoints('RI-ME', 3);
  await setPoints('RI-DEF', 2);
  await fight(me, 'lose', MONDAY + 2 * DAY, real);
  assert.equal(await pointsOf('RI-ME'), 0);
  assert.deepEqual(await guardOf(NEXT_WEEK), { wins: 0, losses: 0 });
});

test('同一对手一天两次，第二天恢复；旧的对手编号不能再用', async () => {
  const me = await addPlayer('RI-ME');
  await defender('RI-DEF');
  const real = (offer) => !offer.bot;
  const { offer } = await fight(me, 'win', MONDAY, real);
  await assert.rejects(start(me, { mode: 'arena', target: offer.id }, MONDAY), status(409));
  assert.equal((await offersOf(me)).find(real).tries_left, 1);
  await fight(me, 'win', MONDAY, real);
  assert.ok((await offersOf(me)).every((one) => one.bot));
  assert.ok((await offersOf(me, MONDAY + DAY)).some(real));
});

test('对手撤了守阵或注销后换一批；开打以后不受影响', async () => {
  const me = await addPlayer('RI-ME');
  const foe = await defender('RI-DEF');
  const target = (await offersOf(me)).find((offer) => !offer.bot).id;
  await play.saveDeck(foe, { slot: 1, cards: [] }, MONDAY);
  await assert.rejects(start(me, { mode: 'arena', target }, MONDAY), status(409));
  assert.ok((await offersOf(me)).every((offer) => offer.bot));

  await play.saveDeck(foe, { slot: 0, cards: LOAN, defense: true }, MONDAY);
  const again = (await offersOf(me, MONDAY, { refresh: true })).find((offer) => !offer.bot).id;
  await start(me, { mode: 'arena', target: again }, MONDAY);
  await query("DELETE FROM players WHERE player_id = 'RI-DEF'");
  const { match } = await play.currentMatch(me);
  const done = await play.forfeitMatch(me, { match_id: match.id }, MONDAY);
  assert.equal(done.match.result.points.change, -16);
});

test('奖励：每天前 5 胜各 20，第二天重新算', async () => {
  const me = await addPlayer('RI-ME');
  const coins = [];
  for (let i = 0; i < 6; i += 1) coins.push((await fight(me, 'win')).match.result.coins);
  assert.deepEqual(coins, [20, 20, 20, 20, 20, 0]);
  assert.equal((await play.duelHome(me, {}, MONDAY)).arena.paid, 5);
  assert.equal((await fight(me, 'win', MONDAY + DAY)).match.result.coins, 20);
});

test('赛季：周一换，积分向 1000 收一半，打过的能领一次奖励', async () => {
  const me = await addPlayer('RI-ME', { device: 'pad' });
  await fight(me, 'win');
  await setPoints('RI-ME', 1201);
  const idle = await defender('RI-IDLE', 951);
  assert.equal((await play.duelSummary(me, NEXT_WEEK)).hot, true);

  const { arena } = await play.duelHome(me, {}, NEXT_WEEK);
  assert.deepEqual([arena.points, arena.games, arena.rank, arena.season], [1100, 0, null, '2027-02-08']);
  assert.deepEqual(arena.prize, { season: '2027-02-01', points: 1201, coins: 200 });
  assert.equal(await pointsOf('RI-IDLE'), 976);
  assert.equal((await play.duelHome(idle, {}, NEXT_WEEK)).arena.prize, null);

  const before = await balanceOf('RI-ME');
  const claims = await Promise.allSettled([play.claimPrize(me, {}, NEXT_WEEK), play.claimPrize(me, {}, NEXT_WEEK)]);
  assert.deepEqual(claims.map((claim) => claim.status), ['fulfilled', 'rejected']);
  assert.deepEqual([claims[0].value.coins, await balanceOf('RI-ME')], [200, before + 200]);
});

test('赛季奖励没领就开打，会先自动发；隔几周再来也还在；同一设备只发一次', async () => {
  const me = await addPlayer('RI-ME', { device: 'desk' });
  await fight(me, 'win');
  const later = NEXT_WEEK + 14 * DAY;
  await defender('RI-WAKE');
  assert.equal((await play.duelHome(await addPlayer('RI-X'), {}, NEXT_WEEK)).arena.points, 1000);
  const offer = (await offersOf(me, later))[0];
  const opening = await start(me, { mode: 'arena', target: offer.id }, later);
  assert.equal(opening.prize, 100);

  const alt = await addPlayer('RI-ALT', { device: 'desk' });
  await fight(alt, 'win');
  await query("UPDATE duel_players SET last_season = '2027-02-01', last_points = 1400 WHERE player_id = 'RI-ALT'");
  assert.equal((await play.claimPrize(alt, {}, MONDAY)).coins, 0);
});

test('榜单：只列打过的，前 50 加自己的名次', async () => {
  const me = await addPlayer('RI-ME');
  await fight(me, 'lose');
  await setPoints('RI-ME', 100);
  for (let i = 0; i < 52; i += 1) {
    const id = `RI-R${100 + i}`;
    await play.duelHome(await addPlayer(id), {}, MONDAY);
    await query('UPDATE duel_players SET points = ?, season_games = 1 WHERE player_id = ?', [1000 + i, id]);
  }
  await play.duelHome(await addPlayer('RI-WATCH'), {}, MONDAY);
  const rank = await play.duelRank(me, {}, MONDAY);
  assert.deepEqual([rank.list.length, rank.list[0].points, rank.list[49].rank], [50, 1051, 50]);
  assert.deepEqual([rank.me.rank, rank.list.some((row) => row.me)], [53, false]);
  assert.equal(JSON.stringify(rank).includes('RI-R'), false);
  assert.equal((await play.duelRank({ player_id: 'RI-WATCH' }, {}, MONDAY)).me.rank, null);
});
