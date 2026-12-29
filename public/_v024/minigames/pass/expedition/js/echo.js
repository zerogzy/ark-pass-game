// 敌人的样子：把干员立绘调成暗红的残影，边上错开一层重影。画一次存成画布，之后只移动，不用滤镜。
import { figure, loadImage } from './art.js?v=20261230-86';
import { move } from './fx.js?v=20261230-86';

const FULL = 1400;

/**
 * 画出残响。height 是要显示的像素高（已乘屏幕倍数），rage 为真是换了阶段以后，颜色更烫。
 * 返回 { body, flash }：body 是人，flash 是受击时盖上去的白影。
 */
function paint(image, body, flash, height, rage) {
  const scale = Math.min(1, height / FULL);
  const [w, h] = [Math.round(700 * scale), Math.round(FULL * scale)];
  for (const canvas of [body, flash]) Object.assign(canvas, { width: w, height: h });
  const pen = body.getContext('2d');
  pen.drawImage(image, 0, 0, w, h);
  // 换掉颜色、留住明暗，人还是清楚的。
  pen.globalCompositeOperation = 'color';
  pen.globalAlpha = rage ? 0.55 : 0.6;
  pen.fillStyle = rage ? '#ff3a2c' : '#b81f45';
  pen.fillRect(0, 0, w, h);
  pen.globalCompositeOperation = 'soft-light';
  pen.globalAlpha = 0.5;
  pen.fillStyle = rage ? '#ffb070' : '#ff8fae';
  pen.fillRect(0, 0, w, h);
  pen.globalAlpha = 1;
  pen.globalCompositeOperation = 'destination-in';
  pen.drawImage(image, 0, 0, w, h);

  // 有些立绘画到边上就断了，两侧化开一点，不留齐刷刷的切口。
  const edge = pen.createLinearGradient(0, 0, w, 0);
  for (const [at, alpha] of [[0, 0], [0.07, 1], [0.93, 1], [1, 0]]) edge.addColorStop(at, `rgb(0 0 0 / ${alpha})`);

  const white = flash.getContext('2d');
  white.drawImage(image, 0, 0, w, h);
  white.globalCompositeOperation = 'source-in';
  white.fillStyle = '#fff';
  white.fillRect(0, 0, w, h);

  // 重影垫在后面：一层亮红往左、一层深红往右，只露出边。
  const ghost = document.createElement('canvas');
  Object.assign(ghost, { width: w, height: h });
  const tint = ghost.getContext('2d');
  const back = (color, dx, dy, alpha) => {
    tint.globalCompositeOperation = 'source-over';
    tint.clearRect(0, 0, w, h);
    tint.drawImage(image, 0, 0, w, h);
    tint.globalCompositeOperation = 'source-in';
    tint.fillStyle = color;
    tint.fillRect(0, 0, w, h);
    pen.globalCompositeOperation = 'destination-over';
    pen.globalAlpha = alpha;
    pen.drawImage(ghost, dx * scale, dy * scale);
  };
  back(rage ? '#ff7a2e' : '#ff4d78', -20, 5, 0.85);
  back(rage ? '#8c1020' : '#5c1230', 22, -4, 0.6);
  pen.globalAlpha = 1;
  pen.globalCompositeOperation = 'destination-in';
  pen.fillStyle = edge;
  pen.fillRect(0, 0, w, h);
}

/** 在 box 里放一个残响。换阶段时再调一次 set(true)。 */
export function createEcho(box, key, height) {
  const body = document.createElement('canvas');
  const flash = document.createElement('canvas');
  flash.className = 'ex-flash';
  box.append(body, flash);
  const set = async (rage) => {
    const image = await loadImage(figure(key));
    if (image) paint(image, body, flash, height, rage);
    box.classList.add('is-ready');
  };
  return { body, flash, set };
}

/** 碎散消失：把画面切成一块块不规则的碎片，各自飞开。 */
export function shatter(box, body) {
  const [cols, rows] = [4, 7];
  const { width: w, height: h } = body;
  const edge = (n, max) => (n === 0 || n === max ? 0 : Math.random() - 0.5);
  const points = Array.from({ length: rows + 1 }, (_, r) => Array.from({ length: cols + 1 }, (__, c) => ({
    x: ((c + edge(c, cols) * 0.7) / cols) * w, y: ((r + edge(r, rows) * 0.7) / rows) * h,
  })));
  box.classList.add('is-gone');
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const corners = [points[r][c], points[r][c + 1], points[r + 1][c + 1], points[r + 1][c]];
      const left = Math.min(...corners.map((p) => p.x));
      const top = Math.min(...corners.map((p) => p.y));
      const piece = document.createElement('canvas');
      piece.width = Math.ceil(Math.max(...corners.map((p) => p.x)) - left) || 1;
      piece.height = Math.ceil(Math.max(...corners.map((p) => p.y)) - top) || 1;
      const pen = piece.getContext('2d');
      corners.forEach((p, i) => pen[i ? 'lineTo' : 'moveTo'](p.x - left, p.y - top));
      pen.clip();
      pen.drawImage(body, -left, -top);
      piece.className = 'ex-shard';
      piece.style.cssText = `left:${(left / w) * 100}%;top:${(top / h) * 100}%;width:${(piece.width / w) * 100}%;height:${(piece.height / h) * 100}%`;
      box.append(piece);
      const [dx, dy] = [(c - 1.5) * 34 + (Math.random() - 0.5) * 40, (r - 4) * 16 - Math.random() * 60];
      move(piece, [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${(Math.random() - 0.5) * 90}deg) scale(.5)`, opacity: 0 },
      ], 520 + r * 24, { fill: 'forwards', easing: 'cubic-bezier(.2, .6, .4, 1)', then: () => piece.remove() });
    }
  }
}
