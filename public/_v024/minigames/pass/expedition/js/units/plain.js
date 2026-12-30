// 开不了 WebGL 的浏览器：画成不动的剪影，站位、朝向、受击变亮还在，仗能照常打。
import { ghostModel } from './ghost.js?v=20261230-89';

const pictures = new Map();

export function drawPlain(canvas, units, { width, height, unit: size }) {
  const pen = canvas.getContext('2d');
  if (!pen) return;
  pen.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  pen.clearRect(0, 0, width, height);
  for (const unit of units) {
    const picture = pictures.get(unit.id);
    if (!picture) {
      pictures.set(unit.id, document.createElement('canvas'));
      ghostModel(unit.id).then((model) => pictures.set(unit.id, model.picture));
      continue;
    }
    const high = 400 * size * unit.scale;
    pen.save();
    pen.globalAlpha = unit.alpha * (unit.dead ? 0.35 : 1);
    pen.translate(unit.x, unit.y);
    if (unit.flip) pen.scale(-1, 1);
    pen.filter = unit.glow ? 'brightness(1.8)' : 'none';
    pen.drawImage(picture, -high * 0.375, -high, high * 0.75, high);
    pen.restore();
  }
}
