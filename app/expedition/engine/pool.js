/** 房间要用的牌和敌人从哪里来：某位干员的牌、这一层的遭遇。牌组和敌人的写法变了只改这里。 */
import { ENCOUNTERS } from '../content/enemies-normal.js';
import { ELITES_BY_ACT } from '../content/enemies-strong.js';
import { getCard } from '../../catalog.js';
import { CARDS, lootCards, startingCards } from '../content/cards.js';
import { memberOf } from './squad.js';

/** 某位干员的一张牌：在队里就用队里的强度，不在队里按精一算。rare 只从难得的里挑，up 是已精修。 */
export function cardOfOwner(k, id, { rare = false, up = false } = {}) {
  const member = k.run.squad.find((item) => item.id === id) || memberOf(getCard(`${id}:1`));
  return { id: k.one(lootCards(member, rare)), key: member.key, up, power: member.power };
}

/** 这一层的一组敌人：hard 是普通里难的，elite 是强敌。 */
export function fightFor({ run, one }, level) {
  return level === 'elite' ? [one(ELITES_BY_ACT[run.act - 1])] : [...one(ENCOUNTERS[run.act - 1][level])];
}

/** 首批能上场的 12 位。 */
export const CREW = [
  'char_1028_texas2', 'char_103_angel', 'char_113_cqbw', 'char_010_chen', 'char_136_hsguma', 'char_350_surtr',
  'char_249_mlyss', 'char_4027_heyak', 'char_1046_sbell2', 'char_421_crow', 'char_450_necras', 'char_129_bluep',
];

export const isRare = ({ id }) => {
  const def = CARDS.get(id);
  return def.slot === 'r' || Boolean(def.op);
};

/** 这张牌是哪位干员的，没有归属返回空。 */
export const ownerOfCard = (card) => (card.key ? getCard(card.key).id : '');

/** 开局就带着的那几种牌。 */
export const isStarter = (run, card) => {
  const member = run.squad.find((item) => item.key === card.key);
  return Boolean(member) && startingCards(member).includes(card.id);
};
