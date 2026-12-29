// 把成品卡面拆开：画面铺到卡底、不留文字栏，印在上面的字和星星抹掉，另外做成立体的盖在最上面（pass-letters.js）。
// 要前后错开的卡再分成立绘、补好洞的底、边框和深度图几层，交给 pass-shader.js 的着色器。
import { surface } from './box-art.js?v=20261229-85';
import { PRINTED } from './card-badge.js?v=20261229-85';
import { BAR_DARK, BAR_LIGHT, readBitmap, readFace, spread } from './card-face.js?v=20261229-85';
import { rubbed, splitBar, typeset } from './card-words.js?v=20261229-85';

/** 立绘的深度图在哪。 */
export const depthUrl = (cutout) => cutout.replace('/card-art/', '/card-depth/');

/** 用 AI 放大两倍的立绘（design/card3d-all/make-hd.py 做的，不进仓库），没有这张返回 null。 */
export async function readFine(cutout) {
  const image = cutout ? await readBitmap(cutout.replace('/card-art/', '/card-hd/')) : null;
  if (!image) return null;
  const page = surface(1400, 2800);
  page.drawImage(image, 0, 0, 1400, 2800);
  image.close();
  return page.canvas;
}

/** 读取立绘，铺满卡面大小的画布；读不到或不是 1:2 的返回 null。立绘从头到脚一直画到卡底。 */
async function readFigure(url) {
  const image = url ? await readBitmap(url) : null;
  const usable = image && Math.abs(image.width / image.height - 0.5) <= 0.01;
  const figure = usable ? spread(image) : null;
  image?.close();
  return figure;
}

/** 卡顶一行小字和左侧竖字印在卡面上的地方 [左, 上, 宽, 高]，另外重新排（card-words.js 的 typeset），原来印的要抹掉。 */
const SMALL = [[28, 28, 644, 28], [18, 304, 30, 260]];

/** 卡面从 from 到 to 渐渐擦掉，to 以下擦干净，留给铺到卡底的画面。 */
function wipe(ctx, from, to) {
  const fade = ctx.createLinearGradient(0, from, 0, to);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(1, '#000');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = fade;
  ctx.fillRect(0, from, 700, 1400 - from);
  ctx.globalCompositeOperation = 'source-over';
}

/** 立绘透明的地方多不多：精一都是，背后是卡面共用的底色；精二大多整幅画满，少数也露出底色。 */
function isAiry(figure) {
  const small = surface(35, 70);
  small.drawImage(figure, 0, 0, 35, 70);
  const { data } = small.getImageData(0, 0, 35, 70);
  let clear = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] < 128) clear += 1;
  return clear > 35 * 70 * 0.06;
}

/** 卡面共用的底色往下越来越黑，原来有文字栏挡着。改成从中段往下保持上面那一套颜色，只略暗一点，卡底不发黑。 */
function liftGround(ctx) {
  const small = surface(7, 14);
  small.drawImage(ctx.canvas, 0, 0, 7, 14);
  const { data } = small.getImageData(1, 1, 5, 5);
  const tone = (power) => `rgb(${[0, 1, 2].map((c) => {
    let sum = 0;
    for (let i = c; i < data.length; i += 4) sum += data[i];
    return Math.round((sum / 25) * power);
  }).join(',')})`;
  const floor = ctx.createLinearGradient(0, 420, 0, 1400);
  floor.addColorStop(0, '#000');
  floor.addColorStop(0.4, tone(0.86));
  floor.addColorStop(1, tone(0.66));
  ctx.globalCompositeOperation = 'lighten';
  ctx.fillStyle = floor;
  ctx.fillRect(0, 420, 700, 980);
  ctx.globalCompositeOperation = 'source-over';
}

/** 透明的洞用周围的颜色补上：一级级缩小，再从最小的开始一级级放大垫回来，越大的洞用的颜色越远。 */
function fillHoles(ctx) {
  const steps = [ctx];
  for (let size = 350; size >= 5; size = Math.floor(size / 2)) {
    const small = surface(size, size * 2);
    small.drawImage(steps[steps.length - 1].canvas, 0, 0, size, size * 2);
    steps.push(small);
  }
  for (let n = steps.length - 1; n > 0; n -= 1) {
    const [{ canvas: under }, over] = [steps[n], steps[n - 1]];
    over.globalCompositeOperation = 'destination-over';
    // 小图边上半透明的颜色叠两遍才够实；原图叠一遍就行。
    if (n > 1) over.drawImage(over.canvas, 0, 0);
    over.drawImage(under, 0, 0, over.canvas.width, over.canvas.height);
    over.globalCompositeOperation = 'source-over';
  }
}

/** 画面后面的底：深色的卡挖掉人物、星星和文字栏，用周围画面的颜色补上，一直铺到卡底；棱彩版是一张白纸。figure 是铺满卡面的立绘。 */
function backOf(face, figure, open) {
  const back = surface(700, 1400);
  if (open) {
    back.fillStyle = '#fbfbfb';
    back.fillRect(0, 0, 700, 1400);
    return back;
  }
  back.drawImage(face, 0, 0);
  back.globalCompositeOperation = 'destination-out';
  // 往外多挖两个像素，人物的边不会在底上留下一圈影子。
  for (let turn = 0; turn < 8; turn += 1) back.drawImage(figure, Math.round(2 * Math.cos((turn * Math.PI) / 4)), Math.round(2 * Math.sin((turn * Math.PI) / 4)));
  back.globalCompositeOperation = 'source-over';
  for (const spot of [PRINTED, ...SMALL]) back.clearRect(...spot);
  wipe(back, BAR_DARK[0] - 90, BAR_DARK[0] - 10);
  fillHoles(back);
  if (isAiry(figure)) liftGround(back);
  return back;
}

