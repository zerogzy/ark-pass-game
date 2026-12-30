/**
 * 效果结算。牌、敌人动作、天赋、收藏品和持续效果都是一串 { op, ... }，在这里逐条执行，边执行边记事件。
 *
 * 一条效果的字段：n 数值，times 段数，to 对谁（foe 目标、foes 全体对手、random 随机一名、self 自己、allies 全体敌人），
 * per / timesPer 随局面增加，when 条件不满足就跳过，pierce 无视护盾。
 * ctx：run、battle、events、src 出手的单位、target 选中的目标、up 是否精修、power 干员强度、card 打出的牌、
 * by 谁出手（干员 key、敌人或召唤物的 uid）、act 动作类型（attack 普通攻击、skill 技能）、tossed 这次弃掉几张、spent 花了几点费用。
 */
import { askPick, ASKING } from './ask.js';
import { drawCards, exhaustCard, HAND_OPS } from './hand.js';
import { hook, MECH_OPS } from './mechs.js';
import { pickOne } from './rng.js';
import { callFoe } from './spawn.js';
import { STATUSES } from './statuses.js';
import { SUMMON_OPS } from './summons.js';
import { fire } from './triggers.js';
import { alive, baseHit, conditionOf, finalHit, growth, isOurs, modOf, perBonus, scaled, stacks, val } from './values.js';

/** 记一条事件，带上是谁做的、用的什么动作。 */
export const emit = (ctx, event) => ctx.events.push({ ...event, by: ctx.by ?? null, act: ctx.act ?? null });

export function targetsOf(ctx, to = 'foe') {
  const { battle, src, target } = ctx;
  if (to === 'self') return [src.ally ? battle.me : src];
  if (to === 'allies') return alive(battle);
  if (!isOurs(battle, src)) return battle.me.hp > 0 ? [battle.me] : [];
  if (to === 'foe') return target && target.hp > 0 ? [target] : [];
  const foes = alive(battle);
  if (to === 'others') return foes.filter((foe) => foe !== target);
  if (to === 'random') {
    battle.random = foes.length > 1 || battle.random;
    return foes.length ? [pickOne(ctx.run, foes)] : [];
  }
  return foes;
}

/** 生命归零：玩家先看干员机制和收藏品能不能保命；敌人倒下触发 kill 和它自己的遗招。 */
export function fall(ctx, unit) {
  const { run, battle, events } = ctx;
  if (unit !== battle.me) {
    unit.block = 0;
    emit(ctx, { type: 'death', who: unit.uid });
    run.stats.kills += 1;
    if (unit.last) {
      const own = { ...ctx, src: unit, target: battle.me, ghost: true, by: unit.uid, act: 'skill', card: null, up: false, power: 1 };
      runEffects(own, unit.last);
    }
    ctx.kills = (ctx.kills || 0) + 1;
    fire({ ...ctx, target: unit }, 'kill');
    return;
  }
  if (hook(ctx, 'fatal').length) return;
  const needle = run.relics.find((relic) => relic.id === 'needle' && !relic.used);
  if (!needle) {
    battle.over = 'lose';
    emit(ctx, { type: 'death', who: 'me' });
    return;
  }
  needle.used = true;
  unit.hp = Math.max(1, Math.round(unit.maxHp * modOf(run, 'revive')));
  events.push({ type: 'relic', id: 'needle' }, { type: 'heal', who: 'me', n: unit.hp, hp: unit.hp });
}

/** 玩家每失去一次生命记一笔，敌人回合里挨的打算到下一回合。 */
function wounded(ctx) {
  ctx.battle.wounds += 1;
  ctx.battle.harmed = true;
  fire(ctx, 'hurt');
}

/** 直接失去生命，不看护盾。why：burn 灼燃、thorns 反击、effect 牌或收藏品。 */
export function loseHp(ctx, unit, n, why) {
  if (unit.hp <= 0 || n <= 0) return;
  unit.hp = Math.max(0, unit.hp - n);
  emit(ctx, { type: 'lose', who: unit.uid, n, hp: unit.hp, why });
  if (unit.hp <= 0) fall(ctx, unit);
  else if (unit === ctx.battle.me) wounded(ctx);
}

