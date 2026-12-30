/** 干员的计数（剑势、弹药这类）：增减、封顶、记事件，然后触发和代号同名的时机。 */
import { GAUGES } from './mechs.js';
import { fire } from './triggers.js';

export const gaugeOf = (battle, id) => battle.gauge[id] || 0;

/** 增减 n 点，返回实际变了多少。 */
export function addGauge(ctx, id, n) {
  const { battle, events } = ctx;
  const { max = Infinity } = GAUGES[id];
  const before = gaugeOf(battle, id);
  const value = Math.max(0, Math.min(max, before + n));
  if (value === before) return 0;
  battle.gauge = { ...battle.gauge, [id]: value };
  events.push({ type: 'gauge', id, n: value - before, value, max: Number.isFinite(max) ? max : null });
  if (value > before) fire({ ...ctx, amount: value - before }, id);
  return value - before;
}

/** 花光，返回花了多少。 */
export const drainGauge = (ctx, id) => -addGauge(ctx, id, -gaugeOf(ctx.battle, id));