/** 卡面最外面一圈边框。 */
function frameOf(face) {
  const cover = surface(700, 1400);
  cover.beginPath();
  cover.rect(0, 0, 700, 1400);
  cover.roundRect(17, 17, 666, 1366, 9);
  cover.clip('evenodd');
  cover.drawImage(face, 0, 0);
  return cover.canvas;
}

/**
 * 卡面 top 上 spot 这一块印的字或星星抹掉，换成底下的画面 whole。卡面上有一道反光，立绘上没有，差多少按两头量出来的补上，看不出一个方框。
 * upright 为真时量上下两头（横着的一行字），否则量左右两头。
 */
function mend(top, whole, [left, up, wide, high], upright) {
  const over = top.getImageData(left, up, wide, high);
  const under = whole.getImageData(left, up, wide, high).data;
  const [lines, span] = upright ? [wide, high] : [high, wide];
  const seat = (line, step) => (upright ? step * wide + line : line * wide + step) * 4;
  const gap = (line, from, c) => {
    let sum = 0;
    let many = 0;
    for (let near = Math.max(0, line - 3); near <= Math.min(lines - 1, line + 3); near += 1) {
      for (let step = from; step < from + 4; step += 1) {
        const i = seat(near, step) + c;
        sum += over.data[i] - under[i];
        many += 1;
      }
    }
    return sum / many;
  };
  const ends = Array.from({ length: lines }, (_, line) => [0, 1, 2].map((c) => [gap(line, 0, c), gap(line, span - 4, c)]));
  for (let line = 0; line < lines; line += 1) {
    for (let step = 0; step < span; step += 1) {
      const i = seat(line, step);
      for (let c = 0; c < 3; c += 1) {
        const [near, far] = ends[line][c];
        over.data[i + c] = under[i + c] + near + ((far - near) * step) / (span - 1);
      }
    }
  }
  top.putImageData(over, left, up);
}

/** 没有字、没有星星、画面铺到卡底的一整张卡面。上面大半张是卡面本身，下面是立绘，最后盖回边框。 */
export function wholeFace(face, figure, open) {
  const whole = backOf(face, figure, open);
  whole.drawImage(figure, 0, 0);
  const top = surface(700, 1400);
  top.drawImage(face, 0, 0);
  mend(top, whole, PRINTED);
  mend(top, whole, SMALL[0], true);
  mend(top, whole, SMALL[1]);
  // 露出底色的卡从左侧竖字的下面就换过去，不然中间会留一截发黑的底。
  const from = (open ? BAR_LIGHT : BAR_DARK)[0];
  if (!open && isAiry(figure)) wipe(top, 580, 760);
  else wipe(top, from - 90, from - 10);
  whole.drawImage(top.canvas, 0, 0);
  whole.drawImage(frameOf(face), 0, 0);
  return whole.canvas;
}

/** 立绘用不了的时候留着文字栏，只把印的字和星星抹掉。plain 是抹掉字的文字栏，从 to 那一行起。 */
function rubbedFace(face, plain, printed, to) {
  const tall = 1400 - to;
  // 只换掉字和它周围几个像素：抹过的底和原来差一点点，整块换上去会看出一个方框。
  const near = surface(700, tall);
  for (let turn = 0; turn < 8; turn += 1) {
    for (const reach of [3, 6]) near.drawImage(printed, Math.round(reach * Math.cos((turn * Math.PI) / 4)), Math.round(reach * Math.sin((turn * Math.PI) / 4)));
  }
  const clean = surface(700, tall);
  clean.drawImage(plain, 0, 0);
  clean.globalCompositeOperation = 'destination-in';
  clean.drawImage(near.canvas, 0, 0);
  const page = spread(face);
  page.drawImage(clean.canvas, 0, to);
  for (const spot of [PRINTED, ...SMALL]) page.clearRect(...spot);
  fillHoles(page);
  return page.canvas;
}

/**
 * 拆一张成品卡面。返回 front（没有字和星星的整张卡面）、words（重新排的字，见 typeset），raised 或 deep 时另有 layers。
 * deep 为真的卡要前后错开，分成几层：figure 是没印字的立绘（透明处露出底），back 是补好洞的底，cover 是盖在最前面不动的边框，
 * relief 是深度图（越亮越靠前，media/card-depth/），raised 为假时不读，整幅在同一层。
 * text 见 typeset，open 为真是棱彩版。
 */
export async function passLayers(face, cutout, { deep, raised, open = false, text = {} }) {
  const [figure, relief] = await Promise.all([readFigure(cutout), deep && raised && cutout ? readBitmap(depthUrl(cutout)) : null]);
  const to = (open ? BAR_LIGHT : BAR_DARK)[1];
  const { plain, words: printed } = splitBar(face, open);
  const words = typeset(printed, to, text, open);
  const bare = figure ? null : rubbedFace(face, plain, printed, to);
  if (!deep) return { front: bare || wholeFace(face, figure.canvas, open), words };
  const drawn = figure?.canvas || bare;
  const depth = surface(196, 392);
  depth.fillStyle = '#ccc';
  depth.fillRect(0, 0, 196, 392);
  if (relief) depth.drawImage(relief, 0, 0, 196, 392);
  relief?.close();
  const layers = { figure: drawn, back: backOf(face, drawn, open).canvas, cover: frameOf(face), relief: depth.canvas };
  return { front: bare || face, words, layers };
}

/** 光栅卡倾斜时翻出来的另一张卡面，同样铺到卡底、没有字和星星。cutout 是它的立绘。读不到就返回 null。 */
export async function passPair(url, cutout) {
  const [face, figure] = await Promise.all([readFace(url), readFigure(cutout)]);
  return face && figure ? wholeFace(face, figure.canvas) : face;
}
