// 图片地址。半身像用在牌面和头像，全身立绘用在战斗和编队；全身一律用精一的，透明底。
const MEDIA = '../media';
const STAMP = '?v=20261230-86';

const split = (key) => {
  const [id, stage] = key.split(':');
  return { id, stage: Number(stage) };
};

/** 半身像，384×512。大隐藏没有单独的，用精二那张。 */
export function bust(key, stage = split(key).stage) {
  return `${MEDIA}/bust/${split(key).id}_${Math.min(2, stage)}.webp${STAMP}`;
}

/** 全身立绘，700×1400，透明底。 */
export const figure = (key) => `${MEDIA}/card-art/${split(key).id}_1.webp${STAMP}`;

/** 每层的首领，路线图最上面要先露脸。 */
export const BOSSES = [
  { key: 'char_350_surtr:2', name: '史尔特尔' },
  { key: 'char_1012_skadi2:2', name: '浊心斯卡蒂' },
  { key: 'char_4134_cetsyr:2', name: '魔王' },
];

const loading = new Map();
/** 先把图取好，返回解码完的图片；取不到时返回 null，不拦着玩。 */
export function loadImage(url) {
  if (!loading.has(url)) {
    const image = new Image();
    image.src = url;
    loading.set(url, image.decode().then(() => image, () => {
      loading.delete(url);
      return null;
    }));
  }
  return loading.get(url);
}
