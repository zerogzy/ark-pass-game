/** 数值：精修、干员强度、常驻修正、条件和计数，结算、预计数值和说明文字共用这一份。 */
import { BANDS } from '../content/bands.js';
import { STATUSES } from './statuses.js';
import { face } from './traits.js';
import { RELICS } from '../content/relics.js';
import { hook, MECH_CONDITIONS, MECH_COUNTS } from './mechs.js';

/** 内容里的数写成 [原版, 精修后]，只写一个数表示精修不变。 */
export const val = (value, up) => (Array.isArray(value) ? value[up ? 1 : 0] : value);

/** 牌面上的伤害、护盾和回复随干员强度浮动；层数、张数、费用不变。 */
export const scaled = (value, { up = false, power = 1 }) => {
  const n = val(value, up);
  return n ? Math.max(1, Math.round(n * power)) : 0;
};

/** 收藏品和分队的某一项常驻修正，全部加起来。 */
export function modOf(run, key) {
  let total = BANDS.get(run.band)?.mods?.[key] || 0;
  for (const relic of run.relics) total += RELICS.get(relic.id).mods?.[key] || 0;
  return total;
}

export const stacks = (unit, id) => (id === 'block' ? unit.block : unit.status[id] || 0);
export const has = (battle, rule) => (battle.rules[rule] || 0) > 0;
export const alive = (battle) => battle.enemies.filter((enemy) => enemy.hp > 0);
/** 没人指定目标时打谁：回合结束时打生命最低的。那时意图已经给玩家看了，随机的话会从数字里提前看出结果。返回空表示随便挑。 */
export const endAim = (battle) => (battle.ending ? alive(battle).reduce((low, foe) => (foe.hp < low.hp ? foe : low)) : null);

/** 玩家自己和召唤物是一边的。 */
export const isOurs = (battle, unit) => unit === battle.me || Boolean(unit.ally);

/** 敌人行动时护盾已经清空，看的是轮到它之前还剩没剩。 */
const hasBlock = (battle, unit) => (battle.acting && unit !== battle.me ? unit.held : unit.block > 0);

const debuffKinds = (unit) => Object.keys(unit.status).filter((id) => STATUSES[id]?.debuff && unit.status[id] > 0).length;

const isLow = (unit) => unit.hp * 2 < unit.maxHp;

/** 条件：text 用在说明里，test 决定生不生效。 */
const BASE_CONDITIONS = {
  firstCard: { text: '若是本回合第一张牌', test: ({ battle }) => battle.played === 0 },
  thirdCard: { text: '若本回合已打出至少 3 张牌', test: ({ battle }) => battle.played >= 3 },
  foeVulnerable: { text: '若目标有易伤', test: ({ target }) => Boolean(target) && stacks(target, 'vulnerable') > 0 },
  foeWeak: { text: '若目标有虚弱', test: ({ target }) => Boolean(target) && stacks(target, 'weak') > 0 },
  foeBurning: { text: '若目标有灼燃', test: ({ target }) => Boolean(target) && stacks(target, 'burn') > 0 },
  foeBound: { text: '若目标有束缚', test: ({ target }) => Boolean(target) && stacks(target, 'bind') > 0 },
  foeHalf: { text: '若目标生命不足一半', test: ({ target }) => Boolean(target) && target.hp > 0 && target.hp * 2 < target.maxHp },
  foeDown: { text: '若击倒了目标', test: ({ target }) => Boolean(target) && target.hp <= 0 },
  lowHp: { text: '若自己生命不足一半', test: ({ battle, src }) => isLow(src.ally ? battle.me : src) },
  hasBlock: { text: '若自己还有护盾', test: ({ battle, src }) => hasBlock(battle, src) },
  noBlock: { text: '若自己没有护盾', test: ({ battle, src }) => !hasBlock(battle, src) },
  tossed: { text: '若本回合弃过牌', test: ({ battle }) => battle.discards > 0 },
  bled: { text: '若本回合失去过生命', test: ({ battle }) => battle.wounds > 0 },
  smallHand: { text: '若手牌不超过 3 张', test: ({ battle }) => battle.hand.length <= 3 },
  emptyHand: { text: '若手牌已空', test: ({ battle }) => battle.hand.length === 0 },
  hasSummon: { text: '若场上有召唤物', test: ({ battle }) => battle.allies.length > 0 },
  alone: { text: '若只剩一名敌人', test: ({ battle }) => alive(battle).length === 1 },
  lastSkill: { text: '若上一张打出的是技巧牌', test: ({ battle }) => battle.last === 'skill' },
  hasPlate: { text: '若还有装甲', test: ({ src }) => (src.status.plate || 0) > 0 },
  strongFight: { text: '若对手是强敌或首领', test: ({ battle }) => battle.kind !== 'battle' },
};

