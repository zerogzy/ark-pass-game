/** 图录：记下见过的牌、收藏品和敌人。一局里见到的先记在这一局的 codex 上，结算时并进玩家的统计。 */
import { getCard } from '../catalog.js';
import { CARD_IDS, CARDS } from './content/cards.js';
import { ENEMIES } from './content/enemies.js';
import { RELICS } from './content/relics.js';
import { BORROWED } from './content/squads.js';
import { cardView, relicView } from './engine/view.js';

const KINDS = ['cards', 'relics', 'enemies'];

/** 合起来去重，三类都在。 */
export function mergeSeen(...books) {
  return Object.fromEntries(KINDS.map((kind) => [kind, [...new Set(books.flatMap((book) => book?.[kind] || []))]]));
}

/** 把眼前这个画面里露过面的都记到这一局上。每走一步调用一次。 */
export function noteSeen(run) {
  const { deck, relics, reward, shop, battle } = run;
  const cards = [deck, reward?.cards, shop?.cards].flatMap((list) => list || []).map((card) => card.id);
  run.codex = mergeSeen(run.codex, {
    cards: cards.filter((id) => CARDS.get(id).kind !== 'junk'),
    relics: [...relics, ...(shop?.relics || [])].map((relic) => relic.id).concat(reward?.relics || []),
    enemies: (battle?.enemies || []).map((enemy) => enemy.id),
  });
}

/** 牌面上印谁：专属牌印本人，其余印借用名单里同职业的那位。 */
function faceOf(def) {
  if (def.op) return getCard(`${def.op}:2`) ? `${def.op}:2` : `${def.op}:1`;
  return BORROWED.find((key) => getCard(key).profession === def.prof);
}

function enemyBrief(id) {
  const { op, kind, moves } = ENEMIES.get(id);
  return { id, key: op, name: getCard(op).name, kind, moves: Object.values(moves).map((move) => move.name) };
}

/** 整本图录，没见过的只给代号和类别。 */
export function codexView(book) {
  const seen = mergeSeen(book);
  const fill = (kind, ids, view, hint) => ids.map((id) => (
    seen[kind].includes(id) ? { ...view(id), seen: true } : { id, seen: false, ...hint(id) }
  ));
  return {
    cards: fill('cards', CARD_IDS, (id) => cardView({ id, key: faceOf(CARDS.get(id)), up: false, power: 1 }), (id) => ({ kind: CARDS.get(id).kind })),
    relics: fill('relics', [...RELICS.keys()], relicView, (id) => ({ boss: Boolean(RELICS.get(id).boss) })),
    enemies: fill('enemies', [...ENEMIES.keys()], enemyBrief, (id) => ({ kind: ENEMIES.get(id).kind })),
  };
}
