// 把卡面拆成可以错开的几层，交给 pass-shader.js 的着色器：没印字的立绘、补好洞的底、边框、文字和深度图。
import { surface } from './box-art.js?v=20261229-77';
import { BARS, BAR_DARK, BAR_LIGHT, readBitmap, spread } from './card-face.js?v=20261229-77';
import { rubbed, splitBar, typeset } from './card-words.js?v=20261229-77';

/** 卡面顶上一行小字和左侧竖字所在的两条，竖的那条转成横的放在下面。着色器拿它和没印字的立绘比，把字描出来。 */
function typeStrips(face) {
  const strips = surface(700, 56);
  strips.drawImage(face, 0, 26, 700, 28, 0, 0, 700, 28);
  strips.setTransform(0, 1, 1, 0, 0, 28);
  strips.drawImage(face, 17, 300, 28, 280, 0, 0, 28, 280);
  return strips.canvas;
}

/** 卡面上从文字栏上面一段起往下渐渐擦掉（那里是渐渐变黑的画面和文字栏的黑底），留给铺到卡底的画面。 */
function wipeBar(ctx) {
  const from = BAR_DARK[0];
  const fade = ctx.createLinearGradient(0, from - 90, 0, from - 10);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(1, '#000');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = fade;
  ctx.fillRect(0, from - 90, 700, 1490 - from);
  ctx.globalCompositeOperation = 'source-over';
}

/** 深色卡面的底：挖掉人物和文字栏那块黑底，从越来越小的缩略图里取周围画面的颜色垫在洞下面。figure 是铺满卡面的立绘。 */
function backOf(face, figure) {
  const back = surface(700, 1400);
  back.drawImage(face, 0, 0);
  back.globalCompositeOperation = 'destination-out';
  back.drawImage(figure, 0, 0);
  wipeBar(back);
  const steps = [back.canvas];
  for (let size = 350; size >= 5; size = Math.floor(size / 2)) {
    const small = surface(size, size * 2);
    small.drawImage(steps[steps.length - 1], 0, 0, size, size * 2);
    steps.push(small.canvas);
  }
  back.globalCompositeOperation = 'destination-over';
  for (const small of steps.slice(1)) for (let n = 0; n < 2; n += 1) back.drawImage(small, 0, 0, 700, 1400);
  back.globalCompositeOperation = 'source-over';
  return back;
}

/** 卡面最外面一圈边框，rest 是另外要留下的地方（品质标）。 */
function frameOf(face, ...rest) {
  const cover = surface(700, 1400);
  cover.beginPath();
  cover.rect(0, 0, 700, 1400);
  cover.roundRect(17, 17, 666, 1366, 9);
  for (const box of rest) cover.roundRect(...box, 9);
  cover.clip('evenodd');
  cover.drawImage(face, 0, 0);
  return cover.canvas;
}

/**
 * 把卡面拆成可以错开的几层：figure 是没印字的立绘（透明处露出底），back 是补好洞的底，
 * cover 是盖在最前面不动的边框和品质标，words 是文字栏上的字（卡面从 WORDS_TOP 到卡底的一截，两倍大），strips 用来描出画面上的小字，relief 是深度图（越亮越靠前，media/card-depth/）。
 * 深色的卡不切画面，没有单独一块文字栏，下面也不压暗：立绘本来就画到卡底，画面和人物的腿一直铺下去；所以 back 在文字栏的位置不要卡面上那块黑底，
 * 用上面画面的颜色接着铺。立绘没画到卡底的（精一是从成品卡面抠的），下面就只有这层底色。字是最上面的一层，由着色器做成有厚度的样子。
 * 棱彩版下面是白纸，画面到文字栏渐渐淡掉。
 * 立绘读不到或不是 1:2 的，figure 用整张卡面（文字栏上的字抹掉）；raised 为假（普通卡）时不读深度图，整幅在同一层。
 * words 不是卡面上原来的字，是按 text（{ title, elite, serial }）重新排的（typeset），大一圈。
 */
export async function passLayers(face, cutout, raised, open = false, text = {}) {
  const [image, relief] = await Promise.all(cutout ? [readBitmap(cutout), raised ? readBitmap(cutout.replace('/card-art/', '/card-depth/')) : null] : []);
  const usable = image && Math.abs(image.width / image.height - 0.5) <= 0.01;
  const figure = spread(usable ? image : face);
  image?.close();
  const to = (open ? BAR_LIGHT : BAR_DARK)[1];
  const { plain, words: printed } = splitBar(face, open);
  const words = typeset(printed, to, text, open);
  if (!usable) figure.drawImage(plain, 0, to);
  // 棱彩版的底就是白纸，不用补。
  const back = open ? null : backOf(face, figure.canvas);
  const depth = surface(196, 392);
  depth.fillStyle = '#ccc';
  depth.fillRect(0, 0, 196, 392);
  if (relief) depth.drawImage(relief, 0, 0, 196, 392);
  relief?.close();
  return { figure: figure.canvas, back: back?.canvas, cover: frameOf(face, [574, 71, 93, 46]), words, strips: typeStrips(face), relief: depth.canvas };
}

/**
 * 不分层的深色卡面：字单独一层（按 text 重新排的，见 typeset；由着色器做成有厚度的样子，放在最上面），返回 { front, words }，front 是没有字的卡面。
 * 给了画到卡底的立绘 cutout 就不切画面：铺到卡底，上面大半张还是卡面本身，最后盖回边框，和分了层的卡正着看是一个样子；
 * 没给、读不到或不是 1:2 的，文字栏留着，只把上面的字抹掉（直接改 face）。卡面不是主图（BARS 里没有）时原样返回，words 为 null。
 */
export async function passWhole(face, cutout, text = {}) {
  if (!BARS.has(face)) return { front: face, words: null };
  const to = BAR_DARK[1];
  const { words: printed } = splitBar(face, false);
  const words = typeset(printed, to, text, false);
  const image = cutout ? await readBitmap(cutout) : null;
  if (!image || Math.abs(image.width / image.height - 0.5) > 0.01) {
    image?.close();
    const bar = surface(700, 1400 - to);
    bar.drawImage(face, 0, to, 700, 1400 - to, 0, 0, 700, 1400 - to);
    // 只换掉字和它周围几个像素：抹过的底比原来略暗，整块换上去会看出一个方框。
    const near = surface(700, 1400 - to);
    for (let turn = 0; turn < 8; turn += 1) for (const reach of [3, 6]) near.drawImage(printed, Math.round(reach * Math.cos(turn * Math.PI / 4)), Math.round(reach * Math.sin(turn * Math.PI / 4)));
    const clean = rubbed(bar.canvas, false);
    clean.globalCompositeOperation = 'destination-in';
    clean.drawImage(near.canvas, 0, 0);
    face.getContext('2d').drawImage(clean.canvas, 0, to);
    return { front: face, words };
  }
  const figure = spread(image);
  image.close();
  const whole = backOf(face, figure.canvas);
  whole.drawImage(figure.canvas, 0, 0);
  const top = surface(700, 1400);
  top.drawImage(face, 0, 0);
  wipeBar(top);
  whole.drawImage(top.canvas, 0, 0);
  whole.drawImage(frameOf(face), 0, 0);
  return { front: whole.canvas, words };
}
