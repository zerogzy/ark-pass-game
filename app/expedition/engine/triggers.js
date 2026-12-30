/**
 * 触发：干员机制、天赋、分队、收藏品、持续牌和敌人的机制，都挂在同一批时机上，按这个顺序执行。
 *
 * 时机：battleStart 开场抽完牌后，turnStart 每回合抽完牌后，turnEnd 玩家结束回合时，roundEnd 敌人都行动完后，battleEnd 胜利后，
 * play / playAttack / playSkill / playPower / playToken 打出牌后，discard 因效果弃牌，nimble 灵动打出后，exhaust 消耗，create 生成小牌，
 * shuffle 洗牌，kill 敌人倒下，struck 我方打中一段，debuff 给敌人挂上减益，hurt 玩家失去生命，blocked 护盾挡下伤害，dodge 闪开攻击，
 * guard 获得护盾，heal 玩家回复，summon / summonAct / allyDown 随从来去和行动，以及各计数的代号（剑势、弹药……）增加时。
 * every 每几次触发一次，limit 每回合最多几次，when 条件。
 */
import { BANDS } from '../content/bands.js';
import { ENEMIES } from '../content/enemies.js';
import { RELICS, suitsSquad } from '../content/relics.js';
import { OPERATORS } from '../content/roster.js';
import { runEffects } from './effects.js';
import { hook } from './mechs.js';
import { alive, conditionOf, val } from './values.js';

/** 触发套触发的上限，防止互相触发停不下来。 */
const MAX_DEPTH = 6;

/** 计数并判断这一次该不该生效；holder 上存计数 n、上次生效的回合 turn 和当回合次数 used。 */
function ready(ctx, holder, trigger) {
  if (trigger.when && !conditionOf(trigger.when).test(ctx)) return false;
  if (trigger.every) {
    // 计数类的时机一次可能加好几点，多出来的留着。
    const every = val(trigger.every, ctx.up);
    holder.n = (holder.n || 0) + (ctx.amount || 1);
    if (holder.n < every) return false;
    holder.n = Math.min(holder.n - every, every - 1);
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

/** on 是时机。parent 里的目标、这次弃掉或消耗的牌（gone）、数量（amount）一起传下去。 */
export function fire(parent, on) {
  const { run, battle, events } = parent;
  const depth = (parent.depth || 0) + 1;
  if (depth > MAX_DEPTH || battle.over) return;
  const mine = {
    run, battle, events, src: battle.me, target: parent.target || null, up: false, power: 1, depth, key: '', by: null, act: 'skill', card: null,
    gone: parent.gone, made: parent.made, amount: parent.amount, lost: parent.lost, blocked: parent.blocked, whole: parent.whole, ally: parent.ally,
    again: parent.again, auto: parent.auto, played: parent.card, foe: parent.target || null,
  };
  hook(mine, on);

  const attempt = (holder, trigger, ctx, event) => {
    if (trigger.on !== on || battle.over || !ready(ctx, holder, trigger)) return;
    if (event) events.push(event);
    runEffects(ctx, trigger.fx);
  };
  run.squad.forEach((member, index) => {
    for (const trigger of OPERATORS.get(member.code)?.talent.triggers || []) {
      const own = { ...mine, key: member.key, by: member.key, power: member.power };
      attempt(battle.talents[index], trigger, own, { type: 'talent', key: member.key });
    }
  });
  for (const trigger of BANDS.get(run.band)?.triggers || []) attempt(battle.band, trigger, { ...mine }, { type: 'band', id: run.band });
  for (const relic of run.relics) {
    const def = RELICS.get(relic.id);
    // 先看有没有这个时机，再核对归不归这支队，模拟里这里一局要走几十万次。
    if (!def.triggers?.some((trigger) => trigger.on === on) || !suitsSquad(def, run.squad)) continue;
    for (const trigger of def.triggers) attempt(relic, trigger, { ...mine }, { type: 'relic', id: relic.id });
  }
  for (const aura of battle.auras.filter((item) => item.fx)) {
    // 刚打出来的这张自己不算一次。
    if (on.startsWith('play') && aura.from !== null && aura.from === parent.card?.uid) continue;
    attempt(aura, aura.fx, { ...mine, up: aura.up, power: aura.power, key: aura.key, by: aura.key || null }, { type: 'aura_fire', uid: aura.uid });
  }
  for (const enemy of alive(battle)) {
    const passive = passiveOf(enemy);
    if (!passive || passive.on !== on || hook(mine, 'mutes', enemy).length) continue;
    attempt(enemy.passive, passive, { ...mine, src: enemy, target: battle.me, by: enemy.uid }, { type: 'passive', who: enemy.uid, name: passive.name });
  }
}
