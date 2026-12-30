/** 打出一张牌：玩家自己打的和「灵动」自动打的走同一段结算。 */
import { PLAY_CAP } from '../content/balance.js';
import { exhaustCard, runEffects } from './effects.js';
import { settled } from './hand.js';
import { hook, MECH_AIMED } from './mechs.js';
import { pickOne } from './rng.js';
import { face, isExhausted, powerOf } from './traits.js';
import { fire } from './triggers.js';
import { alive, endAim } from './values.js';

const AIMED = ['hit', 'status', 'lose', 'burst', 'spread', 'amplify', 'shatter', 'slay', 'stun'];

/** 需要玩家指定目标的牌：有一条效果是打向单个目标的。 */
export const needsTarget = (def) => def.fx.some((fx) => (AIMED.includes(fx.op) || MECH_AIMED.has(fx.op)) && (fx.to || 'foe') === 'foe');

/** 普通攻击还是技能，前端按它播动作。 */
export const actOf = (def) => (def.kind === 'attack' && !def.skill ? 'attack' : 'skill');

const FIRES = { attack: 'playAttack', skill: 'playSkill', power: 'playPower' };

/** 联动牌由两位一起出手：另一位的 key。 */
function partnerOf(run, def, key) {
  if (!def.link) return null;
  return run.squad.find((member) => def.link.includes(member.code) && member.key !== key)?.key || null;
}

const playEvent = (run, card, foe, more) => {
  const def = face(card);
  const mate = partnerOf(run, def, card.key);
  return { type: 'play', uid: card.uid, id: card.id, by: card.key || null, with: mate, act: actOf(def), target: foe?.uid || null, energy: run.battle.energy, ...more };
};

/** 一张牌打一遍。目标在前一遍倒下了，就换成还站着的随机一名。 */
function once(ctx, def, times) {
  if (ctx.target && ctx.target.hp <= 0 && alive(ctx.battle).length) ctx.target = endAim(ctx.battle) || pickOne(ctx.run, alive(ctx.battle));
  ctx.tossed = 0;
  ctx.again = times;
  ctx.moreTimes = 0;
  // 几个机制同时给多打几段的，加在一起。
  for (const { moreTimes = 0, ...patch } of hook(ctx, 'begin', def)) Object.assign(ctx, patch, { moreTimes: ctx.moreTimes + moreTimes });
  runEffects(ctx, def.fx);
}

/** 牌已经离开原来的地方：执行效果（可能不止一遍）、放进该去的牌堆、触发打牌后的效果。 */
export function resolveCard(run, card, foe, { spent = 0, depth = 0, auto = false }, events) {
  const { battle } = run;
  const def = face(card);
  const ctx = {
    run, battle, events, src: battle.me, target: foe, up: card.up, power: powerOf(run, card), card, key: card.key, by: card.key || null, act: actOf(def), spent, depth, auto,
  };
  const extra = hook(ctx, 'repeat', def).reduce((sum, n) => sum + n, 0);
  once(ctx, def, 0);
  for (let i = 1; i <= extra && !battle.over; i += 1) {
    events.push(playEvent(run, card, ctx.target, { cost: 0, again: i }));
    once(ctx, def, i);
  }
  // 持续牌打出后离场，不进任何一堆。
  const placed = hook(ctx, 'resolved', card, def).includes(true);
  if (!placed && isExhausted(card) && !hook(ctx, 'spare', card).length) exhaustCard(ctx, card);
  else if (!placed && def.kind !== 'power') battle.discard.push(settled(card));
  battle.played += 1;
  if (def.kind === 'attack') battle.attacks += 1;
  run.stats.cards += 1;
  fire(ctx, 'play');
  if (card.token) fire(ctx, 'playToken');
  if (FIRES[def.kind]) fire(ctx, FIRES[def.kind]);
  battle.last = def.kind;
}

export function payAndPlay(run, card, foe, cost, events) {
  const { battle } = run;
  battle.energy -= cost;
  events.push(playEvent(run, card, foe, { cost }));
  resolveCard(run, card, foe, { spent: cost }, events);
}

/**
 * 免费打掉牌堆里的一张，灵动走这里（从弃牌堆）。from 写 null 表示牌已经从牌堆里拿出来了。foe 不写就随机，
 * 回合结束时打生命最低的。这回合打牌太多就不再触发，免得停不下来。
 */
export function autoPlay(ctx, card, { from = 'discard', foe: aim = null } = {}) {
  const { run, battle, events } = ctx;
  const foes = alive(battle);
  if (battle.over || battle.played >= PLAY_CAP || !foes.length || (from && !battle[from].includes(card))) return;
  if (from) battle[from] = battle[from].filter((item) => item !== card);
  let foe = null;
  if (needsTarget(face(card))) {
    const sure = aim?.hp > 0 ? aim : endAim(battle);
    foe = sure || pickOne(run, foes);
    battle.random = battle.random || !sure;
  }
  events.push(playEvent(run, card, foe, { cost: 0, auto: true }));
  resolveCard(run, card, foe, { depth: (ctx.depth || 0) + 1, auto: true }, events);
  if (from === 'discard') fire({ ...ctx, card }, 'nimble');
}
