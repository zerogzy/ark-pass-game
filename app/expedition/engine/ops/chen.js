/** 陈：剑势。我方每打中一段攒 1 点；拔刀牌花光剑势，按点数爆发。 */
import { addGauge, drainGauge, gaugeOf } from '../gauges.js';
import { face } from '../traits.js';
import { countOf, has, perBonus, val } from '../values.js';

const MAX = 12;

/** 花剑势。剑心期间不花，转腕只花一半，无鞘会留下几点。返回算数的点数。 */
function draw(ctx) {
  const { battle } = ctx;
  const now = gaugeOf(battle, 'sword');
  if (!now || has(battle, 'calm')) return now;
  if (has(battle, 'halfDraw')) {
    battle.rules = { ...battle.rules, halfDraw: 0 };
    battle.brief = { ...battle.brief, halfDraw: 0 };
    addGauge(ctx, 'sword', -Math.ceil(now / 2));
    return now;
  }
  const spent = drainGauge(ctx, 'sword');
  addGauge(ctx, 'sword', Math.min(spent, battle.rules.sheath || 0));
  return spent;
}

export const CHEN_MECH = {
  code: 'chen',
  gauges: { sword: { name: '剑势', max: MAX, text: `我方每打中一段攻击攒 1 点，最多 ${MAX} 点。拔刀牌会花光它。` } },

  ops: {
    unsheathe(ctx) {
      ctx.drawn = draw(ctx);
      ctx.sweep = has(ctx.battle, 'cloud');
    },
    sword(ctx, fx) {
      const n = val(fx.n, ctx.up);
      addGauge(ctx, 'sword', (fx.each ? n * ctx.battle.hand.filter(isAttack).length : n) + perBonus(ctx, fx.per));
    },
    /** 拔刀花掉的剑势全部还回来。 */
    resheathe: (ctx) => addGauge(ctx, 'sword', ctx.drawn || 0),
  },

  says: {
    unsheathe: () => ['拔刀'],
    sword: (env, fx) => [fx.each ? '手里每有一张攻击牌，剑势 +' : '剑势 +', env.number(val(fx.n, env.up)), ...(fx.per ? [`，再加上${countOf(fx.per.what).text}的 `, env.number(val(fx.per.n, env.up)), '%'] : [])],
    resheathe: () => ['花掉的剑势全部返还'],
  },
  briefs: {
    unsheathe: () => ({ id: 'sword', label: '花光剑势', n: null, cost: true }),
    sword: (env, fx) => ({ id: 'sword', label: '剑势', n: val(fx.n, env.up), plus: Boolean(fx.each) }),
    resheathe: () => ({ id: 'sword', label: '返还', n: null }),
  },

  counts: {
    drawn: { text: '每点剑势', count: (ctx) => ctx.drawn || 0 },
    drawn3: { text: '每 3 点剑势', count: (ctx) => Math.floor((ctx.drawn || 0) / 3) },
    drawn2: { text: '每 2 点剑势', count: (ctx) => Math.floor((ctx.drawn || 0) / 2) },
  },
  conditions: {
    sword5: { text: '若剑势不低于 5', test: ({ battle }) => gaugeOf(battle, 'sword') >= 5 },
  },

  hooks: {
    struck: (ctx) => { addGauge(ctx, 'sword', 1); },
    /** 龙门剑法：技巧牌之后的第一张攻击牌多打一段。 */
    begin(ctx, def) {
      const { battle } = ctx;
      if (def.kind !== 'attack' || !has(battle, 'longmen') || battle.last !== 'skill' || ctx.again) return null;
      return { moreTimes: battle.rules.longmen };
    },
  },

  rate: ({ battle }) => gaugeOf(battle, 'sword') * 1.6,
};

const isAttack = (card) => face(card).kind === 'attack';
