// 规则：每条配一块小棋盘，循环演一遍。
import { jobIcon } from '../../play/icons.js?v=20261230-87';
import { esc, isStill, openSheet } from '../../play/shell.js?v=20261230-87';
import { store } from './data.js?v=20261230-87';
import { backHtml, dressPiece, pieceHtml } from './piece.js?v=20261230-87';

const AMIYA = 'char_002_amiya:1';
const CHEN = 'char_010_chen:1';
const TEXAS = 'char_102_texas:1';
const ANGEL = 'char_103_angel:1';
const W = 'char_113_cqbw:1';

/**
 * 每块棋盘三格宽。cells 是摆好的棋子 { 格子: [牌, 归属, 四边] }，put 是放下去的那枚 [格子, 牌, 四边]，
 * waves 是一批批翻面的格子，after 是放下后点数变了的棋子 { 格子: 四边 }。
 */
const DEMOS = {
  base: { cells: { 2: [TEXAS, 'foe', [6, 4, 7, 5]] }, put: [1, AMIYA, [5, 8, 3, 6]], waves: [[2]] },
  same: {
    rows: 2,
    cells: { 0: [W, 'foe', [5, 3, 6, 4]], 1: [TEXAS, 'foe', [4, 5, 6, 8]], 3: [CHEN, 'foe', [2, 7, 5, 4]] },
    put: [4, AMIYA, [6, 4, 3, 7]],
    waves: [[1, 3], [0]],
  },
  plus: {
    rows: 2,
    cells: { 1: [TEXAS, 'foe', [4, 5, 7, 3]], 3: [CHEN, 'foe', [6, 5, 3, 4]] },
    put: [4, AMIYA, [2, 6, 8, 4]],
    waves: [[1, 3]],
  },
  reverse: { cells: { 2: [CHEN, 'foe', [6, 4, 7, 8]] }, put: [1, AMIYA, [5, 3, 6, 6]], waves: [[2]] },
  ace: { cells: { 2: [CHEN, 'foe', [6, 4, 7, 10]] }, put: [1, W, [8, 1, 9, 6]], waves: [[2]] },
  echo: {
    tinted: true,
    cells: { 0: [TEXAS, 'me', [7, 5, 4, 6]] },
    put: [2, ANGEL, [9, 6, 5, 4]],
    after: { 0: [8, 6, 5, 7] },
    base: [8, 5, 4, 3],
  },
  terrain: { tinted: true, mark: [1, 'warrior'], cells: {}, put: [1, CHEN, [9, 5, 10, 6]], base: [8, 4, 9, 5] },
  hidden: { back: 1, cells: {}, put: [1, W, [8, 1, 9, 6]] },
};

function demoHtml(code) {
  const { rows = 1, cells, mark } = DEMOS[code];
  const tiles = Array.from({ length: rows * 3 }, (_, at) => {
    const ground = mark?.[0] === at ? `<span class="du-mark">${jobIcon(mark[1])}</span>` : '';
    const [key, side, edges] = cells[at] || [];
    return `<span class="du-tile-demo">${ground}${key ? pieceHtml(key, { side, edges }) : ''}</span>`;
  });
  return `<div class="du-demo${DEMOS[code].tinted ? ' is-tinted' : ''}" data-demo="${code}" aria-hidden="true">${tiles.join('')}</div>`;
}

/** 演示里的点数是随手编的，只有讲加成的那两块才上颜色。 */
function tint(node, edges, base) {
  for (const mark of node.querySelectorAll('.du-edge')) {
    const at = Number(mark.dataset.at);
    mark.classList.toggle('is-up', edges[at] > base[at]);
    mark.classList.toggle('is-down', edges[at] < base[at]);
  }
}

const turn = (node, change) => {
  if (isStill()) {
    change();
    return;
  }
  node.animate([{ transform: 'perspective(300px) none' }, { transform: 'perspective(300px) rotateY(90deg)' }], { duration: 170, easing: 'ease-in' }).finished
    .then(() => {
      change();
      node.animate([{ transform: 'perspective(300px) rotateY(-90deg)' }, { transform: 'perspective(300px) none' }], { duration: 220, easing: 'ease-out' });
    }).catch(() => undefined);
};

/** 把一块棋盘演一遍：摆好、放下、一批批翻。wait(毫秒) 在弹层关掉后不再往下走。 */
async function playDemo(box, wait) {
  const demo = DEMOS[box.dataset.demo];
  const [at, key, edges] = demo.put;
  const spot = box.children[at];
  if (demo.back) spot.insertAdjacentHTML('beforeend', backHtml('foe'));
  await wait(700);
  if (demo.back) {
    turn(spot.lastElementChild, () => {
      spot.lastElementChild.remove();
      spot.insertAdjacentHTML('beforeend', pieceHtml(key, { side: 'foe', edges }));
    });
    return;
  }

  spot.insertAdjacentHTML('beforeend', pieceHtml(key, { side: 'me', edges }));
  const piece = spot.lastElementChild;
  if (demo.base) tint(piece, edges, demo.base);
  if (!isStill()) {
    piece.animate([{ transform: 'translateY(-14px) scale(1.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
  }
  for (const [cell, next] of Object.entries(demo.after || {})) {
    const node = box.children[cell].lastElementChild;
    dressPiece(node, { side: 'me', edges: next });
    tint(node, next, demo.cells[cell][2]);
  }
  for (const wave of demo.waves || []) {
    await wait(480);
    for (const cell of wave) {
      const node = box.children[cell].lastElementChild;
      turn(node, () => dressPiece(node, { side: 'me', edges: demo.cells[cell][2] }));
    }
  }
}

const rowHtml = (code, name, text) => `<section class="du-lesson">${demoHtml(code)}<div><h3>${name}</h3><p>${esc(text)}</p></div></section>`;

/** 只在有键盘的电脑上显示，见 pages.css。 */
const KEYS = `<section class="du-lesson is-plain du-keys"><div><h3>键盘</h3>
  <p><kbd>1</kbd>–<kbd>5</kbd> 选牌，<kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> 选格，<kbd>回车</kbd> 落子</p></div></section>`;

/** onLesson 点了「练一局」时执行。 */
export function openManual(onLesson) {
  const { rules, tie } = store.table;
  let closed = false;
  const sheet = openSheet({
    title: '规则',
    wide: true,
    body: `${rowHtml('base', '翻面', '挨着的两条边比点数，大的把小的翻成自己的。A 是 10。')}
      <section class="du-lesson is-plain"><div><h3>胜负</h3><p>下满九格，棋子多的赢。${esc(tie)}</p></div></section>
      ${KEYS}${Object.entries(rules).map(([code, { name, text }]) => rowHtml(code, name, text)).join('')}`,
    foot: '<button class="btn" type="button" data-act="lesson">练一局</button>',
    actions: {
      lesson(button, self) {
        self.close();
        onLesson();
      },
    },
    onClose() {
      closed = true;
    },
  });

  const wait = (ms) => new Promise((resolve) => {
    setTimeout(() => {
      if (!closed) resolve();
    }, ms);
  });
  for (const box of sheet.body.querySelectorAll('[data-demo]')) {
    for (const [cell, [, , edges]] of Object.entries(DEMOS[box.dataset.demo].cells)) tint(box.children[cell].lastElementChild, edges, edges);
    const loop = async () => {
      const start = box.innerHTML;
      for (;;) {
        await playDemo(box, wait);
        if (isStill()) return;
        await wait(2600);
        box.innerHTML = start;
      }
    };
    loop();
  }
}
