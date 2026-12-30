// 榜单页：前 50 名，自己固定在最下面。
import { api, esc, icon } from '../../play/shell.js?v=20261230-89';

let board = null;
let stage = null;

/** 头像：传过图就用图，没有就用名字的第一个字。 */
function faceOf({ name, avatar }) {
  if (/^[\w-]{8,64}$/.test(avatar || '')) return `<span class="pl-row-art is-photo"><img src="../api/avatar/${avatar}" alt="" loading="lazy"></span>`;
  return `<span class="pl-row-art is-glyph">${esc([...name.replace(/^PASS-/, '')][0] || '')}</span>`;
}

const rowHtml = (row) => `<div class="pl-row${row.me ? ' is-me' : ''}">
    <span class="pl-row-no${row.rank <= 3 ? ' is-top' : ''}">${row.rank}</span>${faceOf(row)}
    <span class="pl-row-copy"><b>${esc(row.name)}</b><small>${row.wins} 胜 ${row.games - row.wins} 负</small></span>
    <b class="du-score-no">${row.points}</b>
  </div>`;

const mineHtml = ({ rank, points, wins, games }) => `<div class="du-mine">
    <span class="pl-row-no">${rank ?? '—'}</span>
    <span class="pl-row-copy"><b>我</b><small>${games ? `${wins} 胜 ${games - wins} 负` : '本周还没上擂台'}</small></span>
    <b class="du-score-no">${points}</b>
  </div>`;

function paint() {
  if (!stage?.querySelector('.du-ranks')) return;
  const { list, me } = board;
  stage.querySelector('.du-ranks').innerHTML = list.length
    ? `<div class="pl-rows">${list.map(rowHtml).join('')}</div>`
    : `<div class="pl-empty">${icon('flag')}<b>榜上还没有人</b><button class="btn primary" type="button" data-do="fight">去打擂台</button></div>`;
  stage.querySelector('.du-mine-box').innerHTML = mineHtml(me);
}

async function load() {
  try {
    board = await api('duel/rank', {}, { retry: true });
    paint();
  } catch (error) {
    const box = stage?.querySelector('.du-ranks');
    if (!board && box) {
      box.innerHTML = `<div class="pl-empty">${icon('refresh')}<b>${esc(error.message)}</b><button class="btn" type="button" data-do="retry">重试</button></div>`;
    }
  }
}

export const rankPage = {
  html: () => `<section class="pl-panel du-rank"><div class="pl-panel-head"><h2>本周榜单</h2><span>前 50 名</span></div>
      <div class="du-ranks">${'<div class="pl-skel is-row"></div>'.repeat(6)}</div></section>
    <div class="du-mine-box"></div>`,

  mount(node) {
    stage = node;
    if (board) paint();
    load();
  },

  actions: {
    retry: load,
    fight: (button, go) => go('arena'),
  },
};
