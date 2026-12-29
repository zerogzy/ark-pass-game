/** 出牌前的预计：把局面复制一份真打一遍，只取这张牌自己造成的结果，所以和实际结算分毫不差。 */
import { CARDS } from '../content/cards.js';
import { blockedReason, needsTarget, pickCount, playCard } from './battle.js';
import { alive } from './values.js';

const copyUnit = (unit) => ({ ...unit, status: { ...unit.status }, fresh: { ...unit.fresh } });

/** 只复制战斗会改到的部分，比整局复制快几十倍；牌在战斗里不会变，共用就行。 */
export function forkBattle(run) {
  const { battle } = run;
  const copy = {
    ...battle,
    me: copyUnit(battle.me),
    enemies: battle.enemies.map((enemy) => ({ ...copyUnit(enemy), passive: { ...enemy.passive } })),
    draw: [...battle.draw],
    hand: [...battle.hand],
    discard: [...battle.discard],
    exhaust: [...battle.exhaust],
    auras: battle.auras.map((aura) => ({ ...aura })),
    intents: { ...battle.intents },
  };
  return { ...run, battle: copy, relics: run.relics.map((relic) => ({ ...relic })), stats: { ...run.stats } };
}

/** 随机打谁不能提前告诉前端，这种牌只标 random，单段伤害看 live。 */
const isRandom = (def) => def.fx.some((fx) => fx.op === 'hit' && fx.to === 'random');

function hitsOf(run, card, def, target) {
  const { battle } = run;
  const picks = battle.hand.filter((item) => item !== card).slice(0, pickCount(battle, def)).map((item) => item.uid);
  const events = [];
  playCard(forkBattle(run), { uid: card.uid, target, picks }, events);
  const hits = new Map();
  for (const event of events) {
    if (event.type !== 'hit' || event.from !== 'me') continue;
    const entry = hits.get(event.to) || { to: event.to, hits: [], total: 0, lost: 0, kill: false };
    entry.hits.push(event.n);
    entry.total += event.n;
    entry.lost += event.lost;
    entry.kill = event.hp <= 0;
    hits.set(event.to, entry);
  }
  return [...hits.values()];
}

/**
 * 手里这张牌打向每个目标的预计伤害：{ 目标: [{ to, hits, total, lost, kill }] }，不用选目标的牌只有 all 一项。
 * 打不出去或不造成伤害时是 null。
 */
export function previewCard(run, card) {
  const def = CARDS.get(card.id);
  if (!def.fx.some((fx) => fx.op === 'hit') || blockedReason(run, card)) return null;
  if (isRandom(def)) return { random: true };
  if (!needsTarget(def)) return { all: hitsOf(run, card, def, null) };
  return Object.fromEntries(alive(run.battle).map((enemy) => [enemy.uid, hitsOf(run, card, def, enemy.uid)]));
}
