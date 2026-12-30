// 素材没下载成时的替身：干员用半身像的剪影，敌人和召唤物用一个简单的人形，不能空着。

const HIGH = 400; // 骨架单位，和普通干员一样高
const MEDIA = new URL('../../../media/', import.meta.url).href;

async function bust(id) {
  const image = new Image();
  image.src = `${MEDIA}bust/${id}_1.webp?v=20261230-89`;
  await image.decode();
  return image;
}

function figure(pen, width, height) {
  pen.beginPath();
  pen.arc(width / 2, height * 0.27, width * 0.21, 0, Math.PI * 2);
  pen.fill();
  pen.beginPath();
  pen.moveTo(width * 0.2, height);
  pen.bezierCurveTo(width * 0.16, height * 0.55, width * 0.34, height * 0.5, width / 2, height * 0.5);
  pen.bezierCurveTo(width * 0.66, height * 0.5, width * 0.84, height * 0.55, width * 0.8, height);
  pen.fill();
}

async function silhouette(id) {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 512;
  const pen = canvas.getContext('2d');
  const image = id.startsWith('char_') ? await bust(id).catch(() => null) : null;
  if (image) pen.drawImage(image, 0, 0, canvas.width, canvas.height);
  else figure(pen, canvas.width, canvas.height);
  const fade = pen.createLinearGradient(0, 0, 0, canvas.height);
  fade.addColorStop(0, '#6d7480');
  fade.addColorStop(1, '#434954');
  pen.globalCompositeOperation = 'source-in';
  pen.fillStyle = fade;
  pen.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

/** 样子和正常素材一样：一根骨头、一张方图、一个不动的待机，别处不用分情况。 */
export async function ghostModel(id) {
  const wide = HIGH * 0.75;
  const still = (value) => new Uint16Array([value]);
  const idle = { frames: 1, seconds: 0, hits: [], tracks: [], shown: [still(1)], colors: [[]], order: [still(0)], warps: new Map() };
  const part = {
    slot: 0, clip: 0, points: 4,
    uv: new Float32Array([0, 1, 0, 0, 1, 0, 1, 1]),
    triangles: new Uint16Array([0, 1, 2, 2, 3, 0]),
    bone: new Uint16Array(4),
    xy: new Float32Array([-wide / 2, 0, -wide / 2, HIGH, wide / 2, HIGH, wide / 2, 0]),
    weight: new Float32Array(4).fill(1),
    ends: new Uint16Array([1, 2, 3, 4]),
  };
  return {
    ghost: true, boxes: new Array(3).fill([-wide / 2, 0, wide / 2, HIGH]), bones: 1, slots: 1,
    parents: new Int16Array([-1]), rest: new Float32Array([0, 0, 0, 1, 1, 0]), blends: new Uint8Array(1),
    parts: [part], clips: { idle }, picture: await silhouette(id),
  };
}
