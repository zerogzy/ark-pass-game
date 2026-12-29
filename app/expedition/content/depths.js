/** 深度 1–8，每级多一条限制，逐级叠加。mods 的含义见 depthMods 的用处。 */
export const DEPTHS = [
  { text: '残响平缓，适合探路。', mods: {} },
  { text: '敌人生命增加 10%。', mods: { hp: 0.1 } },
  { text: '出发时只有八成五的生命。', mods: { startHp: -0.15 } },
  { text: '敌人攻击增加 10%。', mods: { attack: 0.1 } },
  { text: '强敌更早出现，也更多。', mods: { eliteEarly: 1 } },
  { text: '休整只能回复两成生命。', mods: { restHeal: -0.1 } },
  { text: '行商的价格上涨 25%。', mods: { price: 0.25 } },
  { text: '强敌和首领开场就有 2 层攻势。', mods: { strongStrength: 2 } },
];

export const MAX_DEPTH = DEPTHS.length;

/** 这一级深度生效的全部限制，加在一起。 */
export function depthMods(depth) {
  const total = { hp: 0, startHp: 0, attack: 0, eliteEarly: 0, restHeal: 0, price: 0, strongStrength: 0 };
  for (const { mods } of DEPTHS.slice(0, depth)) {
    for (const [key, value] of Object.entries(mods)) total[key] += value;
  }
  return total;
}
