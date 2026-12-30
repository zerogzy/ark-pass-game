/** 组队：1 到 3 位干员，带来生命和起始牌组。 */
import { hpOf, powerOf, TEAM_HP } from '../content/balance.js';
import { startingCards } from '../content/cards.js';
import { OPERATOR_BY_ID } from '../content/roster.js';

export const SQUAD_MIN = 1;
export const SQUAD_MAX = 3;

/** 目录里的一张卡变成队员；存进局里之后就和玩家的仓库无关了。owned 表示玩家自己抽到过。 */
export function memberOf(card, owned = true) {
  const { key, id, name, stars, profession, team } = card;
  const { code } = OPERATOR_BY_ID.get(id);
  const stage = Math.min(2, card.stage);
  return { key, id, code, name, stars, stage, profession, team, owned, power: powerOf({ owned, stage }) };
}

export const squadHp = (squad) => (squad.length ? TEAM_HP : 0) + squad.reduce((sum, member) => sum + hpOf(member), 0);

/** 开局牌组。抽到精二的，第一张机制牌已经精修。 */
export function squadCards(squad) {
  return squad.flatMap((member) => startingCards(member.code, squad.length).map((id, index) => (
    { id, key: member.key, up: member.owned && member.stage >= 2 && index === 2, power: member.power }
  )));
}
