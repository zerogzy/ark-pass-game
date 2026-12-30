/** 擂台：挑对手、算积分、榜单、上赛季奖励。打的是对方的守阵，由电脑代打。 */
import { HttpError } from '../errors.js';
import { CLAIM_KEEP, payReward } from '../play/rewards.js';
import { ownerLabel, profilesOf } from '../profile.js';
import { dayStringShanghai, randomToken } from '../util.js';
import { SPARRING_IDS, seasonRules, sparringPartner } from './keepers.js';
import { costOf } from './points.js';
import { shuffled } from './seed.js';
import { ARENA, defenseLevel, seasonCoins } from './values.js';

/** 从积分最接近的这么多人里随机挑，免得每次都是同三位。 */
const NEARBY = 8;

const triesOf = (row, ref) => row.arena.tries[ref] || 0;

/** 到了新的一天就把次数清掉，返回是不是刚换天。 */
function freshDay(row, now) {
  const day = dayStringShanghai(now);
  if (row.arena.day === day) return false;
  Object.assign(row.arena, { day, tries: {} });
  return true;
}

/** 先只按积分挑编号，资料和牌组等选中了再由 rivalOf 去取。 */
async function drawOffers(conn, row, rand) {
  const [nearby] = await conn.execute(
    'SELECT player_id FROM duel_players WHERE defense IS NOT NULL AND player_id <> ? ORDER BY ABS(points - ?) LIMIT 60',
    [row.player_id, row.points]
  );
  const open = nearby.filter((one) => triesOf(row, one.player_id) < ARENA.tries).slice(0, NEARBY);
  const offers = shuffled(open, rand).slice(0, ARENA.offers).map((one) => ({ id: randomToken(6), ref: one.player_id, bot: false }));

  const partners = shuffled(SPARRING_IDS.filter((id) => triesOf(row, id) < ARENA.tries), rand);
  for (const ref of partners.slice(0, ARENA.offers - offers.length)) {
    const points = Math.max(0, row.points + Math.round((rand() - 0.5) * 120));
    offers.push({ id: randomToken(6), ref, bot: true, points });
  }
  row.arena.offers = offers;
}

/** 把一条对手记录换成现在的样子；人不在了或撤了守阵返回 null。 */
async function rivalOf(conn, row, offer) {
  if (offer.bot) {
    const partner = sparringPartner(offer.ref, row.season, offer.points);
    return { ...partner, name: `陪练·${partner.name}`, avatar: '', bot: true, points: offer.points };
  }
  const [[found]] = await conn.execute(
    "SELECT points, json_extract(decks_json, '$[' || defense || ']') AS deck FROM duel_players WHERE player_id = ? AND defense IS NOT NULL",
    [offer.ref]
  );
  const profile = (await profilesOf(conn, [offer.ref])).get(offer.ref);
  if (!found?.deck || !profile) return null;
  const deck = JSON.parse(found.deck);
  return {
    key: deck[0],
    name: ownerLabel(offer.ref, profile.nickname),
    avatar: profile.avatar,
    bot: false,
    points: found.points,
    level: defenseLevel(found.points),
    deck,
  };
}

async function readRivals(conn, row) {
  const rivals = [];
  for (const offer of row.arena.offers) rivals.push({ offer, rival: await rivalOf(conn, row, offer) });
  return rivals;
}

/** 三位对手，会按需要重新挑并写进 row。refresh 为真时一定换一批。 */
export async function arenaOffers(conn, row, now, { refresh = false, rand = Math.random } = {}) {
  const newDay = freshDay(row, now);
  let rivals = refresh || newDay ? [] : await readRivals(conn, row);
  const stale = ({ offer, rival }) => !rival || triesOf(row, offer.ref) >= ARENA.tries;
  if (!rivals.length || rivals.some(stale)) {
    await drawOffers(conn, row, rand);
    rivals = await readRivals(conn, row);
  }
  return rivals.map(({ offer, rival: { deck, key, name, avatar, bot, points } }) => ({
    id: offer.id,
    key,
    name,
    avatar,
    bot,
    points,
    cost: costOf(deck),
    tries_left: ARENA.tries - triesOf(row, offer.ref),
    win: pointsChange(row.points, points, 'win', bot),
    lose: pointsChange(row.points, points, 'lose', bot),
  }));
}

