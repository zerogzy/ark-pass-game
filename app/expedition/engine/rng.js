/** 随机数：种子存在这一局里，每取一次就往前走一步，所以同样的局面加同样的动作结果一定相同。 */

/** 0 到 1 之间的数，直接推进 run.rng。 */
export function random(run) {
  run.rng = (run.rng + 0x6D2B79F5) | 0;
  let t = Math.imul(run.rng ^ (run.rng >>> 15), 1 | run.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const randomInt = (run, min, max) => min + Math.floor(random(run) * (max - min + 1));
export const pickOne = (run, list) => list[Math.floor(random(run) * list.length)];

export function shuffle(run, list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random(run) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const pickSome = (run, list, count) => shuffle(run, list).slice(0, count);

/** 按权重挑一个：entries 是 [值, 权重]。 */
export function pickWeighted(run, entries) {
  let left = random(run) * entries.reduce((sum, [, weight]) => sum + weight, 0);
  for (const [value, weight] of entries) {
    left -= weight;
    if (left < 0) return value;
  }
  return entries.at(-1)[0];
}
