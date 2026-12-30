// 对局画面的骨架和静态部分：双方信息、手牌、棋盘、比分条。只管照着局面画，动画在 table-motion.js，操作在 match.js。
import { JOBS, jobIcon } from '../../play/icons.js?v=20261230-87';
import { esc, icon } from '../../play/shell.js?v=20261230-87';
import { bust, info, store } from './data.js?v=20261230-87';
import { backHtml, dressPiece, pieceHtml } from './piece.js?v=20261230-87';

const CELL_NAMES = ['左上', '中上', '右上', '左中', '正中', '右中', '左下', '中下', '右下'];

function handHtml(view, side) {
  const cards = side === 'me' ? view.hand : view.foe_hand;
  return Array.from({ length: 5 }, (_, slot) => {
    const card = cards.find((one) => one.slot === slot);
    if (!card) return `<div class="du-slot" data-slot="${slot}"></div>`;
    if (!card.key) return `<div class="du-slot" data-slot="${slot}">${backHtml('foe')}</div>`;
    const more = card.covered ? '<i class="du-veil">暗</i>' : '';
    const piece = pieceHtml(card.key, { side, more, tag: side === 'me' ? 'button' : 'span', attrs: side === 'me' ? 'type="button"' : '' });
    return `<div class="du-slot" data-slot="${slot}">${piece}</div>`;
  }).join('');
}

const cellHtml = (view, cell) => {
  const mark = view.terrain[cell];
  const ground = mark ? `<span class="du-mark">${jobIcon(mark)}<small>${JOBS[mark]}</small></span>` : '';
  const piece = view.board[cell];
  return `<button class="du-cell" type="button" data-cell="${cell}" aria-label="${CELL_NAMES[cell]}">${ground}${
    piece ? pieceHtml(piece.key, { side: piece.side, edges: piece.edges }) : ''}</button>`;
};

/** 对手头像：真人传过头像就用头像，其他用门面牌的半身像。 */
export function foeFace({ avatar, key }) {
  if (/^[\w-]{8,64}$/.test(avatar || '')) {
    return `<span class="pl-row-art is-photo"><img src="../api/avatar/${avatar}" alt="" draggable="false"></span>`;
  }
  return `<span class="pl-row-art"><img src="${bust(key)}" alt="" draggable="false"></span>`;
}

export const ruleTags = (rules) => rules.map((code) => `<i class="pl-tag">${store.table.rules[code].name}</i>`).join('');

/** 整个对局画面。practice 是引导里的练习局，没有认输，只有跳过。 */
export function tableHtml(view, { practice = false } = {}) {
  const { foe, rules } = view;
  const quit = practice
    ? '<button class="btn small" type="button" data-do="skip">跳过</button>'
    : `<button class="pl-top-btn" type="button" data-do="forfeit" aria-label="认输">${icon('flag')}</button>`;
  return `<header class="du-foe">
      <button class="pl-top-btn du-leave" type="button" data-do="leave" aria-label="返回">${icon('back')}</button>
      ${foeFace(foe)}
      <span class="du-foe-copy"><b>${esc(foe.name)}</b><small>${esc(foe.line || (foe.points ? `积分 ${foe.points}` : ''))}</small></span>
      ${rules.length ? `<button class="du-rules" type="button" data-do="rules" data-sfx="tap" aria-label="本局规约">${ruleTags(rules)}</button>` : ''}
      ${quit}
    </header>
    <div class="du-hand is-foe" aria-label="对手的牌">${handHtml(view, 'foe')}</div>
    <div class="du-score">
      <b class="du-count is-me" aria-label="我方">${view.score.me}</b>
      <div class="du-tug"><i class="du-tug-me"></i><i class="du-tug-foe"></i><span class="du-tie"></span></div>
      <b class="du-count is-foe" aria-label="对方">${view.score.foe}</b>
    </div>
    <div class="du-arena"><div class="du-board">${view.board.map((_, cell) => cellHtml(view, cell)).join('')}<div class="du-shout" role="status"></div></div></div>
    <p class="du-prompt" role="status"></p>
    <div class="du-hand is-mine" aria-label="我的牌">${handHtml(view, 'me')}</div>`;
}

/** 比分条、比分数字和同分归谁。 */
export function paintScore(root, { score, tie }) {
  root.querySelector('.du-tug-me').style.transform = `scaleX(${score.me / 10})`;
  root.querySelector('.du-count.is-me').textContent = score.me;
  root.querySelector('.du-count.is-foe').textContent = score.foe;
  const mark = root.querySelector('.du-tie');
  mark.textContent = tie === 'me' ? '同分你赢' : '同分你输';
  mark.dataset.side = tie;
}

/** 轮到谁、现在该做什么。tone 是 me、foe、wait；action 是要不要带重试按钮。 */
export function paintPrompt(root, text, tone = '', action = '') {
  const node = root.querySelector('.du-prompt');
  node.innerHTML = `<span>${esc(text)}</span>${action}`;
  node.dataset.tone = tone;
  root.dataset.turn = tone;
}

/** 按局面校准：缺的补、多的删、不一样的改。画面已经对上时什么都不动。 */
export function syncTable(root, view) {
  for (const cell of root.querySelectorAll('.du-cell')) {
    const piece = view.board[Number(cell.dataset.cell)];
    const node = cell.querySelector('.du-piece:not(.is-ghost)');
    if (!piece) node?.remove();
    else if (node?.dataset.key !== piece.key) {
      node?.remove();
      cell.insertAdjacentHTML('beforeend', pieceHtml(piece.key, piece));
    } else dressPiece(node, piece);
  }
  for (const [side, cards] of [['is-mine', view.hand], ['is-foe', view.foe_hand]]) {
    const hand = root.querySelector(`.du-hand.${side}`);
    const shown = [...hand.querySelectorAll('.du-slot')].filter((slot) => slot.firstElementChild).map((slot) => slot.dataset.slot).join();
    if (shown !== cards.map(({ slot }) => slot).join()) hand.innerHTML = handHtml(view, side === 'is-mine' ? 'me' : 'foe');
  }
  paintScore(root, view);
}

/** 先把这局要用的图取好，翻开暗手、落子时不闪。 */
export function warmArt(view) {
  const keys = [...view.hand, ...view.foe_hand, ...view.board].filter((one) => one?.key && info(one.key)).map(({ key }) => key);
  for (const key of keys) new Image().src = bust(key);
}
