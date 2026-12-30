/** 远征的数值集中在这里：队伍强度、敌人倍率、补给、计分和缘元。 */

export const HAND_SIZE = 5;
export const HAND_MAX = 10;
export const ENERGY = 3;

/** 一回合打出这么多张牌之后不再抽牌，正常打不到，防的是没料到的循环。 */
export const PLAY_CAP = 60;

/** 一回合里弃牌堆最多洗回来几次。牌组很薄时，零费抽牌的牌才不会转个没完。 */
export const SHUFFLE_CAP = 2;

/** 牌面数值的倍率：没抽到的干员是 1，抽到的略高，精二再高一点。 */
export const powerOf = ({ owned, stage }) => (owned ? 1.04 : 1) + (owned && stage >= 2 ? 0.05 : 0);

/** 队伍的生命总量大致不变，几个人平分；抽到的干员各加一点。 */
export const TEAM_HP = 72;
export const hpOf = ({ owned, stage }) => (owned ? 3 : 0) + (owned && stage >= 2 ? 3 : 0);

/** 三层敌人的生命和攻击倍率。 */
export const ACT_HP = [0.98, 0.96, 0.92];
export const ACT_ATTACK = [0.95, 0.85, 0.78];

/** 首领的生命再乘这个数。 */
export const BOSS_HP = 0.85;

/** 按队伍人数给敌人加减生命：人多联动多，人少牌少，不补就差出二十个百分点。编队页会写出来。 */
export const SIZE_HP = { 1: 1, 2: 1.04, 3: 1.05 };

/** 拖到这一回合之后，敌人每回合攻势增加，免得无限拖下去。 */
export const RAGE = { from: 13, strength: 2 };

/** 束缚叠到几层生效；敌人每生效一次就更难束缚。 */
export const BIND_CAP = { me: 3, normal: 3, elite: 4, boss: 6 };

export const REST_HEAL = 0.3;
/** 打完首领进下一层时回复的生命。 */
export const ACT_HEAL = 0.4;

export const SUPPLY = { start: 60, battle: [14, 20], elite: [30, 38], boss: [70, 85] };
export const PRICES = { card: 45, rareCard: 65, aceCard: 105, relic: 230, remove: 60, removeStep: 20, chip: 70, sell: [10, 18, 32, 55], sellChip: 20 };

/**
 * 拿牌时的机会：每一档（常见、少见、王牌）的权重，联动牌和中立牌占多少，已精修的机会按层数。
 */
export const LOOT = {
  tiers: { battle: [62, 36, 2], elite: [35, 50, 15], boss: [0, 0, 100], shop: [45, 45, 10], rare: [0, 75, 25] },
  link: 0.08,
  neutral: 0.12,
  refined: [0, 0.15, 0.3],
};

/** 行商一次摆几件收藏品；整局的房间最多给几件，再多就换成难得的牌。 */
export const SHOP_RELICS = 2;
export const ROOM_RELICS = 1;

/** 收藏品有多大机会从和本队流派有关的里面挑，其余全池随机。 */
export const RELIC_FIT = 0.5;

/** 计分：走过的节点按层数加权，深度每级多 10%。 */
export const SCORE = { node: 1.3, battle: 3, elite: 10, boss: 40, clear: 40, hp: 30, depth: 0.1 };

/** 缘元：分数按比例换，封顶；胜场不够的不给，免得开局就放弃来刷。 */
export const REWARD = { rate: 0.32, max: 120, daily: 2, minWins: 3, weeklyClear: 150 };
