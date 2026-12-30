/** 不随这一局变化的内容：图鉴说明、可用干员和组队预览。 */
import { getCard } from '../catalog.js';
import { HttpError } from '../errors.js';
import { BAND_LIST } from './content/bands.js';
import { BIND_CAP, ENERGY, HAND_MAX, HAND_SIZE, PLAY_CAP, REWARD, SHUFFLE_CAP, SIZE_HP, SUPPLY } from './content/balance.js';
import { ACE, CARDS, cardsOf, linksOf, startingCards } from './content/cards.js';
import { DEPTHS } from './content/depths.js';
import { CARD_KINDS, NODES, PROFESSIONS, TEAMS } from './content/keywords.js';
import { pairNote } from './content/pairs.js';
import { RELIC_TAGS, RELICS } from './content/relics.js';
import { OPERATOR_BY_ID, OPERATORS } from './content/roster.js';
import { mechsOf } from './engine/mechs.js';
import { memberOf, SQUAD_MAX, SQUAD_MIN, squadCards, squadHp } from './engine/squad.js';
import { STATUSES } from './engine/statuses.js';
import { triggerText } from './engine/text.js';
import { bandView, relicView } from './engine/describe.js';
import { cardView, memberView } from './engine/view.js';

const named = (table) => Object.entries(table).map(([id, entry]) => ({ id, ...(typeof entry === 'string' ? { name: entry } : entry) }));

/** 天赋的说明由触发效果生成；机制里写死的天赋自己带一句话。 */
const talentView = ({ name, text, triggers = [] }) => ({ name, text: text || triggers.map((trigger) => triggerText(trigger)).join('') });

/** 一位干员的介绍：机制、计数、天赋、路线。 */
function operatorView({ code, id, name, mech, talent, paths }) {
  const [rules] = mechsOf({ squad: [{ code }] });
  const gauges = Object.entries(rules?.gauges || {}).filter(([, gauge]) => !gauge.hidden);
  return {
    code,
    id,
    name,
    mech,
    talent: talentView(talent),
    paths,
    gauges: gauges.map(([key, gauge]) => ({ id: key, name: gauge.name, text: gauge.text || '', max: gauge.max ?? null })),
  };
}

/** 图鉴：状态、职业、阵营、节点、牌的种类、收藏品、干员机制和深度。 */
export function guide() {
  return {
    statuses: named(STATUSES).map(({ id, name, text, debuff = false }) => ({ id, name, text, debuff })),
    professions: named(PROFESSIONS),
    teams: named(TEAMS),
    nodes: named(NODES),
    kinds: named(CARD_KINDS),
    relics: [...RELICS.keys()].map(relicView),
    relic_tags: Object.entries(RELIC_TAGS).map(([id, name]) => ({ id, name })),
    bands: BAND_LIST.map(({ id }) => bandView(id)),
    operators: [...OPERATORS.values()].map(operatorView),
    depths: DEPTHS.map(({ text }, index) => ({ depth: index + 1, text })),
    rules: { squad_min: SQUAD_MIN, squad_max: SQUAD_MAX, energy: ENERGY, hand: HAND_SIZE, hand_max: HAND_MAX, play_cap: PLAY_CAP, shuffle_cap: SHUFFLE_CAP, bind_cap: BIND_CAP.me },
    rewards: { max: REWARD.max, daily: REWARD.daily, min_wins: REWARD.minWins, weekly_clear: REWARD.weeklyClear },
  };
}

/** 玩家手上这位干员最好的一张；没有就是空。 */
function ownedCard(state, id) {
  const cards = (state.instances || []).map((item) => getCard(item.key)).filter((card) => card?.id === id);
  return cards.sort((a, b) => b.stage - a.stage)[0] || null;
}

/** 按干员 id 取队员：谁都能用，没抽到的按精一算。 */
function memberFor(state, id) {
  const owned = ownedCard(state, id);
  return memberOf(owned || getCard(`${id}:1`), Boolean(owned));
}

const brief = (id) => cardView({ id, key: '', up: false, power: 1 });

/** 能带的干员，按登记的顺序；没抽到的也能用，owned 说明抽到的有加成。 */
export function roster(state) {
  return {
    operators: [...OPERATORS.values()].map((op) => ({
      ...memberView(memberFor(state, op.id)),
      ...operatorView(op),
      starting: [...new Set(startingCards(op.code, 1))].map(brief),
      aces: cardsOf(op.code, ACE).map(brief),
    })),
  };
}

/** 核对队伍。传卡面的 key 或干员的代号都行；同一位不能带两次。 */
export function checkSquad(state, keys, { full = true } = {}) {
  const list = Array.isArray(keys) ? keys.map(String) : [];
  if (list.length > SQUAD_MAX || (full && list.length < SQUAD_MIN)) throw new HttpError(400, `请选 ${SQUAD_MIN} 到 ${SQUAD_MAX} 位干员。`);
  const squad = list.map((key) => {
    const op = OPERATORS.get(key) || OPERATOR_BY_ID.get(key.split(':')[0]);
    if (!op) throw new HttpError(400, '这位干员还不能参加远征。');
    return memberFor(state, op.id);
  });
  if (new Set(squad.map((member) => member.code)).size !== squad.length) throw new HttpError(400, '同一位干员只能带一次。');
  return squad;
}

/** 每两位一句话，附上会出现的联动牌。 */
function linkViews(codes) {
  return codes.flatMap((a, index) => codes.slice(index + 1).map((b) => (
    { ops: [a, b], text: pairNote(a, b), cards: linksOf([a, b]).map((id) => ({ id, name: CARDS.get(id).name })) }
  )));
}

/** 选人时的预览：生命、补给、联动和开局牌组。 */
export function previewSquad(state, keys) {
  const squad = checkSquad(state, keys, { full: false });
  return {
    squad: squad.map(memberView),
    hp: squadHp(squad),
    supply: SUPPLY.start,
    foe_hp: SIZE_HP[squad.length] || 1,
    links: linkViews(squad.map((member) => member.code)),
    cards: squadCards(squad).map((card) => cardView(card)),
  };
}