/** 挑定一位开打，记一次次数。返回开局要的对手和规约。 */
export async function pickRival(conn, row, offerId, now) {
  freshDay(row, now);
  const offer = row.arena.offers.find((one) => one.id === offerId);
  if (!offer) throw new HttpError(409, '对手换了一批，重新挑一位吧。');
  if (triesOf(row, offer.ref) >= ARENA.tries) throw new HttpError(409, `同一位对手一天只能打 ${ARENA.tries} 次。`);
  const rival = await rivalOf(conn, row, offer);
  if (!rival) throw new HttpError(409, '这位对手撤了守阵，换一位吧。');

  row.arena.tries[offer.ref] = triesOf(row, offer.ref) + 1;
  const { name, key, avatar, bot, points, level, deck } = rival;
  return { ref: offer.ref, foe: { name, key, avatar, bot, points, deck, level }, ...seasonRules(row.season) };
}

const clamp = (value, [low, high]) => Math.min(high, Math.max(low, value));

/** 进攻方的积分变化：对手越强赢得越多、输得越少。 */
export function pointsChange(mine, theirs, outcome, bot) {
  const expected = 1 / (1 + 10 ** ((theirs - mine) / ARENA.spread));
  if (outcome === 'lose') return -clamp(Math.round(ARENA.factor * expected), ARENA.lose);
  const gain = clamp(Math.round(ARENA.factor * (1 - expected)), ARENA.win);
  return bot ? Math.round(gain * ARENA.sparring) : gain;
}

/** 一局下完后改双方积分，返回进攻方的变化。对手换一批新的。 */
export async function settleArena(conn, row, match, outcome) {
  const { bot, points } = match.foe;
  const before = row.points;
  row.points = Math.max(0, before + pointsChange(before, points, outcome, bot));
  row.season_games += 1;
  if (outcome === 'win') row.season_wins += 1;
  row.arena.offers = [];

  if (!bot) {
    const [change, column] = outcome === 'win' ? [-ARENA.defenseLose, 'guard_losses'] : [ARENA.defenseWin, 'guard_wins'];
    await conn.execute(
      `UPDATE duel_players SET points = MAX(0, points + ?), ${column} = ${column} + 1 WHERE player_id = ?`,
      [change, match.ref]
    );
  }
  return { before, after: row.points, change: row.points - before };
}

/** 赛季编号是那周的周一；赛季结束后过了 CLAIM_KEEP 就不能再领。 */
export const seasonOpen = (season, now) => (
  Boolean(season) && now < Date.parse(`${season}T00:00:00+08:00`) / 1000 + 7 * 86400 + CLAIM_KEEP
);

/** 待领的上赛季奖励，没有或过期了是 null。 */
export const seasonPrize = (row, now) => (
  seasonOpen(row.last_season, now) ? { season: row.last_season, points: row.last_points, coins: seasonCoins(row.last_points) } : null
);

/** 领上赛季奖励，返回到账多少；同一台设备领过的话是 0。 */
export async function claimSeason(conn, session, row, now) {
  const prize = seasonPrize(row, now);
  if (!prize) return 0;
  row.last_season = '';
  row.last_points = 0;
  return payReward(conn, session, { mode: 'duel_season', period: prize.season, coins: prize.coins, limit: 1, now });
}

/** 自己这个赛季的名次和战绩；没主动打过时名次是 null。 */
export async function arenaStanding(conn, row) {
  const [[ahead]] = await conn.execute(
    `SELECT COUNT(*) AS count FROM duel_players
      WHERE season_games > 0 AND (points > ? OR (points = ? AND (season_wins > ? OR (season_wins = ? AND player_id < ?))))`,
    [row.points, row.points, row.season_wins, row.season_wins, row.player_id]
  );
  return { rank: row.season_games ? ahead.count + 1 : null, points: row.points, wins: row.season_wins, games: row.season_games };
}

/** 榜单只列这个赛季主动打过的人，另附自己的名次。 */
export async function arenaRank(conn, row) {
  const [rows] = await conn.execute(
    `SELECT player_id, points, season_wins AS wins, season_games AS games FROM duel_players
      WHERE season_games > 0 ORDER BY points DESC, season_wins DESC, player_id LIMIT ?`,
    [ARENA.rankSize]
  );
  const profiles = await profilesOf(conn, rows.map((one) => one.player_id));
  return {
    list: rows.map(({ player_id: id, points, wins, games }, index) => {
      const { nickname, avatar } = profiles.get(id);
      return { rank: index + 1, name: ownerLabel(id, nickname), avatar, points, wins, games, me: id === row.player_id };
    }),
    me: await arenaStanding(conn, row),
  };
}
