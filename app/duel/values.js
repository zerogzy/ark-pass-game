/** 九宫对弈的所有数值：牌组费用、奖励、擂台积分。改平衡只改这里。 */

export const HAND_SIZE = 5;
export const DECK_SLOTS = 3;

/** 一套牌的费用上限，和五张 5 星精一差不多。 */
export const BUDGET = 26;
/** 每个星级的费用：[精一, 精二, 大隐藏]。 */
export const COSTS = {
  1: [2, 2, 2],
  2: [2, 2, 2],
  3: [2, 2, 2],
  4: [3, 4, 5],
  5: [5, 6, 7],
  6: [7, 8, 9],
};

/** 每个星级精一的总点数，每位干员再随机加 0 或 1。 */
export const TOTALS = { 1: 14, 2: 16, 3: 18, 4: 20, 5: 22, 6: 24 };
/** 各阶段在精一的基础上加几点，下标是 stage。 */
export const STAGE_BONUS = [0, 0, 2, 3, 3];

/** 借用牌：谁都能用，不需要拥有。 */
export const LOAN_KEYS = [
  'char_123_fang:1',
  'char_208_melan:1',
  'char_122_beagle:1',
  'char_124_kroos:1',
  'char_121_lava:1',
  'char_120_hibisc:1',
  'char_278_orchid:1',
  'char_283_midn:1',
  'char_502_nblade:1',
  'char_4188_confes:1',
];

export const REWARDS = {
  /** 每周首次击败守擂人，按出场顺序。 */
  keepers: [20, 22, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60],
  /** 今日对局每天首胜。 */
  today: 40,
  /** 擂台每天前几胜，每胜多少。 */
  arena: { coins: 20, limit: 5 },
  /** 上赛季结算，按积分从高到低取第一个够得着的。 */
  season: [
    { points: 1300, coins: 300 },
    { points: 1150, coins: 200 },
    { points: 1000, coins: 100 },
    { points: 0, coins: 50 },
  ],
};

export const ARENA = {
  start: 1000,
  offers: 3,
  /** 同一对手一天最多打几次。 */
  tries: 2,
  /** 积分差多少时，强的一方预期胜率约 91%。 */
  spread: 400,
  factor: 32,
  win: [8, 28],
  lose: [6, 24],
  /** 打赢陪练只给这么多比例的分。 */
  sparring: 0.5,
  defenseWin: 3,
  defenseLose: 4,
  rankSize: 50,
};

/**
 * 今日对局按打赢过几位守擂人给难度，陪练按积分给，都从高到低取第一个够得着的。level 是电脑水平，budget 是对手牌组的费用。
 *
 * 起步那档照顾只有借用牌的玩家：主要降费用，不降水平。水平 2 会漏掉太多好棋，强卡牌组能赢到八九成。
 * 故意不打进度不划算：今日奖励每天一次、擂台每天五次，都封顶；守擂人自己的奖励更多；积分低了赛季奖励也低。
 */
export const TODAY_TIERS = [
  { from: 9, level: 3, budget: 26 },
  { from: 6, level: 3, budget: 23 },
  { from: 3, level: 3, budget: 20 },
  { from: 0, level: 3, budget: 17 },
];
export const SPARRING_TIERS = [
  { from: 1150, level: 4, budget: 26 },
  { from: 1070, level: 3, budget: 20 },
  { from: 930, level: 3, budget: 15 },
  { from: 0, level: 2, budget: 15 },
];
export const tierOf = (tiers, value) => tiers.find((tier) => value >= tier.from);

/** 守阵由电脑代打，按守方积分定水平。 */
export const defenseLevel = (points) => (points < 950 ? 2 : points < 1150 ? 3 : 4);

export const seasonCoins = (points) => REWARDS.season.find((tier) => points >= tier.points).coins;