export const conditionOf = (id) => BASE_CONDITIONS[id] || MECH_CONDITIONS[id];

/** 随局面增加的数值：count 是数量，text 用在说明里。percent 的按百分比算。 */
const BASE_COUNTS = {
  attacks: { text: '本回合每打出过一张攻击牌', count: ({ battle }) => battle.attacks },
  played: { text: '本回合每打出过一张牌', count: ({ battle }) => battle.played },
  foes: { text: '每有一名敌人', count: ({ battle }) => alive(battle).length },
  thorns: { text: '每有一层反击', count: ({ battle }) => stacks(battle.me, 'thorns') },
  strength: { text: '每有一层攻势', count: ({ battle }) => stacks(battle.me, 'strength') },
  turn: { text: '每经过一回合', count: ({ battle }) => battle.turn - 1 },
  hand: { text: '手里每有一张牌', count: ({ battle }) => battle.hand.length },
  discards: { text: '本回合每弃过一张牌', count: ({ battle }) => battle.discards },
  tossed: { text: '每弃掉一张', count: (ctx) => ctx.tossed || 0 },
  exhausted: { text: '本场每消耗过一张牌', count: ({ battle }) => battle.exhaust.length },
  summons: { text: '场上每有一名召唤物', count: ({ battle }) => battle.allies.length },
  burn: { text: '目标每有一层灼燃', count: ({ target }) => (target ? stacks(target, 'burn') : 0) },
  debuffs: { text: '目标身上每有一种减益', count: ({ target }) => (target ? debuffKinds(target) : 0) },
  wounds: { text: '本回合每失去过一次生命', count: ({ battle }) => battle.wounds },
  spent: { text: '每花掉一点费用', count: (ctx) => ctx.spent || 0 },
  block: { text: '护盾', percent: true, count: ({ battle, src }) => (src.ally ? battle.me : src).block },
  missing: { text: '已失去生命', percent: true, count: ({ battle }) => battle.me.maxHp - battle.me.hp },
};

export const countOf = (id) => BASE_COUNTS[id] || MECH_COUNTS[id];

export function perBonus(ctx, per) {
  if (!per) return 0;
  const rule = countOf(per.what);
  const total = rule.count(ctx) * val(per.n, ctx.up);
  return rule.percent ? Math.floor(total / 100) : Math.floor(total);
}

/** 这张牌自己长了多少：grown 是整局保留的，waited 是留在手里的回合数。 */
export const growth = ({ card }) => (card ? (card.grown || 0) + (card.waited ? card.waited * (face(card).grow || 0) : 0) : 0);

/** 一段攻击在算攻势、虚弱、易伤之前的数。敌人的攻击乘这一层和深度的倍率。 */
export function baseHit(ctx, fx) {
  const base = ctx.src.attack ? Math.max(1, Math.round(val(fx.n, ctx.up) * ctx.src.attack)) : scaled(fx.n, ctx);
  const plus = hook(ctx, 'plus', fx).reduce((sum, n) => sum + n, 0);
  return base + perBonus(ctx, fx.per) + growth(ctx) + plus;
}

/**
 * 一段攻击最后打出多少：先加攻势和势头，再算虚弱、目标的易伤和隐匿、干员机制的倍率，去掉小数后减去目标的装甲。
 * target 不给就只算自己这边；最后一项是出手的干员和牌，给机制看。
 */
export function finalHit(run, src, target, base, { key = '', card = null } = {}) {
  let amount = base + stacks(src, 'strength') + stacks(src, 'surge');
  if (stacks(src, 'weak') > 0) amount *= 0.75;
  if (target && stacks(target, 'vulnerable') > 0) amount *= 1.5 + (src.uid === 'me' ? modOf(run, 'vulnerable') : 0);
  if (target && stacks(target, 'veil') > 0) amount *= 0.5;
  for (const more of hook({ run, battle: run.battle, key, card }, 'damage', src, target)) amount = (amount + (more.add || 0)) * (more.mul ?? 1);
  return Math.max(0, Math.floor(amount) - (target ? stacks(target, 'plate') : 0));
}