/** 打出一段攻击：先看闪避，再扣护盾和生命，然后结算反击。随从不吃反击。 */
export function strike(ctx, unit, fx, index, count) {
  const { run, battle, src } = ctx;
  const n = finalHit(run, src, unit, baseHit({ ...ctx, target: unit }, fx), ctx);
  if (stacks(unit, 'dodge') > 0) {
    emit(ctx, { type: 'dodge', who: unit.uid, from: src.uid });
    addStatus(ctx, unit, 'dodge', -1);
    if (unit === battle.me) fire({ ...ctx, target: src }, 'dodge');
    return;
  }
  const blocked = fx.pierce ? 0 : Math.min(unit.block, n);
  unit.block -= blocked;
  // 随从能替玩家挡下护盾没挡住的部分。
  const saved = unit === battle.me && n > blocked ? hook(ctx, 'absorb', unit, n - blocked).reduce((sum, part) => sum + part, 0) : 0;
  const lost = Math.max(0, Math.min(unit.hp, n - blocked - saved));
  unit.hp -= lost;
  emit(ctx, { type: 'hit', from: src.uid, to: unit.uid, n, blocked, lost, hp: unit.hp, block: unit.block, index, count });
  if (isOurs(battle, src)) run.stats.damage += lost;
  for (const extra of fx.onHit || []) addStatus(ctx, unit, extra.id, val(extra.n, ctx.up));

  if (unit.hp <= 0) fall(ctx, unit);
  else if (unit === battle.me) {
    battle.struck += 1;
    fire({ ...ctx, target: src }, 'taken');
    if (lost) wounded(ctx);
    if (blocked) fire({ ...ctx, target: src, blocked, whole: blocked === n }, 'blocked');
  }
  if (isOurs(battle, src)) fire({ ...ctx, target: unit, lost }, 'struck');
  if (stacks(unit, 'thorns') > 0 && !battle.over && !src.ally) loseHp({ ...ctx, by: unit.uid }, src, stacks(unit, 'thorns'), 'thorns');
}

/** 加减一种状态。敌人回合里刚给玩家挂上的易伤、虚弱当回合不减。 */
export function addStatus(ctx, unit, id, n) {
  if (!n || unit.hp <= 0) return;
  const before = stacks(unit, id);
  const value = before + n;
  if (value === 0) delete unit.status[id];
  else unit.status[id] = value;
  if (!before && ctx.battle.acting && unit === ctx.battle.me) unit.fresh[id] = true;
  emit(ctx, { type: 'status', who: unit.uid, id, n, value });
}

export function gainBlock(ctx, unit, n) {
  if (n <= 0 || unit.hp <= 0) return;
  unit.block += n;
  emit(ctx, { type: 'block', who: unit.uid, n, value: unit.block });
  if (unit === ctx.battle.me) fire(ctx, 'guard');
}

export function healUnit(ctx, unit, n) {
  if (n <= 0 || unit.hp <= 0) return;
  const gained = Math.min(n, unit.maxHp - unit.hp);
  unit.hp += gained;
  emit(ctx, { type: 'heal', who: unit.uid, n: gained, hp: unit.hp });
  if (unit === ctx.battle.me) fire(ctx, 'heal');
}

/** 施加给对手的层数，算上收藏品的加成。 */
function statusAmount(ctx, fx) {
  const bonus = { burn: 'burnPlus', bind: 'bindPlus' }[fx.id];
  const extra = bonus && isOurs(ctx.battle, ctx.src) && fx.to !== 'self' ? modOf(ctx.run, bonus) : 0;
  return val(fx.n, ctx.up) + perBonus(ctx, fx.per) + extra;
}

/** 护盾、回复的数量；召唤物的强化也加在上面。 */
const amountOf = (ctx, fx) => scaled(fx.n, ctx) + perBonus(ctx, fx.per) + growth(ctx) + (ctx.src.ally ? stacks(ctx.src, 'strength') : 0);

/** 记下一条持续效果；fx 为空表示它只是改了规则，列出来给玩家看。 */
function noteAura(ctx, fx) {
  const { battle, card, up, power } = ctx;
  battle.auraCount += 1;
  const aura = { uid: `a${battle.auraCount}`, card: card?.id || null, key: card?.key || ctx.key || '', up, power, fx, from: card?.uid ?? null, n: 0, turn: 0, used: 0 };
  battle.auras = [...battle.auras, aura];
  ctx.events.push({ type: 'aura', uid: aura.uid, id: aura.card });
}

/** 一条效果由谁执行：通用的在这里，手牌、随从和干员机制的各有各的表。 */
const opOf = (op) => OPS[op] || HAND_OPS[op] || SUMMON_OPS[op] || MECH_OPS[op];

