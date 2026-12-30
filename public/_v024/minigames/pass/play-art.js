// 首页上新玩法的人物图。图由 design/play/make-posters.py 按首页实际露出的范围和屏幕倍率裁好，这里只管让浏览器挑一张。
const at = (name, sizes) => sizes.map((size) => `./media/play/home/${name}-${size}x.webp?v=20261230-89 ${size}x`).join(', ');

/** name 是 media/play/home/ 里的人物；手机和电脑露出的部分不同，各有一组。尺寸在 home-play.css 里写死，换图不会跳。 */
export const castPicture = (name) => `<picture>
  <source media="(max-width: 760px)" srcset="${at(`${name}-phone`, [2, 3, 4])}">
  <img src="./media/play/home/${name}-wide-1.5x.webp?v=20261230-89" srcset="${at(`${name}-wide`, [2, 3])}" alt="" decoding="async" draggable="false">
</picture>`;
