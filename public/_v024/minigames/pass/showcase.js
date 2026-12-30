import { openCardViewer, passSeed, warmViewer } from './card-viewer.js?v=20261230-88';
import { FINISHES, colorOf, finishOf, stageOf, starsOf, toneOf, wearGrade } from './pass-traits.js?v=20261230-88';
import { avatarHtml } from './avatar.js?v=20261230-88';
import { copyText } from './copy.js?v=20261230-88';

const content = document.querySelector('#showcaseContent');

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

function pad(value, width = 4) {
  return String(value ?? '').padStart(width, '0');
}

function renderError(title, message) {
  content.innerHTML = `<div class="showcase-error"><strong>${esc(title)}</strong>${esc(message)}</div>`;
}

function openShowcase(data, onClose) {
  if (!data || !data.card) return;
  openCardViewer({
    card: data.card,
    item: data.item,
    context: {
      owned: true,
      boxLabel: '公开展示位',
      note: `来自 ${data.owner?.label || 'PASS-OWNER'} 的公开分享`,
    },
    onClose,
  });
}

async function load() {
  const player = new URLSearchParams(location.search).get('u');
  if (!player) {
    renderError('缺少展示号', '这个展示链接不完整。');
    return;
  }
  let response;
  try {
    response = await fetch(`./api/public_showcase/${encodeURIComponent(player)}`, { credentials: 'same-origin', cache: 'no-store' });
  } catch {
    renderError('网络连接失败', '请稍后再打开这个展示链接。');
    return;
  }
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    renderError('没有找到这个展示', data.error || '对方可能还没有设置公开展示。');
    return;
  }
  const data = await response.json();
  if (data.empty || !data.card || !data.item) {
    renderError('这个展示还没有通行证', '对方还没有仓库藏品，或展示已经失效。');
    return;
  }
  const card = data.card;
  const item = data.item;
  const wear = Math.min(1, Math.max(0, Number(item.wear_float) || 0));
  const title = card.name || card.key;
  const { rarity } = item;
  const tone = toneOf({ ...card, rarity });
  const seed = passSeed(card.key, item.serial_number);
  const style = finishOf(tone, item, seed);
  const finish = FINISHES[tone]?.[style];
  content.innerHTML = `<section class="showcase-card" style="--tier:${colorOf(card, rarity)}">
    <button class="showcase-art" type="button" id="showcaseOpen3d" aria-label="查看 ${esc(title)} 的 3D 通行证"><img src="${esc(card.thumb || card.face || '')}" alt="" decoding="async"></button>
    <p class="showcase-kicker">${avatarHtml(data.owner)}${esc(data.owner?.label || 'PASS-OWNER')} ${data.custom ? '自选的通行证' : '成色最好的一张'}</p>
    <h1>${esc(title)}</h1>
    <p class="showcase-details"><b>${starsOf(card)} ${stageOf(card)}${finish ? ` · ${finish}` : ''}</b><span>${wearGrade(wear)} ${(wear * 100).toFixed(2)}%</span><span>No.${esc(pad(item.serial_number, 4))}</span><span>第 ${esc(pad(card.issue || card.number, 2))} 期</span></p>
    <div class="showcase-actions">
      <button class="showcase-button" type="button" data-open>查看 3D</button>
      <button class="showcase-button secondary" type="button" id="showcaseCopyLink">复制链接</button>
    </div>
  </section>`;
  // 这张图比列表小图大，检视关掉后换成按屏幕分辨率现画的，字才清楚。
  let sharper = null;
  const view = () => openShowcase(data, () => {
    sharper ||= import('./pass-still.js?v=20261230-88').then(({ sharpen }) => sharpen(content.querySelector('.showcase-art img'), {
      rarity,
      stars: card.stars,
      prism: card.prism,
      finish: style,
      name: title,
      title: card.title,
      image: card.face || card.art,
      fallback: `./media/cards/${card.id}.jpg`,
      cutout: card.art,
      pair: card.pair,
      serial: item.serial_number,
      wear,
      seed,
    }), () => {});
  });
  content.querySelector('[data-open]').addEventListener('click', view);
  content.querySelector('#showcaseOpen3d').addEventListener('click', view);
  content.querySelector('#showcaseCopyLink').addEventListener('click', async () => {
    const copied = await copyText(location.href);
    content.querySelector('#showcaseCopyLink').textContent = copied ? '已复制链接' : '复制失败';
  });
  view();
}

warmViewer();
load();
