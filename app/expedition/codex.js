/** 图录：记下见过的牌、收藏品和敌人。一局里见到的先记在这一局的 codex 上，结算时并进玩家的统计。 */
import { CARD_IDS, CARDS } from './content/cards.js';
import { ENEMIES } from './content/enemies.js';
import { RELICS } from './content/relics.js';
import { OPERATORS } from './content/roster.js';
import { relicView } from './engine/describe.js';
import { cardView } from './engine/view.js';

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
    cards: cards.filter((id) => CARDS.get(id)?.tier !== undefined && CARDS.get(id).kind !== 'junk'),
    relics: [...relics, ...(shop?.relics || [])].map((relic) => relic.id).concat(reward?.relics || []),
    enemies: (battle?.enemies || []).map((enemy) => enemy.id),
  });
}

/** 牌面上印谁：谁的牌印谁，联动牌印名字在前的那位，中立牌不印人。 */
function faceOf(def) {
  const op = OPERATORS.get(def.link ? def.link[0] : def.op);
  return op ? `${op.id}:2` : '';
}

function enemyBrief(id) {
  const { model, name, kind, act, moves } = ENEMIES.get(id);
  return { id, model, name, kind, act, moves: Object.values(moves).map((move) => move.name) };
}

/** 整本图录，没见过的只给代号和类别。 */
export function codexView(book) {
  const seen = mergeSeen(book);
  const fill = (kind, ids, view, hint) => ids.map((id) => (
    seen[kind].includes(id) ? { ...view(id), seen: true } : { id, seen: false, ...hint(id) }
  ));
  return {
    cards: fill('cards', CARD_IDS, (id) => cardView({ id, key: faceOf(CARDS.get(id)), up: false, power: 1 }), (id) => ({ kind: CARDS.get(id).kind, op: CARDS.get(id).op || null })),
    relics: fill('relics', [...RELICS.keys()], relicView, (id) => ({ boss: Boolean(RELICS.get(id).boss) })),
    enemies: fill('enemies', [...ENEMIES.keys()], enemyBrief, (id) => ({ kind: ENEMIES.get(id).kind })),
  };
}
