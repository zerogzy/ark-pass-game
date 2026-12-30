/**
 * 随从：流形、仆役、Mon3tr 这类站在我方的单位。每种写在干员内容的 summons 里：
 * { id, name, model, hp, act 行动效果, auto 回合结束自己行动, max 同种最多几个 }。
 * 它们有自己的生命，默认不会被打；要替玩家挡伤害的，在机制的 absorb 里自己扣。
 */
import { SUMMONS } from '../content/roster.js';
import { emit, runEffects } from './effects.js';
import { hook } from './mechs.js';
import { pickOne } from './rng.js';
import { fire } from './triggers.js';
import { alive, endAim, perBonus, val } from './values.js';

export const alliesOf = (battle, id) => battle.allies.filter((ally) => ally.id === id);

/** 强化：伤害、护盾、回复都加上这么多。 */
export function empower(ctx, ally, n) {
  ally.status = { ...ally.status, strength: (ally.status.strength || 0) + n };
  emit(ctx, { type: 'empower', who: ally.uid, n, value: ally.status.strength });
}

/** 叫出一个。同种已经满了就问机制怎么办，没说法就强化第一个。返回叫出来的，或 null。 */
export function summon(ctx, id, more = {}) {
  const { battle } = ctx;
  const def = SUMMONS.get(id);
  const same = alliesOf(battle, id);
  if (same.length >= (def.max || 1)) {
    if (!hook(ctx, 'summonFull', def).length) empower(ctx, same[0], 1);
    return null;
  }
  battle.allyCount += 1;
  const hp = more.hp ?? def.hp ?? 1;
  const ally = {
    uid: `s${battle.allyCount}`, id, key: ctx.key || '', power: ctx.power, ally: true, hp, maxHp: hp, block: 0, status: {}, fresh: {}, ...more,
  };
  battle.allies = [...battle.allies, ally];
  emit(ctx, { type: 'summon', uid: ally.uid, id, key: ally.key, hp, max_hp: ally.maxHp });
  fire({ ...ctx, ally }, 'summon');
  return ally;
}

/** 随从生命增减。减到 0 就离场，触发 allyDown。 */
export function changeAllyHp(ctx, ally, n, why = 'effect') {
  const before = ally.hp;
  ally.hp = Math.max(0, ally.hp + n);
  ally.maxHp = Math.max(ally.maxHp, ally.hp);
  if (ally.hp === before) return;
  emit(ctx, { type: 'ally_hp', who: ally.uid, n: ally.hp - before, hp: ally.hp, max_hp: ally.maxHp, why });
  if (ally.hp > 0) return;
  removeAlly(ctx, ally);
}

export function removeAlly(ctx, ally) {
  ctx.battle.allies = ctx.battle.allies.filter((item) => item !== ally);
  emit(ctx, { type: 'ally_down', who: ally.uid, id: ally.id });
  fire({ ...ctx, ally }, 'allyDown');
}

/** 让一个随从行动一次。指定单个目标的动作打 focus，没有就随机一名敌人，回合结束时打生命最低的。 */
export function allyAct(ctx, ally, list = SUMMONS.get(ally.id).act) {
  const { run, battle, events } = ctx;
  const foes = alive(battle);
  if (!foes.length || battle.over || !list) return;
  const sure = ctx.focus?.hp > 0 ? ctx.focus : endAim(battle);
  if (!sure && foes.length > 1) battle.random = true;
  events.push({ type: 'summon_act', who: ally.uid, id: ally.id });
  const target = sure || pickOne(run, foes);
  const mine = { ...ctx, src: ally, target, by: ally.uid, act: 'attack', key: ally.key, power: ally.power, up: false, card: null };
  runEffects(mine, list);
  fire(mine, 'summonAct');
}

/** 回合结束时，会自己行动的都行动一次。 */
export function alliesAct(ctx) {
  for (const ally of [...ctx.battle.allies]) {
    if (SUMMONS.get(ally.id).auto && ally.hp > 0) allyAct(ctx, ally);
  }
}

export const SUMMON_OPS = {
  summon(ctx, fx) {
    for (let i = 0; i < (val(fx.n, ctx.up) ?? 1); i += 1) summon(ctx, fx.unit);
  },
  empower(ctx, fx) {
    const n = val(fx.n, ctx.up) + perBonus(ctx, fx.per);
    for (const ally of ctx.battle.allies) empower(ctx, ally, n);
  },
  /** 指令：全部随从马上行动 n 次。带目标的牌指挥它们打同一个。 */
  command(ctx, fx) {
    for (let i = 0; i < val(fx.n, ctx.up) + perBonus(ctx, fx.per); i += 1) {
      for (const ally of [...ctx.battle.allies]) allyAct({ ...ctx, focus: ctx.target }, ally);
    }
  },
};
