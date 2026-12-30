// 作战舞台的站位：四位干员在左、召唤物在他们前面、敌人在右，中间留出打击的空间。只做计算，画和摆在 cast.js。
// width、height 是场地里去掉留边以后的大小，rem 是设计稿 100 像素现在有多大，返回的都是像素。

/** 手牌露出来的高度；再加上脚下那排血条是 DESK。 */
const HAND = 1.13;
const DESK = HAND + 0.38;
const HUD = 0.46;
/** 大屏上血条下面多一行名字。 */
const NAME = 0.24;
/** 头顶意图占的高度。 */
const INTENT = 0.36;
/** 小人接口里 scale 为 1 时普通干员的高度。 */
export const UNIT = 170;

/** 谁站前面：离敌人近的先挨打，看着也合理。 */
const FRONT = ['tank', 'warrior', 'pioneer', 'special', 'support', 'medic', 'caster', 'sniper'];
export const byFront = (squad) => [...squad].sort((a, b) => FRONT.indexOf(a.profession) - FRONT.indexOf(b.profession));

const line = (count, middle, gap) => Array.from({ length: count }, (_, index) => middle + (index - (count - 1) / 2) * gap);

/**
 * 返回 { floor 脚底的高度, hand 手牌露出多高, roomy 够不够地方写名字, scale 普通小人的缩放, tall 一个小人最高能画多高, ops, summons, foes, tag 敌人血条的宽度, mine 我方血条的位置 }。
 * ops 从最前面那位排起，每个位置是 { x, y }。
 */
export function planStage({ width, height, rem, ops = 4, summons = 0, foes = 1 }) {
  const spare = Math.max(0, height / rem - 3.9);
  const roomy = spare > 0.8;
  const floor = Math.round(height - (DESK + spare * 0.3 + (roomy ? NAME : 0)) * rem);
  // 手机上能多高就多高；大屏要给左右留位置，不跟着场地一直长。
  const tall = Math.min(floor - (HUD + INTENT) * rem, (1.66 + spare * 0.22) * rem);
  const scale = (tall * 0.94) / UNIT;

  const front = width * (ops > 1 ? 0.43 : 0.34);
  const back = (ops > 3 ? 0.75 : 0.95) * rem;
  const gap = ops > 1 ? Math.min((front - back) / (ops - 1), tall * 0.72) : 0;
  const stagger = 0.07 * rem;
  const opSpots = Array.from({ length: ops }, (_, index) => ({ x: Math.round(front - index * gap), y: floor + (index % 2 ? -stagger : stagger) }));
  const summonSpots = Array.from({ length: summons }, (_, index) => ({
    x: Math.round(front + (0.62 - index * 0.5) * rem), y: floor + (index % 2 ? -2.6 : 2.2) * stagger,
  }));

  const right = width - 0.9 * rem;
  const left = width * 0.55;
  const step = foes > 1 ? Math.min((right - left) / (foes - 1), 1.9 * rem) : 0;
  const middle = Math.min(width * 0.755, right - (step * (foes - 1)) / 2);
  const foeSpots = line(foes, middle, step).map((x, index) => ({ x: Math.round(x), y: floor + (foes > 2 && index % 2 ? -stagger : stagger) }));

  const span = opSpots[0].x - opSpots.at(-1).x;
  const mineWidth = Math.min(Math.max(span + 0.5 * rem, 1.9 * rem), 2.9 * rem);
  return {
    floor, scale, tall, hand: Math.round((HAND + spare * 0.2) * rem), roomy, ops: opSpots, summons: summonSpots, foes: foeSpots,
    tag: Math.round(foes > 1 ? Math.min(step - 0.1 * rem, 1.5 * rem) : 1.9 * rem),
    mine: { x: Math.round((opSpots[0].x + opSpots.at(-1).x) / 2), y: floor + 0.14 * rem, width: Math.round(mineWidth) },
  };
}
