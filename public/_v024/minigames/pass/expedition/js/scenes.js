// 铺满整屏的场景：底图、斜切的色块、站在里面的人和标题。房间、行商、休整、宝箱、拿牌、结算都用它。
import { esc } from '../../play/shell.js?v=20261230-87';
import { artImage, figure } from './art.js?v=20261230-87';

/** 底图按 id 取 media/expedition/scenes/<id>.webp；没有时露出画出来的灯光和地面。 */
export function setHtml({ id, who = '', tone, title = '' }) {
  return `<div class="ex-set" style="--tone:${tone}">
    <div class="ex-set-back">${artImage('scenes', id)}</div><b></b><s></s>
    ${who ? `<img class="ex-set-cast" src="${figure(`${who}:1`)}" alt="" draggable="false">` : ''}
    ${title ? `<h1>${esc(title)}</h1>` : ''}</div>`;
}

export const shopScene = () => setHtml({ id: 'shop', who: 'char_272_strong', tone: '#b07c2c', title: '行商' });
export const restScene = () => setHtml({ id: 'rest', who: 'char_180_amgoat', tone: '#b9654a', title: '休整' });
