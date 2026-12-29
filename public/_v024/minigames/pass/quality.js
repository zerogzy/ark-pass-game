// 卡片画质的档位。默认由系统定：画面最多两倍清晰度，设备跟不上就自动降；玩家在「我的」里选了哪一档就固定用哪一档。
// 字、星级和边框不归这里管，任何一档都按屏幕的原生分辨率画。
const MEMORY = 'ark-quality';

/**
 * px：每个 CSS 像素给画面几个点，再高也不超过屏幕本身；glow：要不要背景光；frame：没人碰的时候两帧最少隔多少毫秒；
 * adapt：卡顿时自动降清晰度；hd：换上 AI 放大过的立绘。
 */
export const QUALITIES = {
  auto: { name: '自动', note: '系统按设备选，卡顿时自动降低', px: 2, glow: true, frame: 1000 / 31, adapt: true },
  smooth: { name: '流畅', note: '画面较粗，没有背景光，适合老手机', px: 1, glow: false, frame: 1000 / 31 },
  standard: { name: '标准', note: '清晰度适中，比较省电', px: 1.5, glow: true, frame: 1000 / 31 },
  fine: { name: '精致', note: '两倍清晰度，不会自动降低', px: 2, glow: true, frame: 1000 / 31 },
  high: { name: '高清', note: '按屏幕的全部像素画，动得更顺', px: 9, glow: true, frame: 1000 / 61 },
  ai: { name: 'AI 超分', note: '换用 AI 放大的原画，放大看更细', px: 9, glow: true, frame: 1000 / 61, hd: true },
};

/** 现在选的是哪一档。 */
export function qualityName() {
  try {
    const name = localStorage.getItem(MEMORY);
    return name in QUALITIES ? name : 'auto';
  } catch {
    return 'auto';
  }
}

export const quality = () => QUALITIES[qualityName()];

export function chooseQuality(name) {
  try {
    if (name === 'auto') localStorage.removeItem(MEMORY);
    else localStorage.setItem(MEMORY, name);
  } catch { /* 存不了就只能用自动 */ }
}

/** 画面占屏幕清晰度的几成，ratio 是画布每个 CSS 像素有几个点。 */
export const detailOf = (ratio, { px } = quality()) => Math.min(1, px / ratio);

/** 「我的」里那一行：左边名字，右边现在是哪一档。 */
export function paintQualityRow(row) {
  row.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 5h10l4 5-9 10L3 10zM3 10h18M9.5 10 12 20l2.500-10M7 5l2.500 5L12 5l2.500 5L17 5"/></svg>
    <span>卡片画质</span><span class="me-value">${quality().name}</span>
    <svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg>`;
}

/** 选画质的弹窗，每一档一行，点了马上生效。openModal(标题, 内容) 同 app.js，选完调用 onPick()。 */
export function openQuality(openModal, onPick) {
  openModal('卡片画质', `<p class="modal-note">只影响看卡和开盒，字和星级每一档都清楚。</p>
    <div class="quality-list" role="radiogroup" aria-label="卡片画质">${Object.entries(QUALITIES).map(([name, { name: label, note }]) => `
      <button type="button" role="radio" data-quality="${name}"><b>${label}</b><span>${note}</span></button>`).join('')}</div>`);
  const list = document.querySelector('.quality-list');
  const paint = () => {
    for (const row of list.children) row.setAttribute('aria-checked', String(row.dataset.quality === qualityName()));
  };
  paint();
  list.addEventListener('click', (event) => {
    const row = event.target.closest('[data-quality]');
    if (!row) return;
    chooseQuality(row.dataset.quality);
    paint();
    onPick();
  });
}
