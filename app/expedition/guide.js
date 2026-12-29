/** 不随这一局变化的内容：图鉴说明、可用干员和组队预览。 */
import { getCard } from '../catalog.js';
import { HttpError } from '../errors.js';
import { BIND_CAP, ENERGY, HAND_MAX, HAND_SIZE, PLAY_CAP, REWARD, SUPPLY } from './content/balance.js';
import { CARDS, startingCards } from './content/cards.js';
import { DEPTHS } from './content/depths.js';
import { CARD_KINDS, NODES, PROFESSIONS, STATUSES, TEAMS } from './content/keywords.js';
import { RELICS } from './content/relics.js';
import { BORROWED, PROFESSION_BONUS, TEAM_BONUS } from './content/squads.js';
import { bonusesOf, memberOf, SQUAD_SIZE, squadCards, squadHp, squadSupply } from './engine/squad.js';
import { val } from './engine/values.js';
import { bonusView, cardView, memberView, relicView } from './engine/view.js';

const named = (table) => Object.entries(table).map(([id, entry]) => ({ id, ...(typeof entry === 'string' ? { name: entry } : entry) }));

/** 图鉴：状态、职业、阵营、节点、牌的种类、收藏品、队伍加成和深度。 */
export function guide() {
  const jobs = Object.entries(PROFESSION_BONUS).flatMap(([job, levels]) => levels.map((triggers, level) => (
    bonusView({ id: `${job}:${level + 2}`, name: PROFESSIONS[job].name, count: level + 2, triggers })
  )));
  const teams = TEAM_BONUS.map((bonus, level) => bonusView({ id: `team:${level + 2}`, name: '同阵营', count: level + 2, ...bonus }));
  return {
    statuses: named(STATUSES).map(({ id, name, text, debuff = false }) => ({ id, name, text, debuff })),
    professions: named(PROFESSIONS),
    teams: named(TEAMS),
    nodes: named(NODES),
    kinds: named(CARD_KINDS),
    relics: [...RELICS.keys()].map(relicView),
    bonuses: [...jobs, ...teams],
    depths: DEPTHS.map(({ text }, index) => ({ depth: index + 1, text })),
    rules: { squad: SQUAD_SIZE, energy: ENERGY, hand: HAND_SIZE, hand_max: HAND_MAX, play_cap: PLAY_CAP, bind_cap: BIND_CAP.me },
    rewards: { max: REWARD.max, daily: REWARD.daily, min_wins: REWARD.minWins, weekly_clear: REWARD.weeklyClear },
  };
}

/** 玩家有哪些卡：只认目录里有的，去掉重复。 */
export const ownedKeys = (state) => [...new Set((state.instances || []).map((item) => item.key))].filter(getCard);

function brief(card, borrowed) {
  const member = memberOf(card, borrowed);
  const cards = startingCards(member).map((id) => {
    const { name, kind, cost, op } = CARDS.get(id);
    return { id, name, kind, cost: val(cost, false), signature: Boolean(op) };
  });
  return { ...memberView(member), cards };
}

/** 能带的干员，每位一条，用拥有的最高阶段；同一位的其他卡面列在 keys 里。 */
export function roster(state) {
  const best = new Map();
  for (const card of ownedKeys(state).map(getCard).sort((a, b) => b.stage - a.stage)) {
    if (!best.has(card.id)) best.set(card.id, { card, keys: [] });
    best.get(card.id).keys.push(card.key);
  }
  const owned = [...best.values()].map(({ card, keys }) => ({ ...brief(card, false), keys }));
  owned.sort((a, b) => b.stars - a.stars || b.stage - a.stage || a.id.localeCompare(b.id));
  const borrowed = BORROWED.map(getCard).filter((card) => !best.has(card.id)).map((card) => ({ ...brief(card, true), keys: [card.key] }));
  return { owned, borrowed };
}

/** 核对队伍：必须是自己拥有的，或借用名单里的，不能有同一位干员。 */
export function checkSquad(state, keys, { full = true } = {}) {
  const list = Array.isArray(keys) ? keys : [];
  if (full ? list.length !== SQUAD_SIZE : list.length > SQUAD_SIZE) throw new HttpError(400, `要选 ${SQUAD_SIZE} 位干员。`);
  const owned = new Set(ownedKeys(state));
  const squad = list.map((key) => {
    if (!owned.has(key) && !BORROWED.includes(key)) throw new HttpError(400, '有干员不在你的仓库里，请重新选择。');
    return memberOf(getCard(key), !owned.has(key));
  });
  if (new Set(squad.map((member) => member.id)).size !== squad.length) throw new HttpError(400, '同一位干员只能带一次。');
  return squad;
}

/** 选人时的预览：生命、补给、加成和开局牌组。 */
export function previewSquad(state, keys) {
  const squad = checkSquad(state, keys, { full: false });
  return {
    squad: squad.map(memberView),
    hp: squadHp(squad),
    supply: SUPPLY.start + squadSupply(squad),
    bonuses: bonusesOf(squad).map(bonusView),
    cards: squadCards(squad).map(cardView),
  };
}
