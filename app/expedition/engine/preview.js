/** 出牌前的预计：把局面复制一份真打一遍，只取这张牌自己造成的结果，所以和实际结算分毫不差。 */
import { needsTarget, playCard } from './battle.js';
import { forkBattle } from './fork.js';
import { blockedReason, face } from './traits.js';
import { alive } from './values.js';

const HARM = ['hit', 'boom', 'lose'];

/** 真打一遍。中途随机挑过目标的返回 null，不能提前告诉前端会打谁。 */
function hitsOf(run, card, target) {
  const copy = forkBattle(run);
  copy.battle.random = false;
  const events = [];
  playCard(copy, { uid: card.uid, target }, events);
  if (copy.battle.random) return null;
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
  return [...hits.values()];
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
