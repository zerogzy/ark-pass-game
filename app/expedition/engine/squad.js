/** 组队：干员带来的生命、牌和队伍加成。 */
import { hpOf, powerOf } from '../content/balance.js';
import { startingCards } from '../content/cards.js';
import { PROFESSIONS, TEAMS } from '../content/keywords.js';
import { PROFESSION_BONUS, TEAM_BONUS } from '../content/squads.js';

export const SQUAD_SIZE = 4;

/** 目录里的一张卡变成队员；存进局里之后就和玩家的仓库无关了。 */
export function memberOf(card, borrowed = false) {
  const { key, id, name, stars, profession, team } = card;
  const stage = Math.min(2, card.stage);
  const [hp, power] = [hpOf({ stars, stage, profession }), powerOf({ stars, stage })];
  return { key, id, name, stars, stage, profession, team, borrowed, hp, power };
}

function countBy(squad, field) {
  const counts = new Map();
  for (const member of squad) counts.set(member[field], (counts.get(member[field]) || 0) + 1);
  return [...counts].filter(([value, count]) => value && count >= 2);
}

/** 这支队伍有哪些加成：id 形如 warrior:2、team_yan:3。 */
export function bonusesOf(squad) {
  const jobs = countBy(squad, 'profession').map(([job, count]) => {
    const level = count >= 3 ? 1 : 0;
    return { id: `${job}:${level + 2}`, name: PROFESSIONS[job].name, count, triggers: PROFESSION_BONUS[job][level] };
  });
  const teams = countBy(squad, 'team').map(([team, count]) => {
    const level = count >= 3 ? 1 : 0;
    return { id: `team_${team}:${level + 2}`, name: TEAMS[team] || team, count, ...TEAM_BONUS[level] };
  });
  return [...jobs, ...teams];
}

/** 战斗里会触发的加成，按局里存下的 id 取。 */
export function bonusTriggers(run) {
  return run.bonuses.flatMap((id) => {
    const [job, count] = id.split(':');
    return PROFESSION_BONUS[job] ? [{ id, triggers: PROFESSION_BONUS[job][count - 2] }] : [];
  });
}

export const squadHp = (squad) => squad.reduce((sum, member) => sum + member.hp, 0)
  + bonusesOf(squad).reduce((sum, bonus) => sum + (bonus.maxHp || 0), 0);

export const squadSupply = (squad) => bonusesOf(squad).reduce((sum, bonus) => sum + (bonus.supply || 0), 0);

/** 开局牌组：每位三张。 */
export const squadCards = (squad) => squad.flatMap((member) => startingCards(member).map((id) => ({ id, key: member.key, up: false, power: member.power })));
