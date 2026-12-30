// 每个际遇的画面：谁在场、什么颜色、站在哪边。图都用现成的立绘，色块由 rooms.css 画。
const SCENES = {
  vending: { who: 'char_502_nblade', tone: '#3f7f8f', pose: 'half' },
  infirmary: { who: 'char_298_susuro', tone: '#6f9c8c', pose: 'half' },
  duelist: { who: 'char_188_helage', tone: '#4b4a63', pose: 'shade' },
  archive: { who: 'char_195_glassb', tone: '#b0623a', pose: 'half' },
  broadcast: { who: 'char_101_sora', tone: '#8a5a9c', pose: 'half' },
  convoy: { who: 'char_102_texas', tone: '#8c7440', pose: 'full' },
  statue: { who: 'char_311_mudrok', tone: '#77756f', pose: 'shade' },
  card_table: { who: 'char_250_phatom', tone: '#5b3a52', pose: 'half' },
  greenhouse: { who: 'char_258_podego', tone: '#5d8f4a', pose: 'half' },
  mirror: { who: 'char_174_slbell', tone: '#6b91b8', pose: 'twin' },
  oldfriend: { who: 'char_263_skadi', tone: '#3c5f86', pose: 'shade' },
  workshop: { who: 'char_163_hpsts', tone: '#a85a34', pose: 'half' },
  choir: { who: 'char_1012_skadi2', tone: '#80405a', pose: 'half' },
  elevator: { who: 'char_279_excu', tone: '#566173', pose: 'full' },
};
const SHOP = { who: 'char_272_strong', tone: '#b07c2c', pose: 'half' };
const REST = { who: 'char_180_amgoat', tone: '#b9654a', pose: 'half' };

const image = (who) => `<img src="../media/card-art/${who}_1.webp?v=20261230-88" alt="" draggable="false">`;

function scene({ who, tone, pose }, title, more = '') {
  return `<div class="ex-scene is-${pose}" style="--tone:${tone}">
    <div class="ex-scene-cast">${image(who)}${pose === 'twin' ? image(who) : ''}</div>
    <h1>${title}</h1>${more}</div>`;
}

export const eventScene = (id, title) => scene(SCENES[id] || SCENES.vending, title);
export const shopScene = (more) => scene(SHOP, '行商', more);
export const restScene = () => scene(REST, '休整');
