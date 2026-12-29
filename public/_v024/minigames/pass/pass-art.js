// 备好一张通行证两面的贴图，立体的（pass-model.js）和平面的画面都用它。不依赖 three.js。
import { badgeArt } from './card-badge.js?v=20261229-83';
import { passFront } from './card-face.js?v=20261229-83';
import { passLayers, passPair, wholeFace } from './card-layers.js?v=20261229-83';
import { stampBadge, stampWords } from './card-words.js?v=20261229-83';
import { surface } from './box-art.js?v=20261229-83';
import { rearFlat, rearGround, rearInk } from './pass-back.js?v=20261229-83';
import { colorOf, rankOf, starCount } from './pass-traits.js?v=20261229-83';

/** 稀有的光栅卡是两张图叠印在一起，不再分前后层。 */
export const isLens = (tier, finish) => tier === 1 && finish === 3;

/** 同一位干员另一阶段的立绘，和 card.pair 那张卡面配对。 */
const otherArt = (url) => url?.replace(/_([12])\.webp/, (_, stage) => `_${3 - stage}.webp`);

/**
 * card: { rarity, stars, prism, finish, name, title, sub, image, fallback, cutout, pair, serial, wear, seed }，
 * title 是印在卡背上的英文名，finish 不给就是素面，wear 不给就是全新的。
 */
export async function passArt(card) {
  const color = colorOf(card);
  const { face, printed } = await passFront(card);
  const rear = rearGround(color);
  const ink = rearInk(card);
  const tier = rankOf(card.rarity);
  const finish = card.finish || 0;
  const lens = isLens(tier, finish);
  const open = Boolean(card.prism);
  // 所有的卡都不切画面：画面铺到卡底，字和星星是最上面的一层，做成立体的。
  // 画面本身前后错开的只有特殊款式和大隐藏（大隐藏的默认款式也有立体感），光栅卡要和另一张对得上，不错开。
  const deep = Boolean(finish || tier > 3) && !lens;
  // 字重新排：英文名、精英几阶段、第几期、钢印号。期数在卡面图的文件名里。没给钢印号（没抽到的卡）就用卡面图文件名开头的样卡编号，给 false 就不印号。
  const text = {
    title: card.title || card.name,
    elite: /_e1\.|_1\.webp/.test(`${card.image} ${card.cutout}`) ? 1 : 2,
    issue: /_issue-(\d+)/.exec(card.image || '')?.[1],
    accent: tier > 3 && !open ? '#ffd596' : null,
    serial: card.serial === false ? null : card.serial ?? /(?:^|\/)(\d{4})_issue/.exec(card.image || '')?.[1],
  };
  const [parts, pair] = await Promise.all([
    printed ? passLayers(face, card.cutout, { deep, raised: tier > 0, open, text }) : null,
    lens && card.pair ? passPair(card.pair, otherArt(card.cutout)) : null,
  ]);
  const words = parts?.words || null;
  const badge = printed ? badgeArt(starCount(card), tier > 3, open) : null;
  const plain = parts?.front || face;
  let flat = null;
  let flatRear = null;
  return {
    front: plain || rearFlat(rear, ink),
    /** 卡背的底和印在上面的字。 */
    rear,
    ink,
    layers: parts?.layers || null,
    pair,
    words,
    badge,
    tier,
    color,
    prism: open,
    finish,
    wear: Math.min(1, Math.max(0, Number(card.wear) || 0)),
    seed: card.seed || 0,
    /** 没有 3D 时用的平面正面：分了层的先合成一张，再把字和星星直接印上去。 */
    flat() {
      if (flat || !parts) return flat || this.front;
      const page = surface(1400, 2800);
      page.scale(2, 2);
      page.drawImage(this.layers && plain === face ? wholeFace(face, this.layers.figure, open) : plain, 0, 0);
      flat = page.canvas;
      stampWords(flat, words);
      stampBadge(flat, badge);
      return flat;
    },
    /** 没有 3D 时用的平面卡背。 */
    flatRear() {
      flatRear ||= rearFlat(rear, ink);
      return flatRear;
    },
  };
}
