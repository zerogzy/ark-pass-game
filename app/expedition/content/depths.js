/** 深度 1–8，每级多一条限制，逐级叠加。mods 是比例或层数，加总后由各处取用。 */
export const DEPTHS = [
  { text: '残响平缓，适合探路。', mods: {} },
  { text: '敌人生命增加 10%。', mods: { hp: 0.1 } },
  { text: '出发时只有八成五的生命。', mods: { startHp: -0.15 } },
  { text: '敌人攻击增加 8%。', mods: { attack: 0.08 } },
  { text: '强敌更早出现，生命再增加 30%。', mods: { eliteEarly: 1, eliteHp: 0.3 } },
  { text: '休整只能回复 15% 生命。', mods: { restHeal: -0.15 } },
  { text: '敌人攻击再增加 7%。', mods: { attack: 0.07 } },
  { text: '强敌和首领开场就有 1 层攻势。', mods: { strongStrength: 1 } },
];

export const MAX_DEPTH = DEPTHS.length;

/** 这一级深度生效的全部限制，加在一起。 */
export function depthMods(depth) {
  const total = { hp: 0, startHp: 0, attack: 0, eliteEarly: 0, eliteHp: 0, restHeal: 0, strongStrength: 0 };
  for (const { mods } of DEPTHS.slice(0, depth)) {
    for (const [key, value] of Object.entries(mods)) total[key] += value;
  }
  return total;
}
