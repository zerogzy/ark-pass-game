// 图片地址。半身像用在牌面和头像，全身立绘用在战斗和编队；全身一律用精一的，透明底。
import { FOCUS, USUAL } from './card-focus.js?v=20261230-89';

const MEDIA = '../media';
const STAMP = '?v=20261230-89';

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

/** 局面里敌人的编号省了前缀，召唤物的不省；素材一律用全名。 */
export const modelOf = ({ model }) => (/^\d/.test(model) ? `enemy_${model}` : model);
/** 敌人、首领、召唤物的半身图，384×384 透明底，敌人朝左。 */
export const faceOf = (data) => `${MEDIA}/units/face/${modelOf(data)}.webp${STAMP}`;

/** 首领的大立绘，高 1400，海报和登场用。 */
export const bossArt = ({ id }) => `${MEDIA}/expedition/bosses/${id}.webp${STAMP}`;

export const bossOf = (run) => run.map.boss;

/** 牌面、收藏品、分队、芯片的图：没有这张图时把自己拿掉，给外面加上 is-bare，露出后备的线条图标。 */
export const artImage = (folder, id) => (
  `<img src="${MEDIA}/expedition/${folder}/${id}.webp${STAMP}" alt="" draggable="false" decoding="async" data-art>`);

/** 扁框里露牌面图的哪一段：焦点落在框的中线上，具体位置由 card.css 按框的大小算。 */
export function cardArt({ id }) {
  const [middle, zoom = 1] = [FOCUS[id] ?? USUAL].flat();
  return artImage('cards', id).replace('<img ', `<img style="--focus:${middle / 100};scale:${zoom}" `);
}
