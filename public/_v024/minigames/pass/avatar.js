// 玩家头像：有上传就用图片，没有就用名字的第一个字，连名字都没起就用徽记。图片加载失败时露出下面的字。
const TOKEN = /^[\w-]{8,64}$/;

const glyphOf = (label) => {
  const text = String(label || '').replace(/^PASS-/, '');
  return [...text][0]?.toUpperCase() || '';
};

export function avatarElement({ label, avatar } = {}, glyph = glyphOf(label)) {
  const box = document.createElement('span');
  box.className = glyph ? 'avatar' : 'avatar avatar-emblem';
  box.setAttribute('aria-hidden', 'true');
  box.textContent = glyph;
  if (TOKEN.test(avatar || '')) {
    const image = document.createElement('img');
    image.src = `./api/avatar/${avatar}`;
    image.alt = '';
    image.draggable = false;
    image.setAttribute('onerror', 'this.remove()');
    box.append(image);
  }
  return box;
}

export const avatarHtml = (owner, glyph) => avatarElement(owner, glyph).outerHTML;
