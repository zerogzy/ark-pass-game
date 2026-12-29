/** 数值：精修、干员强度、常驻修正和条件判断，结算、预计数值和说明文字共用这一份。 */
import { RELICS } from '../content/relics.js';

/** 内容里的数写成 [原版, 精修后]，只写一个数表示精修不变。 */
export const val = (value, up) => (Array.isArray(value) ? value[up ? 1 : 0] : value);

/** 牌面上的伤害、护盾和回复随干员强度浮动；层数、张数、费用不变。 */
export const scaled = (value, { up = false, power = 1 }) => Math.max(1, Math.round(val(value, up) * power));

/** 收藏品的某一项常驻修正，全部加起来。 */
export function modOf(run, key) {
  let total = 0;
  for (const relic of run.relics) total += RELICS.get(relic.id).mods?.[key] || 0;
  return total;
}

export const stacks = (unit, id) => (id === 'block' ? unit.block : unit.status[id] || 0);
export const alive = (battle) => battle.enemies.filter((enemy) => enemy.hp > 0);

/** 敌人行动时护盾已经清空，看的是轮到它之前还剩没剩。 */
const hasBlock = (battle, unit) => (battle.acting && unit !== battle.me ? unit.held : unit.block > 0);

/** 条件：text 用在说明里，test 决定生不生效。 */
export const CONDITIONS = {
  firstCard: { text: '若是本回合第一张牌', test: ({ battle }) => battle.played === 0 },
  foeVulnerable: { text: '若目标有易伤', test: ({ target }) => Boolean(target) && stacks(target, 'vulnerable') > 0 },
  foeHalf: { text: '若目标生命不足一半', test: ({ target }) => Boolean(target) && target.hp > 0 && target.hp * 2 < target.maxHp },
  lowHp: { text: '若自己生命不足一半', test: ({ src }) => src.hp * 2 < src.maxHp },
  hasBlock: { text: '若自己还有护盾', test: ({ battle, src }) => hasBlock(battle, src) },
  noBlock: { text: '若自己没有护盾', test: ({ battle, src }) => !hasBlock(battle, src) },
  strongFight: { text: '若对手是强敌或首领', test: ({ battle }) => battle.kind !== 'battle' },
};

/** 随局面增加的数值：count 是数量，text 用在说明里。block 按百分比算。 */
export const COUNTS = {
  attacks: { text: '本回合每打出过一张攻击牌', count: ({ battle }) => battle.attacks },
  foes: { text: '每有一名敌人', count: ({ battle }) => alive(battle).length },
  thorns: { text: '每有一层反击', count: ({ src }) => stacks(src, 'thorns') },
  turn: { text: '每经过一回合', count: ({ battle }) => battle.turn - 1 },
  block: { text: '护盾', percent: true, count: ({ src }) => src.block },
};

export function perBonus(ctx, per) {
  if (!per) return 0;
  const rule = COUNTS[per.what];
  const total = rule.count(ctx) * val(per.n, ctx.up);
  return rule.percent ? Math.floor(total / 100) : total;
}

/** 一段攻击在算攻势、虚弱、易伤之前的数。敌人的攻击乘这一层和深度的倍率。 */
export function baseHit(ctx, fx) {
  const base = ctx.src.attack ? Math.max(1, Math.round(val(fx.n, ctx.up) * ctx.src.attack)) : scaled(fx.n, ctx);
  return base + perBonus(ctx, fx.per);
}

/** 一段攻击最后打出多少：先加攻势，再算虚弱，再算目标的易伤，最后去掉小数。target 不给就不算易伤。 */
export function finalHit(run, src, target, base) {
  let amount = base + stacks(src, 'strength');
  if (stacks(src, 'weak') > 0) amount *= 0.75;
  if (target && stacks(target, 'vulnerable') > 0) amount *= 1.5 + (src.uid === 'me' ? modOf(run, 'vulnerable') : 0);
  return Math.max(0, Math.floor(amount));
}
