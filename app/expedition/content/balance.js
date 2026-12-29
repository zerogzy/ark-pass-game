/** 远征的数值集中在这里：队伍强度、敌人倍率、补给、计分和缘元。 */

export const HAND_SIZE = 5;
export const HAND_MAX = 10;
export const ENERGY = 3;

/** 一回合打出这么多张牌之后不再抽牌，正常打不到，防的是没料到的循环。 */
export const PLAY_CAP = 60;

/** 牌面数值的倍率，3 星精一是 1；大隐藏按精二算。 */
const STAR_POWER = { 1: 0.94, 2: 0.97, 3: 1, 4: 1.06, 5: 1.11, 6: 1.17 };
export const powerOf = ({ stars, stage }) => (STAR_POWER[stars] || 1) + (stage >= 2 ? 0.08 : 0);

/** 每位干员给队伍加的生命。 */
export const hpOf = ({ stars, stage, profession }) => 14 + stars + (stage >= 2 ? 2 : 0) + (profession === 'tank' ? 3 : 0);

/** 三层敌人的生命和攻击倍率。 */
export const ACT_HP = [0.92, 0.82, 0.74];
export const ACT_ATTACK = [0.92, 0.83, 0.76];

/** 拖到这一回合之后，敌人每回合攻势增加，免得无限拖下去。 */
export const RAGE = { from: 13, strength: 2 };

/** 束缚叠到几层生效；敌人每生效一次就更难束缚。 */
export const BIND_CAP = { me: 3, normal: 3, elite: 4, boss: 6 };

export const REST_HEAL = 0.3;
/** 打完首领进下一层时回复的生命。 */
export const ACT_HEAL = 0.4;

export const SUPPLY = { start: 60, battle: [18, 26], elite: [38, 48], boss: [80, 95] };
export const PRICES = { card: 48, rareCard: 78, relic: 140, remove: 70, removeStep: 25 };

/** 拿牌时出现稀有牌、已精修的牌、队外干员的牌的机会。 */
export const LOOT = {
  rare: { battle: 0.25, elite: 0.5, boss: 1, shop: 0.35 },
  refined: [0, 0.15, 0.3],
  guest: 0.35,
};

/** 计分：走过的节点按层数加权，深度每级多 10%。 */
export const SCORE = { node: 2, battle: 4, elite: 14, boss: 40, clear: 40, hp: 30, depth: 0.1 };

/** 缘元：分数按比例换，封顶；胜场不够的不给，免得开局就放弃来刷。 */
export const REWARD = { rate: 0.32, max: 120, daily: 2, minWins: 3, weeklyClear: 150 };
