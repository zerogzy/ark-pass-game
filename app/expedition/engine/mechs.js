/**
 * 干员机制的登记处。每位干员的机制写在 engine/ops/<代号>.js，在这里合成引擎用的表；加一位干员不用改引擎别的地方。
 *
 * 一份机制可以有：
 * 时机名：start 开战抽牌前，wake 回合开始抽牌前，begin(ctx, def) 牌的每一遍执行前（返回要并进 ctx 的字段），drawn(ctx, card) 抽到一张牌，
 * resolved(ctx, card, def) 一张牌结算完、放进牌堆前（返回 true 表示已经安置好了），lateEnd 随从行动后、弃手牌前，
 * foeActed(ctx, enemy) 敌人行动后；其余和 triggers.js 的时机同名。
 * - gauges 计数 { 代号: { name, max, text } }，值存在 battle.gauge；statuses 状态 { 代号: { name, text, debuff } }。
 * - ops 新的效果 { 代号(ctx, fx) }；says 效果怎么写成说明 { 代号(env, fx) }；briefs 小牌面要点；aimed 需要指定目标的效果代号。
 * - counts、conditions：写法和 values.js 里的一样。
 * - hooks 挂在时机上的函数。名字和触发时机相同的，在收藏品和持续牌之前执行，参数只有 ctx；另外几个会用到返回值：
 *   damage(ctx, src, target) 返回 { add, mul } 改攻击伤害，结算、预计和牌面数字都走它；repeat(ctx, def) 这张牌多打几次；absorb(ctx, unit, n) 替玩家挡下多少未被护盾挡住的伤害；plus(ctx, fx) 每段攻击加几点；
 *   fatal(ctx) 返回 true 表示没倒下；skipAct(ctx, enemy) 返回名字表示敌人这次不行动；mutes(ctx, enemy) 敌人的机制失效；
 *   cost(ctx, card, def) 费用增减；summonFull(ctx, def) 召唤满了怎么办。
 * - picks 选牌之后做什么 { 代号(ctx, 选中的, ask) }，配合 ask.js 的 askChoice。
 * 钩子的 ctx 里 key 是机制的主人，actor 是这次出手的干员，card 是打出的牌。
 * - view(run) 额外给前端的计数；rate(run) 给电脑玩家的局面估分；answer(run, ask) 电脑玩家怎么选。
 * 本场的机制数据放 battle.ops[代号]，跟着副本深拷贝；整局的放 run.ops[代号]。
 */
import { STATUSES } from './statuses.js';

export const MECH_OPS = {};
export const MECH_SAYS = {};
export const MECH_BRIEFS = {};
export const MECH_PICKS = {};
export const MECH_COUNTS = {};
export const MECH_CONDITIONS = {};
export const MECH_AIMED = new Set();
export const GAUGES = {};

const TABLES = {
  ops: MECH_OPS, says: MECH_SAYS, briefs: MECH_BRIEFS, picks: MECH_PICKS, counts: MECH_COUNTS, conditions: MECH_CONDITIONS, gauges: GAUGES, statuses: STATUSES,
};
const BY_CODE = new Map();
const common = [];

/** 由 ops/load.js 在全部模块就绪后调用。这些表先空着再填，免得引擎和机制互相引用时读到还没建好的表。 */
export function register(mech) {
  for (const [field, table] of Object.entries(TABLES)) Object.assign(table, mech[field]);
  for (const op of mech.aimed || []) MECH_AIMED.add(op);
  if (mech.code) BY_CODE.set(mech.code, mech);
  else common.push(mech);
}

/** 上场几位的机制，按队伍顺序。 */
export const mechsOf = (run) => run.squad.map((member) => BY_CODE.get(member.code)).filter(Boolean);

/** 先问公共机制，再依次问上场几位的机制，返回有结果的那些。 */
export function hook(ctx, name, ...args) {
  const out = [];
  const ask = (mech, who) => {
    const run = mech?.hooks?.[name];
    const result = run ? run({ ...ctx, actor: ctx.key || '', ...who }, ...args) : undefined;
    if (result !== undefined && result !== null) out.push(result);
  };
  for (const mech of common) ask(mech, { key: '', by: null, act: 'skill' });
  for (const member of ctx.run.squad) {
    ask(BY_CODE.get(member.code), { key: member.key, by: member.key, power: member.power, act: 'skill' });
  }
  return out;
}
