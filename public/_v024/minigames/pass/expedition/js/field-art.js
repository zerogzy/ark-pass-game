/**
 * 作战背景：每层两张轮着用，首领各有一张。图在 media/expedition/fields/，进到这场作战才下载。
 * 图已经压暗、降过对比，地平线在 55% 高处，深色浅色主题共用。原表在 design/scenes/fields.json。
 */
const FIELDS = '/_v024/minigames/pass/media/expedition/fields/';

/** 有自己战场的首领。 */
const BOSSES = ['skullshatterer', 'crownslayer', 'frostnova', 'patriot', 'talulah', 'blacksnake'];

/** 这一场用哪张：act 第几层，floor 走到第几步（单双数轮换），foes 场上敌人的代号，里面有首领就用首领的。 */
export function fieldOf({ act, floor = 0, foes = [] }) {
  const boss = foes.find((id) => BOSSES.includes(id));
  return boss ? `boss-${boss}` : `${act}-${1 + (floor % 2)}`;
}

export const fieldUrl = (name) => `${FIELDS}${name}.webp`;
