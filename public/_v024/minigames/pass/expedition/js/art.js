// 图片地址。半身像用在牌面和头像，全身立绘用在战斗和编队；全身一律用精一的，透明底。
const MEDIA = '../media';
const STAMP = '?v=20261230-87';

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

/** 敌人和首领登场时用的头像：有小人头像的用头像，旧数据是干员就用半身像。 */
export const faceOf = (data) => (data.model ? `${MEDIA}/units/face/${data.model}.webp${STAMP}` : bust(data.key));

/** 每层的首领，路线图上要先露脸。新规则由服务器在局里写明是谁。 */
const BOSSES = [
  { key: 'char_350_surtr:2', name: '史尔特尔' },
  { key: 'char_1012_skadi2:2', name: '浊心斯卡蒂' },
  { key: 'char_4134_cetsyr:2', name: '魔王' },
];
export const bossOf = (run) => run.map.boss || BOSSES[run.act - 1];