const OPS = {

  pick: askPick,

  hit(ctx, fx) {
    const times = (val(fx.times, ctx.up) ?? 1) + perBonus(ctx, fx.timesPer) + (ctx.moreTimes || 0);
    // sweep：单体攻击临时改成打所有敌人。
    const to = ctx.sweep && (fx.to || 'foe') === 'foe' ? 'foes' : fx.to;
    for (let i = 0; i < times; i += 1) {
      for (const unit of targetsOf(ctx, to)) {
        if ((ctx.src.hp <= 0 && !ctx.ghost) || ctx.battle.over) return;
        if (unit.hp > 0) strike(ctx, unit, fx, i + 1, times);
      }
    }
  },
  block: (ctx, fx) => targetsOf(ctx, fx.to || 'self').forEach((unit) => gainBlock(ctx, unit, amountOf(ctx, fx))),
  heal: (ctx, fx) => targetsOf(ctx, fx.to || 'self').forEach((unit) => healUnit(ctx, unit, amountOf(ctx, fx))),
  lose: (ctx, fx) => targetsOf(ctx, fx.to).forEach((unit) => loseHp(ctx, unit, val(fx.n, ctx.up) + perBonus({ ...ctx, target: unit }, fx.per), 'effect')),

  status(ctx, fx) {
    for (const unit of targetsOf(ctx, fx.to)) {
      addStatus(ctx, unit, fx.id, statusAmount({ ...ctx, target: unit }, fx));
      if (isOurs(ctx.battle, ctx.src) && STATUSES[fx.id].debuff && unit !== ctx.battle.me) fire({ ...ctx, target: unit }, 'debuff');
    }
  },

  draw: (ctx, fx) => drawCards(ctx, val(fx.n, ctx.up) + perBonus(ctx, fx.per)),
  energy(ctx, fx) {
    const n = val(fx.n, ctx.up) + perBonus(ctx, fx.per);
    if (!n) return;
    ctx.battle.energy += n;
    emit(ctx, { type: 'energy', n, value: ctx.battle.energy });
  },

  /** 净化：清掉自己的全部减益。 */
  cleanse(ctx) {
    const unit = ctx.src.ally ? ctx.battle.me : ctx.src;
    for (const id of Object.keys(unit.status)) {
      if (STATUSES[id].debuff) addStatus(ctx, unit, id, -unit.status[id]);
    }
  },

  /** 立刻按灼燃层数扣一次生命，层数不减。 */
  burst(ctx, fx) {
    for (let i = 0; i < (val(fx.n, ctx.up) || 1); i += 1) {
      for (const unit of targetsOf(ctx, fx.to)) loseHp(ctx, unit, stacks(unit, 'burn'), 'burn');
    }
  },

  /** 把目标身上的一种状态同样给其他敌人挂上。 */
  spread(ctx, fx) {
    const n = ctx.target ? stacks(ctx.target, fx.id) : 0;
    for (const unit of targetsOf(ctx, 'others')) addStatus(ctx, unit, fx.id, n);
  },

  /** 目标身上的一种状态变成几倍。 */
  amplify: (ctx, fx) => targetsOf(ctx, fx.to).forEach((unit) => addStatus(ctx, unit, fx.id, stacks(unit, fx.id) * (val(fx.n, ctx.up) - 1))),

  /** 去掉目标的护盾和装甲。 */
  shatter(ctx, fx) {
    for (const unit of targetsOf(ctx, fx.to)) {
      if (unit.block) {
        unit.block = 0;
        emit(ctx, { type: 'block', who: unit.uid, n: 0, value: 0 });
      }
      addStatus(ctx, unit, 'plate', -stacks(unit, 'plate'));
    }
  },

  /** 生命比例不高于 n% 的目标直接倒下，首领除外。 */
  slay(ctx, fx) {
    for (const unit of targetsOf(ctx, fx.to)) {
      if (!unit.boss && unit.hp * 100 <= unit.maxHp * val(fx.n, ctx.up)) loseHp(ctx, unit, unit.hp, 'slay');
    }
  },

  supply(ctx, fx) {
    const n = val(fx.n, ctx.up);
    ctx.run.supply = Math.max(0, ctx.run.supply + n);
    ctx.events.push({ type: 'supply', n, value: ctx.run.supply });
  },

  /** 目标跳过下一次行动，首领免疫。 */
  stun(ctx, fx) {
    for (const unit of targetsOf(ctx, fx.to)) {
      if (!unit.boss) emit(ctx, { type: 'stun', who: unit.uid });
      unit.stunned = !unit.boss || unit.stunned;
    }
  },

  /** 改一条规则，这场战斗一直有效；until 是 turn 的只管这回合。 */
  rule(ctx, fx) {
    const { battle } = ctx;
    const n = val(fx.n, ctx.up) ?? 1;
    battle.rules = { ...battle.rules, [fx.id]: (battle.rules[fx.id] || 0) + n };
    if (fx.until) battle.brief = { ...battle.brief, [fx.id]: (battle.brief[fx.id] || 0) + n };
    ctx.events.push({ type: 'rule', id: fx.id, n: battle.rules[fx.id] });
    if (!fx.until && ctx.card) noteAura(ctx, null);
  },

  /** 敌人叫来同伴，场上最多五名。 */
  call: (ctx, fx) => callFoe(ctx, fx.id),

  /** 持续效果。until 是 turn 的到回合结束，next 的到下回合开始。 */
  aura: (ctx, fx) => noteAura(ctx, fx),

  /** 留到下回合开始时再执行。 */
  later(ctx, fx) {
    ctx.battle.later = [...ctx.battle.later, { fx: fx.fx, up: ctx.up, power: ctx.power, key: ctx.key || '' }];
  },
};

/**
 * 逐条执行。玩家倒下后不再继续；when 按执行到这一条时的局面判断。
 * 碰到要玩家选的，把剩下的记在 battle.asks 里先停下，选完再接着执行。
 */
export function runEffects(ctx, list) {
  for (let index = 0; index < list.length; index += 1) {
    const fx = list[index];
    if (ctx.battle.over || (ctx.src.hp <= 0 && !ctx.ghost)) return;
    // 持续效果的条件留到触发时再看。
    if (fx.when && fx.op !== 'aura' && !conditionOf(fx.when).test(ctx)) continue;
    if (opOf(fx.op)(ctx, fx, list.slice(index + 1)) === ASKING) return;
  }
}

export { drawCards, exhaustCard };
