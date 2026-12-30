// 作战舞台的站位：一到三位干员在左、召唤物在他们前面、敌人在右，中间留出打击的空间。只做计算，画和摆在 cast.js。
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

/** 一到五名敌人各缩到多大。 */
const CROWD = [1, 1, 0.92, 0.82, 0.7];

/**
 * 返回 { floor 脚底的高度, hand 手牌露出多高, roomy 够不够地方写名字, scale 普通小人的缩放, tall 一个小人最高能画多高, ops, summons, foes, middle 两边的分界, grand 首领最高能画多高, mine 我方血条的位置 }。
 * summons 传每个召唤物是不是小跟班；ops 从最前面那位排起，每个位置是 { x, y }，召唤物多一个 size，敌人还有占多宽 wide、血条多宽 tag。
 * boss 是首领在 foes 里排第几，没有就是 -1。
 */
export function planStage({ width, height, rem, ops = 3, summons = [], foes = 1, boss = -1 }) {
  const spare = Math.max(0, height / rem - 3.9);
  const roomy = spare > 0.8;
  const floor = Math.round(height - (DESK + spare * 0.3 + (roomy ? NAME : 0)) * rem);
  // 手机上能多高就多高；大屏要给左右留位置，不跟着场地一直长。
  const tall = Math.min(floor - (HUD + INTENT) * rem, (1.66 + spare * 0.22) * rem);
  // 首领要比干员高出三成，头上没地方了，就让干员让一点。
  const scale = (tall * (boss < 0 ? 0.94 : 0.86)) / UNIT;

  const crowded = summons.some((small) => !small);
  const front = width * (ops > 1 ? 0.43 : 0.34) - (crowded ? 0.42 * rem : 0);
  const back = (ops > 3 ? 0.75 : 0.95) * rem;
  const gap = ops > 1 ? Math.min((front - back) / (ops - 1), tall * 0.72) : 0;
  const stagger = 0.07 * rem;
  const opSpots = Array.from({ length: ops }, (_, index) => ({ x: Math.round(front - index * gap), y: floor + (index % 2 ? -stagger : stagger) }));
  // 替人挡伤害的站到最前面；跟班个头小，站在主人们脚边的空当里。
  let before = 0;
  let beside = 0;
  const summonSpots = summons.map((small) => {
    if (small) {
      beside += 1;
      return { x: Math.round(front - (beside - 0.5) * (gap || 0.62 * rem)), y: Math.round(floor + 0.17 * rem), size: 0.52 };
    }
    before += 1;
    return { x: Math.round(front + (0.2 + before * 0.5) * rem), y: Math.round(floor + (before % 2 ? -stagger : stagger)), size: 0.76 };
  });

  // 敌人从中线右边排到屏幕边，人一多就一起缩小；首领占的地方大，站在最里面。
  const middle = width * 0.5;
  const size = CROWD[Math.min(foes, CROWD.length) - 1];
  const from = middle + 0.12 * rem;
  const room = width - 0.12 * rem - from;
  const shares = Array.from({ length: foes }, (_, index) => (index === boss ? 1.9 : 1));
  const total = shares.reduce((sum, share) => sum + share, 0);
  const slot = Math.min(room / total, 1.95 * rem);
  const order = shares.map((_, index) => index).sort((a, b) => (a === boss) - (b === boss) || a - b);
  const foeSpots = [];
  let edge = from + (room - slot * total) * 0.55;
  order.forEach((index, seat) => {
    const wide = slot * shares[index];
    foeSpots[index] = {
      x: Math.round(edge + wide / 2), y: Math.round(floor + (foes > 2 && seat % 2 ? -stagger : stagger)),
      size, wide: Math.round(wide), tag: Math.round(Math.min(wide - 0.12 * rem, (index === boss ? 2.2 : 1.6) * rem)), boss: index === boss,
    };
    edge += wide;
  });

  const span = opSpots[0].x - opSpots.at(-1).x;
  const mineWidth = Math.min(Math.max(span + 0.5 * rem, 1.9 * rem), 2.9 * rem);
  return {
    floor, scale, tall, hand: Math.round((HAND + spare * 0.2) * rem), roomy, ops: opSpots, summons: summonSpots, foes: foeSpots,
    middle, grand: Math.round(Math.min(floor - (HUD + 0.08) * rem, scale * UNIT * 1.42)),
    mine: { x: Math.round((opSpots[0].x + opSpots.at(-1).x) / 2), y: floor + 0.14 * rem, width: Math.round(mineWidth) },
  };
}
