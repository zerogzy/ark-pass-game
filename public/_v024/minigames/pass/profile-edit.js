/**
 * 「我的」里改昵称和头像的弹窗。
 *
 * 选好的图在本机裁成 256 像素的正方形 JPEG 再上传，原图不会离开设备。
 */
import { avatarElement } from './avatar.js?v=20261230-89';

const SIDE = 256;
const ZOOM_MAX = 4;
const NAME_MAX = 12;

/** 裁剪框：拖动移位，滑块、滚轮或双指缩放。返回 { export } 取裁好的 Base64。 */
function mountCropper(box, picture) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIDE;
  canvas.setAttribute('aria-label', '头像预览，拖动可以调整位置');
  box.replaceChildren(canvas);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  const fit = SIDE / Math.min(picture.width, picture.height);
  let zoom = 1;
  let [x, y] = [0, 0];

  function draw() {
    const scale = fit * zoom;
    const [w, h] = [picture.width * scale, picture.height * scale];
    const [limitX, limitY] = [(w - SIDE) / 2, (h - SIDE) / 2];
    x = Math.min(limitX, Math.max(-limitX, x));
    y = Math.min(limitY, Math.max(-limitY, y));
    ctx.fillStyle = '#fff'; // 透明图垫白底，JPEG 没有透明
    ctx.fillRect(0, 0, SIDE, SIDE);
    ctx.drawImage(picture, (SIDE - w) / 2 + x, (SIDE - h) / 2 + y, w, h);
  }
  function setZoom(next) {
    const value = Math.min(ZOOM_MAX, Math.max(1, next));
    [x, y] = [(x * value) / zoom, (y * value) / zoom];
    zoom = value;
    draw();
    return zoom;
  }

  const fingers = new Map();
  const spread = () => {
    const [a, b] = [...fingers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
  canvas.addEventListener('pointerdown', (event) => {
    canvas.setPointerCapture(event.pointerId);
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  });
  canvas.addEventListener('pointermove', (event) => {
    const last = fingers.get(event.pointerId);
    if (!last) return;
    const before = fingers.size === 2 ? spread() : 0;
    const ratio = SIDE / canvas.clientWidth / fingers.size;
    x += (event.clientX - last.x) * ratio;
    y += (event.clientY - last.y) * ratio;
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (before) box.dispatchEvent(new CustomEvent('zoom', { detail: setZoom((zoom * spread()) / before) }));
    else draw();
  });
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, (event) => fingers.delete(event.pointerId));
  canvas.addEventListener('wheel', (event) => {
    event.preventDefault();
    box.dispatchEvent(new CustomEvent('zoom', { detail: setZoom(zoom * Math.exp(-event.deltaY / 500)) }));
  }, { passive: false });
  draw();
  return { setZoom, export: () => canvas.toDataURL('image/jpeg', 0.88).split(',')[1] };
}

async function readPicture(file) {
  const url = URL.createObjectURL(file);
  try {
    const picture = new Image();
    picture.src = url;
    await picture.decode();
    if (!picture.width || !picture.height) throw new Error('empty');
    return picture;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function openProfileEditor({ api, esc, openModal, closeModal, modalBody, state, glyph, onSaved }) {
  const profile = state.profile || {};
  let cropper = null;
  let cleared = false;
  openModal('编辑资料', `
    <form class="pf-form" novalidate>
      <div class="pf-face"></div>
      <label class="pf-zoom hidden"><span>缩放</span><input type="range" min="1" max="${ZOOM_MAX}" step="0.01" value="1"></label>
      <div class="pf-pick">
        <label class="btn"><input class="pf-file" type="file" accept="image/*">选一张图片</label>
        <button class="btn pf-clear" type="button"${profile.avatar ? '' : ' disabled'}>恢复默认</button>
      </div>
      <label class="pf-name">昵称
        <input type="text" name="nickname" autocomplete="nickname" enterkeyhint="done" value="${esc(profile.nickname || '')}" placeholder="不填就显示编号">
      </label>
      <p class="modal-note">最多 ${NAME_MAX} 个字，好友、榜单和展示页都会看到。</p>
      <div class="form-error" role="alert"></div>
      <div class="modal-actions"><button class="btn pf-cancel" type="button">取消</button><button class="btn primary" type="submit">保存</button></div>
    </form>`);
  const $ = (selector) => modalBody.querySelector(selector);
  const face = $('.pf-face');
  const range = $('.pf-zoom input');
  const error = $('.form-error');
  const showFace = (avatar) => face.replaceChildren(avatarElement({ avatar }, glyph));
  showFace(profile.avatar);

  face.addEventListener('zoom', (event) => {
    range.value = event.detail;
  });
  range.addEventListener('input', () => cropper?.setZoom(Number(range.value)));
  $('.pf-file').addEventListener('click', (event) => {
    // 1.6.0（版本号 7）以前的安卓包打不开选图界面。
    const shell = window.ArkApp;
    if (!shell || shell.versionCode?.() >= 7) return;
    event.preventDefault();
    error.textContent = '这个版本的 APP 还不能选图，请先在「我的 · 检查更新」里更新。';
  });
  $('.pf-file').addEventListener('change', async ({ target }) => {
    const [file] = target.files;
    target.value = ''; // 再选同一张也要触发
    if (!file) return;
    error.textContent = '';
    try {
      cropper = mountCropper(face, await readPicture(file));
      cleared = false;
      range.value = 1;
      $('.pf-zoom').classList.remove('hidden');
      $('.pf-clear').disabled = false;
    } catch {
      error.textContent = '这张图片打不开，换一张试试。';
    }
  });
  $('.pf-clear').addEventListener('click', () => {
    cropper = null;
    cleared = true;
    showFace('');
    $('.pf-zoom').classList.add('hidden');
    $('.pf-clear').disabled = true;
  });
  $('.pf-cancel').addEventListener('click', closeModal);
  $('form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const nickname = $('[name=nickname]').value.trim();
    if ([...nickname].length > NAME_MAX) {
      error.textContent = `昵称最多 ${NAME_MAX} 个字。`;
      return;
    }
    const submit = $('[type=submit]');
    submit.disabled = true;
    try {
      const saved = await api('profile', { nickname, ...(cropper ? { avatar: cropper.export() } : cleared ? { avatar: null } : {}) });
      closeModal();
      onSaved(saved.profile);
    } catch (failure) {
      error.textContent = failure.message;
      submit.disabled = false;
    }
  });
}
