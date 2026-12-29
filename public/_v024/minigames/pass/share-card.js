// 分享通行证：把当前这张画成一张图，能调系统分享就调，不能就保存图片或复制文字。
// 安卓 APP 由外壳提供 ArkApp.shareImage / saveImage（1.5.0 起）。
import { copyText } from './copy.js?v=20261229-85';

const WIDTH = 900;
const HEIGHT = 1350;
/** 按几倍画：手机屏幕多是三倍屏，一倍的图放大看字会糊。 */
const SCALE = 2;
const NUMERALS = '"Pass Print", "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';

/** 画分享图。card: { title, tier, color, tints, lines: [左, 右] }，tints 有值时星级那行印成渐变；picture(宽, 高) 返回透明底的卡片画布。 */
function paint({ title, tier, color, tints, lines }, picture) {
  const canvas = Object.assign(document.createElement('canvas'), { width: WIDTH * SCALE, height: HEIGHT * SCALE });
  const ctx = canvas.getContext('2d');
  ctx.scale(SCALE, SCALE);
  ctx.fillStyle = '#0e1013';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  const glow = ctx.createRadialGradient(WIDTH / 2, 520, 60, WIDTH / 2, 520, 820);
  glow.addColorStop(0, `${color}66`);
  glow.addColorStop(1, `${color}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.drawImage(picture(WIDTH * SCALE, 1080 * SCALE), 0, 0, WIDTH, 1080);
  const shade = ctx.createLinearGradient(0, 980, 0, 1120);
  shade.addColorStop(0, '#0e101300');
  shade.addColorStop(1, '#0e1013');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 980, WIDTH, HEIGHT - 980);

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color;
  ctx.font = `700 30px ${NUMERALS}`;
  if (tints) {
    const band = ctx.createLinearGradient(60, 0, 60 + ctx.measureText(tier).width, 0);
    tints.forEach((tint, index) => band.addColorStop(index / (tints.length - 1), tint));
    ctx.fillStyle = band;
  }
  ctx.fillText(tier, 60, 1136);
  ctx.fillStyle = '#f2f3f1';
  let size = 76;
  do ctx.font = `800 ${size}px ${NUMERALS}`;
  while (ctx.measureText(title).width > WIDTH - 120 && (size -= 4) > 32);
  ctx.fillText(title, 60, 1212);
  ctx.fillStyle = '#a4abb5';
  ctx.font = `500 28px ${NUMERALS}`;
  ctx.fillText(lines[0], 60, 1290);
  ctx.textAlign = 'right';
  ctx.fillText(lines[1], WIDTH - 60, 1290);
  return canvas;
}

/**
 * 在 root 里弹出分享面板，返回关闭函数。text 是配图的文字，toast(文字) 用来提示结果，onClose 在关上时调用。
 * 画图失败时只留“复制文字”。
 */
export function openShare(root, card, text, picture, { toast, onClose }) {
  let blob = null;
  let data = '';
  const sheet = document.createElement('div');
  sheet.className = 'cv-share';
  sheet.innerHTML = `<section role="dialog" aria-modal="true" aria-label="分享通行证">
    <div class="cv-share-view"></div>
    <div class="cv-share-acts">
      <button type="button" data-send class="main" hidden>分享图片</button>
      <button type="button" data-save hidden>保存图片</button>
      <button type="button" data-copy>复制文字</button>
      <button type="button" data-leave>关闭</button>
    </div></section>`;
  root.append(sheet);
  const find = (selector) => sheet.querySelector(selector);
  const file = () => new File([blob], `${card.title.replace(/[\\/:*?"<>|\s]+/g, '-') || 'pass'}.jpg`, { type: 'image/jpeg' });
  const app = window.ArkApp;
  const close = () => {
    sheet.remove();
    onClose();
  };

  (async () => {
    const canvas = paint(card, picture);
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', '分享图预览');
    find('.cv-share-view').append(canvas);
    if (app && !app.shareImage) return; // 旧版外壳存不了图
    if (app) data = canvas.toDataURL('image/jpeg', 0.9).split(',')[1];
    else blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    if (!data && !blob) return;
    find('[data-save]').hidden = false;
    find('[data-send]').hidden = !(app || navigator.canShare?.({ files: [file()] }));
  })().catch((error) => console.warn('分享图没画出来：', error.message));

  sheet.addEventListener('click', async (event) => {
    if (event.target === sheet) close();
    const { dataset } = event.target.closest('button') || {};
    if (!dataset) return;
    if (dataset.leave !== undefined) close();
    else if (dataset.copy !== undefined) toast((await copyText(text)) ? '文字已复制' : '复制失败，请截图分享');
    else if (dataset.send !== undefined) {
      if (app) app.shareImage(data, text);
      else await navigator.share({ files: [file()], text }).catch((error) => error.name !== 'AbortError' && toast('没能打开分享，可以先保存图片'));
    } else if (dataset.save !== undefined) {
      if (app) toast(app.saveImage(data) ? '已存到相册' : '没能保存，请截图');
      else {
        const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: file().name });
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 4000);
        toast('图片已保存');
      }
    }
  });
  find('[data-leave]').focus({ preventScroll: true });
  return close;
}
