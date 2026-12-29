/**
 * 触发：收藏品、队伍加成、玩家的持续牌和敌人的机制，都挂在同一批时机上。
 *
 * 时机：battleStart 开场抽完牌后，turnStart 每回合抽完牌后，turnEnd 玩家结束回合时，roundEnd 敌人都行动完后，battleEnd 胜利后，
 * play / playAttack / playSkill 打出牌后，discard 因效果弃牌，exhaust 消耗，shuffle 洗牌，kill 敌人倒下，hurt 玩家失去生命，heal 玩家回复。
 * every 每几次触发一次，limit 每回合最多几次，when 条件。
 */
import { CARDS } from '../content/cards.js';
import { ENEMIES } from '../content/enemies.js';
import { RELICS } from '../content/relics.js';
import { runEffects } from './effects.js';
import { bonusTriggers } from './squad.js';
import { alive, CONDITIONS, val } from './values.js';

/** 触发套触发的上限，防止互相触发停不下来。 */
const MAX_DEPTH = 6;

/** 计数并判断这一次该不该生效；holder 上存计数 n、上次生效的回合 turn 和当回合次数 used。 */
function ready(ctx, holder, trigger) {
  if (trigger.when && !CONDITIONS[trigger.when].test(ctx)) return false;
  if (trigger.every) {
    holder.n = (holder.n || 0) + 1;
    if (holder.n < val(trigger.every, ctx.up)) return false;
    holder.n = 0;
  }
  if (trigger.limit) {
    if (holder.turn !== ctx.battle.turn) {
      holder.turn = ctx.battle.turn;
      holder.used = 0;
    }
    if (holder.used >= trigger.limit) return false;
    holder.used += 1;
  }
  return true;
}

export const passiveOf = (enemy) => ENEMIES.get(enemy.id).phases[enemy.phase].passive || null;
export const auraDef = (aura) => CARDS.get(aura.card).fx[aura.fx];

export function fire(parent, on) {
  const { run, battle, events } = parent;
  const depth = (parent.depth || 0) + 1;
  if (depth > MAX_DEPTH || battle.over) return;
  const mine = { run, battle, events, src: battle.me, target: null, up: false, power: 1, picked: [], depth };

  const attempt = (holder, trigger, ctx, event) => {
    if (trigger.on !== on || battle.over || !ready(ctx, holder, trigger)) return;
    if (event) events.push(event);
    runEffects(ctx, trigger.fx);
  };
  for (const relic of [...run.relics]) {
    for (const trigger of RELICS.get(relic.id).triggers || []) attempt(relic, trigger, mine, { type: 'relic', id: relic.id });
  }
  for (const { id, triggers } of bonusTriggers(run)) {
    for (const trigger of triggers) attempt({}, trigger, mine, { type: 'bonus', id });
  }
  for (const aura of [...battle.auras]) {
    attempt(aura, auraDef(aura), { ...mine, up: aura.up, power: aura.power }, { type: 'aura_fire', uid: aura.uid });
  }
  for (const enemy of alive(battle)) {
    const passive = passiveOf(enemy);
    if (passive) attempt(enemy.passive, passive, { ...mine, src: enemy }, { type: 'passive', who: enemy.uid, name: passive.name });
  }
}
