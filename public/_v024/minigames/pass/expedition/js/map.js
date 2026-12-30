// 路线图：从左往右走，能拖着看，打开时停在现在的位置。首领在路的尽头，滑到头才看得见整张脸，平时右上角只留一块名牌。
import { sound } from '../../play/shell.js?v=20261230-89';
import { bossArt, bossOf } from './art.js?v=20261230-89';
import { field, pointOf } from './field.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { act, game } from './store.js?v=20261230-89';

const stage = document.querySelector('#stage');
export const NODE_NAMES = { battle: '作战', elite: '强敌', event: '际遇', shop: '行商', rest: '休整', chest: '宝箱', boss: '首领' };
export const ACT_NAMES = ['第一层', '第二层', '第三层'];
const LANES = 5;
/** 长度都是设计稿上的像素：每排隔多远，上下、左右各留多少。 */
const STEP = 96;
const PAD = { top: 104, bottom: 42, left: 74, right: 10 };
/** 连线到节点边上为止，不从图标底下穿过。 */
const EDGE = 24;
let onMove = () => undefined;
let moving = false;

/** 除了首领有几排。 */
const rowsOf = (nodes) => Math.max(...nodes.filter((node) => node.kind !== 'boss').map((node) => node.row)) + 1;

/** 节点放在哪：x 是设计稿像素，y 是高度的百分比。稍微错开一点，不排成死板的格子；同一个节点每次都落在同一处。 */
function spot({ row, col, kind }, rows) {
  if (kind === 'boss') return { x: PAD.left + rows * STEP, y: 50 };
  const seed = (row * 7 + col * 13 + game.run.act * 5) % 9;
  return { x: PAD.left + row * STEP + ((seed * 5) % 9) * 2 - 8, y: 3 + (col / (LANES - 1)) * 92 };
}

function edgesHtml(nodes, rows) {
  const { at, options, path } = game.run.map;
  const walked = new Set(path.slice(1).map((id, index) => `${path[index]}>${id}`));
  const byId = new Map(nodes.map((node) => [node.id, node]));
  return nodes.flatMap((node) => node.next.map((next) => {
    const [from, to] = [spot(node, rows), spot(byId.get(next), rows)];
    const cls = [walked.has(`${node.id}>${next}`) && 'is-walked', node.id === at && options.includes(next) && 'is-open'].filter(Boolean).join(' ');
    const [start, end] = [from.x + EDGE, to.x - EDGE];
    const mid = (start + end) / 2;
    return `<path class="${cls}" d="M${start} ${from.y}C${mid} ${from.y} ${mid} ${to.y} ${end} ${to.y}" vector-effect="non-scaling-stroke"/>`;
  })).join('');
}

function nodeHtml(node, rows) {
  const { path, options, at } = game.run.map;
  const open = options.includes(node.id);
  const { x, y } = spot(node, rows);
  const cls = ['ex-node', `is-${node.kind}`, open && 'is-open', path.includes(node.id) && 'is-past', node.id === at && 'is-at'].filter(Boolean).join(' ');
  return `<button class="${cls}" type="button" data-node="${node.id}" style="left:${x / 100}rem;top:calc(${PAD.top / 100}rem + (100% - ${(PAD.top + PAD.bottom) / 100}rem) * ${y / 100})" ${open ? '' : 'disabled'}
    aria-label="${NODE_NAMES[node.kind]}"><i>${icon(node.kind)}</i>${open ? `<b>${NODE_NAMES[node.kind]}</b>` : ''}</button>`;
}

async function go(button) {
  if (moving) return;
  moving = true;
  sound.play('place');
  button.classList.add('is-going');
  try {
    onMove(await act({ type: 'move', node: button.dataset.node }));
  } catch (error) {
    button.classList.remove('is-going');
    onMove(null, error);
  } finally {
    moving = false;
  }
}

/* ---------- 拖动：手指用浏览器自己的滚动，鼠标按住拖、滚轮横着走 ---------- */

let drag = null;
const onMap = () => stage.classList.contains('ex-map');
stage.addEventListener('click', (event) => {
  if (!onMap() || drag?.moved) return;
  const button = event.target.closest('.ex-node.is-open, .ex-boss.is-open');
  if (button) go(button);
  else if (event.target.closest('.ex-ahead')) stage.scrollTo({ left: stage.scrollWidth, behavior: 'smooth' });
});
stage.addEventListener('scroll', () => {
  if (onMap()) stage.classList.toggle('is-end', stage.scrollLeft > stage.scrollWidth - stage.clientWidth - 150 * field.unit);
}, { passive: true });
stage.addEventListener('pointerdown', (event) => {
  drag = onMap() && event.pointerType === 'mouse' && !event.button ? { x: pointOf(event).x, from: stage.scrollLeft, moved: false } : null;
});
window.addEventListener('pointermove', (event) => {
  if (!drag || !event.buttons) return;
  const gone = pointOf(event).x - drag.x;
  if (Math.abs(gone) > 6) drag.moved = true;
  if (drag.moved) stage.scrollLeft = drag.from - gone;
});
stage.addEventListener('wheel', (event) => {
  if (!onMap() || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  stage.scrollLeft += event.deltaY;
  event.preventDefault();
}, { passive: false });

/** 现在的位置停在左边三分之一，右边留给后面的路。 */
function settle(rows) {
  const { at, nodes } = game.run.map;
  const here = nodes.find((node) => node.id === at);
  stage.scrollLeft = here ? spot(here, rows).x * field.unit - stage.clientWidth * 0.26 : 0;
}

export function showMap(move) {
  onMove = move;
  drag = null;
  const { act: level, map } = game.run;
  const rows = rowsOf(map.nodes);
  const boss = bossOf(game.run);
  const bossNode = map.nodes.find((node) => node.kind === 'boss');
  const open = map.options.includes(bossNode.id);
  const here = map.nodes.find((node) => node.id === map.at);
  const left = rows - (here ? here.row : -1);
  const width = PAD.left + rows * STEP + PAD.right;
  stage.className = 'pl-stage ex-map is-fresh';
  stage.dataset.act = level;
  stage.innerHTML = `<div class="ex-route" style="width:${width / 100}rem">
      <svg viewBox="0 0 ${width} 100" preserveAspectRatio="none" aria-hidden="true">${edgesHtml(map.nodes, rows)}</svg>
      ${map.nodes.filter((node) => node !== bossNode).map((node) => nodeHtml(node, rows)).join('')}
    </div>
    <button class="ex-boss${open ? ' is-open' : ''}" type="button" data-node="${bossNode.id}" ${open ? '' : 'disabled'}>
      <img src="${bossArt(boss)}" alt=""><span><small class="pl-stamp">首领</small><b>${boss.name}</b></span>
    </button>
    <button class="ex-ahead" type="button"><small>还有 ${left} 步</small><b>${boss.name}</b>${icon('chevron')}</button>`;
  settle(rows);
}
