// 做一张通行证两面的贴图，立体的（pass-model.js）和平面的画面都用它。不依赖 three.js，也不碰页面，平时在后台线程里跑（pass-press.js）。
import { badgeArt } from './card-badge.js?v=20261229-85';
import { fetchEarly, passFront } from './card-face.js?v=20261229-85';
import { depthUrl, passLayers, passPair, readFine, wholeFace } from './card-layers.js?v=20261229-85';
import { stampBadge, stampWords } from './card-words.js?v=20261229-85';
import { surface } from './box-art.js?v=20261229-85';
import { rearFlat, rearGround, rearInk } from './pass-back.js?v=20261229-85';
import { colorOf, marksOf, rankOf, starCount } from './pass-traits.js?v=20261229-85';

/** 稀有的光栅卡是两张图叠印在一起，不再分前后层。 */
export const isLens = (tier, finish) => tier === 1 && finish === 3;

/** 同一位干员另一阶段的立绘，和 card.pair 那张卡面配对。 */
const otherArt = (url) => url?.replace(/_([12])\.webp/, (_, stage) => `_${3 - stage}.webp`);

/**
 * card: { rarity, stars, prism, finish, name, title, sub, image, fallback, cutout, pair, serial, wear, seed }，
 * title 是印在卡背上的英文名，finish 不给就是素面，wear 不给就是全新的。
 * 返回的图都是画布：layers（分层，见 passLayers）、front（不分层时的整张正面）、rear 和 ink（卡背的底和字）、words、badge、pair、marks（正反面的划痕）。
 */
export async function composeArt(card) {
  const color = colorOf(card);
  const tier = rankOf(card.rarity);
  const finish = card.finish || 0;
  const lens = isLens(tier, finish);
  const open = Boolean(card.prism);
  // 所有的卡都不切画面：画面铺到卡底，字和星星是最上面的一层，做成立体的。
  // 画面本身前后错开的只有特殊款式和大隐藏（大隐藏的默认款式也有立体感），光栅卡要和另一张对得上，不错开。
  const deep = Boolean(finish || tier > 3) && !lens;
  const raised = tier > 0;
  if (card.cutout) for (const url of [card.cutout, deep && raised && depthUrl(card.cutout)]) fetchEarly(url);
  const { face, printed } = await passFront(card);
  const rear = rearGround(color);
  const ink = rearInk(card);
  // 字重新排：英文名、精英几阶段、第几期、钢印号。期数在卡面图的文件名里。没给钢印号（没抽到的卡）就用卡面图文件名开头的样卡编号，给 false 就不印号。
  const text = {
    title: card.title || card.name,
    elite: /_e1\.|_1\.webp/.test(`${card.image} ${card.cutout}`) ? 1 : 2,
    issue: /_issue-(\d+)/.exec(card.image || '')?.[1],
    accent: tier > 3 && !open ? '#ffd596' : null,
    serial: card.serial === false ? null : card.serial ?? /(?:^|\/)(\d{4})_issue/.exec(card.image || '')?.[1],
  };
  const [parts, pair] = await Promise.all([
    printed ? passLayers(face, card.cutout, { deep, raised, open, text }) : null,
    lens && card.pair ? passPair(card.pair, otherArt(card.cutout)) : null,
  ]);
  const words = parts?.words || null;
  const badge = printed ? badgeArt(starCount(card), tier > 3, open) : null;
  const wear = Math.min(1, Math.max(0, Number(card.wear) || 0));
  const seed = card.seed || 0;
  return {
    front: parts?.front || face || rearFlat(rear, ink),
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
    wear,
    seed,
    marks: [marksOf(seed, wear), marksOf(seed + 977, wear)],
  };
}

/** 同一张卡 AI 放大过的立绘 { figure, pair }，光栅卡连另一阶段的一起取。服务器上没有的是 null。 */
export async function composeFine(card) {
  const lens = isLens(rankOf(card.rarity), card.finish || 0);
  const [figure, pair] = await Promise.all([readFine(card.cutout), lens ? readFine(otherArt(card.cutout)) : null]);
  return { figure, pair };
}

/** 没有 3D 时用的平面正反面，art 要是 composeArt() 在页面里直接做的。分了层的先合成一张，再把字和星星印上去。 */
export function flatFaces({ front, rear, ink, layers, words, badge, prism }) {
  const back = rearFlat(rear, ink);
  if (!words) return [front, back];
  const page = surface(1400, 2800);
  page.scale(2, 2);
  page.drawImage(layers && front !== layers.figure ? wholeFace(front, layers.figure, prism) : front, 0, 0);
  stampWords(page.canvas, words);
  stampBadge(page.canvas, badge);
  return [page.canvas, back];
}
