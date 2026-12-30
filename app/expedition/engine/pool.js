/** 房间要用的牌和敌人从哪里来：某位干员的牌、这一层的遭遇。牌组和敌人的写法变了只改这里。 */
import { getCard } from '../../catalog.js';
import { ACE, CARDS, cardsOf } from '../content/cards.js';
import { ENCOUNTERS } from '../content/enemies-normal.js';
import { ELITES_BY_ACT } from '../content/enemies-strong.js';
import { BASE_STATUSES } from '../content/keywords.js';
import { OPERATOR_BY_ID } from '../content/roster.js';
import { MECH_CONDITIONS, MECH_COUNTS, MECH_OPS } from './mechs.js';
import { pickWeighted } from './rng.js';
import { memberOf } from './squad.js';

/** 少见以上算难得。 */
const RARE = 2;
/** 房间里给难得的牌时，少见和王牌各占多少。 */
const RARE_ODDS = [[RARE, 70], [ACE, 30]];

export const isRare = ({ id }) => CARDS.get(id).tier >= RARE;

/** 某位干员的一张牌：在队里就用队里的强度，不在队里按没抽到的算。rare 只从难得的里挑，up 是已精修，only 再筛一遍牌面。 */
export function cardOfOwner(k, id, { rare = false, up = false, only = () => true } = {}) {
  const member = k.run.squad.find((item) => item.id === id) || memberOf(getCard(`${id}:1`), false);
  const pool = (tier) => cardsOf(member.code, tier).filter((card) => only(CARDS.get(card)));
  const wanted = pool(rare ? pickWeighted(k.run, RARE_ODDS) : 1);
  const list = wanted.length ? wanted : (rare ? [RARE, ACE] : [1]).flatMap(pool);
  return { id: k.one(list), key: member.key, up, power: member.power };
}

/** 这一层的一组敌人：easy、hard 是普通的，elite 是强敌。 */
export function fightFor({ run, one }, level) {
  return level === 'elite' ? [one(ELITES_BY_ACT[run.act - 1])] : [...one(ENCOUNTERS[run.act - 1][level])];
}

/** 效果里有没有只有本人在场才算数的东西：自己的计数、状态、规则和小牌。 */
function leansOnOwner(fx) {
  if (MECH_OPS[fx.op] || ['rule', 'create', 'summon'].includes(fx.op)) return true;
  if ([fx.per, fx.timesPer].some((per) => per && MECH_COUNTS[per.what])) return true;
  if (fx.when && MECH_CONDITIONS[fx.when]) return true;
  if (fx.op === 'status' && !BASE_STATUSES[fx.id]) return true;
  return (fx.fx || []).some(leansOnOwner);
}

/** 离开本人也能用的牌，给别人认领时只从这里挑。 */
export const standsAlone = (def) => ![...def.fx, ...(def.up?.fx || [])].some(leansOnOwner);

/** 没上场、但有难得的牌能让别人用的干员。 */
export const awayCrew = (run) => [...OPERATOR_BY_ID.values()]
  .filter(({ code }) => !run.squad.some((member) => member.code === code))
  .filter(({ code }) => [RARE, ACE].some((tier) => cardsOf(code, tier).some((id) => standsAlone(CARDS.get(id)))))
  .map(({ id }) => id);

/** 这张牌是哪位干员的，没有归属返回空。 */
export const ownerOfCard = (card) => (card.key ? getCard(card.key).id : '');

/** 开局就带着的那几种牌。 */
export const isStarter = (run, card) => {
  const { tier, op } = CARDS.get(card.id);
  return tier === 0 && run.squad.some((member) => member.code === op);
};
