/** 出牌前的预计：把局面复制一份真打一遍，只取这张牌自己造成的结果，所以和实际结算分毫不差。 */
import { needsTarget, playCard } from './battle.js';
import { forkBattle } from './fork.js';
import { blockedReason, face } from './traits.js';
import { alive } from './values.js';

const HARM = ['hit', 'boom', 'lose'];

/** 牌堆顺序和随机种子不能让前端猜到，所以预演时换成和真实顺序无关的几种假顺序。 */
const SHAMS = [
  { rng: 1, order: (a, b) => a.uid - b.uid },
  { rng: 77, order: (a, b) => b.uid - a.uid },
  { rng: 4099, order: (a, b) => ((a.uid * 7) % 11) - ((b.uid * 7) % 11) || a.uid - b.uid },
];

/** 真打一遍。中途随机挑过目标的、几种假顺序打出来不一样的，返回 null，只能说是随机。 */
function hitsOf(run, card, target) {
  const first = playOnce(run, card, target, SHAMS[0]);
  if (!first.lucky || !first.hits) return first.hits;
  const mark = JSON.stringify(first.hits);
  const same = SHAMS.slice(1).every((sham) => JSON.stringify(playOnce(run, card, target, sham).hits) === mark);
  return same ? first.hits : null;
}

/** lucky 表示动过牌堆或随机数，结果可能靠运气。 */
function playOnce(run, card, target, { rng, order }) {
  const copy = forkBattle(run);
  copy.rng = rng;
  copy.battle.random = false;
  copy.battle.draw.sort(order);
  const { length } = copy.battle.draw;
  const events = [];
  playCard(copy, { uid: card.uid, target }, events);
  const lucky = copy.rng !== rng || copy.battle.draw.length !== length;
  if (copy.battle.random) return { lucky, hits: null };
  const hits = new Map();
  for (const event of events) {
    const to = event.to || event.who;
    if (!HARM.includes(event.type) || !to.startsWith('e')) continue;
    const entry = hits.get(to) || { to, hits: [], total: 0, lost: 0, kill: false };
    entry.hits.push(event.n);
    entry.total += event.n;
    entry.lost += event.lost ?? event.n;
    entry.kill = event.hp <= 0;
    hits.set(to, entry);
  }
  return { lucky, hits: [...hits.values()] };
}

/**
 * 手里这张牌打向每个目标的预计伤害：{ 目标: [{ to, hits, total, lost, kill }] }，不用选目标的牌只有 all 一项。
 * 打不出去或不造成伤害时是 null；要靠随机的是 { random: true }。
 */
export function previewCard(run, card) {
  const def = face(card);
  if (run.battle.asks.length || blockedReason(run, card)) return null;
  const targets = needsTarget(def) ? alive(run.battle).map((enemy) => enemy.uid) : [null];
  const list = targets.map((uid) => [uid || 'all', hitsOf(run, card, uid)]);
  if (list.some(([, hits]) => !hits)) return def.kind === 'attack' ? { random: true } : null;
  return list.some(([, hits]) => hits.length) ? Object.fromEntries(list) : null;
}
