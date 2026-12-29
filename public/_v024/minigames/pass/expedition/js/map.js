// 路线图：从下往上走，走过的连成实线，能走的在呼吸，首领在最上面。
import { sound, toast } from '../../play/shell.js?v=20261229-85';
import { BOSSES, figure } from './art.js?v=20261229-85';
import { icon } from './icons.js?v=20261229-85';
import { act, game } from './store.js?v=20261229-85';

const stage = document.querySelector('#stage');
export const NODE_NAMES = { battle: '作战', elite: '强敌', event: '际遇', shop: '行商', rest: '休整', boss: '首领' };
export const ACT_NAMES = ['第一层', '第二层', '第三层'];
const ROWS = 7;
/** 每排的间距和上下留白，和 map.css 的节点大小配套。 */
const GAP = 84;
const EDGE = 46;
let onMove = () => undefined;
let moving = false;

/** 节点位置稍微错开一点，不排成死板的格子；同一个节点每次都落在同一处。 */
/** 这一层的路偏向哪边就往回挪，让整张图居中。 */
function shift() {
  const cols = game.run.map.nodes.filter((node) => node.id !== 'boss').map((node) => node.col);
  return 40 - (Math.min(...cols) + Math.max(...cols)) * 10;
}

function spot({ id, row, col }) {
  if (id === 'boss') return { x: 50, y: 0 };
  const seed = (row * 7 + col * 13 + game.run.act * 5) % 9;
  return { x: 10 + shift() + col * 20 + (seed - 4) * 0.7, y: (ROWS - row) * GAP - EDGE + 10 + ((seed * 5) % 9) - 4 };
}

function edgesHtml(nodes, path) {
  const walked = new Set(path.slice(1).map((id, index) => `${path[index]}>${id}`));
  const { at, options } = game.run.map;
  const byId = new Map(nodes.map((node) => [node.id, node]));
  return nodes.flatMap((node) => node.next.map((next) => {
    const [from, to] = [spot(node), spot(byId.get(next))];
    const key = `${node.id}>${next}`;
    const cls = [walked.has(key) && 'is-walked', node.id === at && options.includes(next) && 'is-open'].filter(Boolean).join(' ');
    const mid = (from.y + to.y) / 2;
    return `<path class="${cls}" d="M${from.x} ${from.y}C${from.x} ${mid} ${to.x} ${mid} ${to.x} ${to.y}" vector-effect="non-scaling-stroke"/>`;
  })).join('');
}

function nodeHtml(node) {
  const { path, options, at } = game.run.map;
  const open = options.includes(node.id);
  const { x, y } = spot(node);
  const cls = ['ex-node', `is-${node.kind}`, open && 'is-open', path.includes(node.id) && 'is-past', node.id === at && 'is-at'].filter(Boolean).join(' ');
  return `<button class="${cls}" type="button" data-node="${node.id}" style="left:${x}%;top:${y}px" ${open ? '' : 'disabled'}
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

stage.addEventListener('click', (event) => {
  const button = event.target.closest('.ex-node.is-open, .ex-boss.is-open');
  if (button) go(button);
});

/** 当前位置滚到偏下的地方，往上能看见接下来的路。 */
function settle() {
  const { at, options } = game.run.map;
  const node = stage.querySelector(`[data-node="${options[0] || at}"]`);
  if (!node || node.classList.contains('ex-boss')) {
    stage.scrollTop = 0;
    return;
  }
  const box = node.getBoundingClientRect();
  stage.scrollTop += box.top - stage.getBoundingClientRect().top - stage.clientHeight * 0.62;
}

export function showMap(move) {
  onMove = move;
  const { act: level, map } = game.run;
  const boss = BOSSES[level - 1];
  const bossOpen = map.options.includes('boss');
  const nodes = map.nodes.filter((node) => node.id !== 'boss');
  stage.className = 'pl-stage ex-map is-fresh';
  stage.innerHTML = `<div class="ex-trail">
    <button class="ex-boss${bossOpen ? ' is-open' : ''}" type="button" data-node="boss" ${bossOpen ? '' : 'disabled'}>
      <img src="${figure(boss.key)}" alt="">
      <span><small class="pl-stamp">${ACT_NAMES[level - 1]} · 首领</small><b>${boss.name}</b></span>
    </button>
    <div class="ex-route" style="height:${ROWS * GAP + 6}px">
      <svg viewBox="0 0 100 ${ROWS * GAP + 6}" preserveAspectRatio="none" aria-hidden="true">${edgesHtml(map.nodes, map.path)}</svg>
      ${nodes.map(nodeHtml).join('')}
    </div>
  </div>`;
  settle();
}

/** 出错时统一的提示。 */
export const report = (error) => error.status !== 401 && toast(error.message, 'bad');
