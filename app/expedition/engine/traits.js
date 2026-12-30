/** 一张牌现在是什么样：牌面、费用、灵动、保留、消耗、能不能打。凡是会被芯片、规则改变的判断都集中在这里。 */
import { CARDS } from '../content/cards.js';
import { chipRate, hasChip } from './chips.js';
import { hook } from './mechs.js';
import { nextMove } from './intent.js';
import { ruleBlocked } from './rules.js';
import { perBonus, val } from './values.js';

const refinedFaces = new WeakMap();

/** 牌面。精修可以整项换掉（费用、灵动、消耗、效果），写在 up 里。 */
export function face(card) {
  const def = CARDS.get(card.id);
  if (!card.up || !def.up) return def;
  if (!refinedFaces.has(def)) refinedFaces.set(def, { ...def, ...def.up });
  return refinedFaces.get(def);
}

/** 这张牌的数值倍率，伤害、护盾、回复都乘它。 */
export const powerOf = (run, card) => card.power * chipRate(card, run?.battle);

export const isNimble = (card) => hasChip(card, 'nimble') || Boolean(face(card).nimble);
export const isKept = (card) => hasChip(card, 'hold') || Boolean(card.kept || face(card).keep);
export const isExhausted = (card) => Boolean(face(card).exhaust);
export const refinable = (card) => !card.up && !CARDS.get(card.id).unplayable;

export const discountFor = (battle, def) => battle.discounts.find((item) => item.kind === 'any' || item.kind === def.kind);

/** 这张牌现在要几点费用；费用写 x 的花光手里全部。 */
export function costOf(run, card) {
  const { battle } = run;
  const def = face(card);
  if (def.cost === 'x') return battle.energy;
  const ctx = { run, battle, src: battle.me, target: null, up: card.up };
  const less = (discountFor(battle, def)?.n || 0) + (card.cut || 0) + perBonus(ctx, def.cheaper);
  const extra = hook(ctx, 'cost', card, def).reduce((sum, n) => sum + n, 0);
  return Math.max(0, val(def.cost, card.up) - less + extra);
}

/** 这张牌现在能不能打，不能就返回原因。 */
export function blockedReason(run, card) {
  if (face(card).unplayable) return '这张牌打不出去。';
  const barred = ruleBlocked(run.battle, face(card));
  if (barred) return barred;
  return costOf(run, card) > run.battle.energy ? '费用不够。' : '';
}

/** 敌人下一步会不会攻击。 */
export const willAttack = (enemy) => nextMove(enemy).fx.some((fx) => fx.op === 'hit');
