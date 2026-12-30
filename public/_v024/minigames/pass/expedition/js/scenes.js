// 行商和休整的画面：谁在场、什么颜色。色块由 rooms.css 画。
const SHOP = { who: 'char_272_strong', tone: '#b07c2c', pose: 'half' };
const REST = { who: 'char_180_amgoat', tone: '#b9654a', pose: 'half' };

const image = (who) => `<img src="../media/card-art/${who}_1.webp?v=20261230-87" alt="" draggable="false">`;

function scene({ who, tone, pose }, title, more = '') {
  return `<div class="ex-scene is-${pose}" style="--tone:${tone}">
    <div class="ex-scene-cast">${image(who)}</div>
    <h1>${title}</h1>${more}</div>`;
}

export const shopScene = (more) => scene(SHOP, '行商', more);
export const restScene = () => scene(REST, '休整');
