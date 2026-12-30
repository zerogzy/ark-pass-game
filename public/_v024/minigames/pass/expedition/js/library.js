// 图录和榜单两个分页。
import { api, esc, openSheet, run as guard } from '../../play/shell.js?v=20261230-87';
import { avatarHtml } from '../../avatar.js?v=20261230-87';
import { faceOf } from './art.js?v=20261230-87';
import { cardHtml } from './card.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { getRoster } from './roster.js?v=20261230-87';
import { getGuide } from './store.js?v=20261230-87';
import { relicMark, zoomCard } from './views.js?v=20261230-87';

const stage = document.querySelector('#stage');
const FOE_KIND = { normal: '残响', elite: '强敌', boss: '首领' };
const TABS = [['cards', '牌'], ['relics', '收藏品'], ['enemies', '敌人']];
/** 每一类再分几段：牌看是谁的，收藏品看是哪个流派、是不是首领给的，敌人看强弱。 */
const GROUP = {
  cards: ({ op, link }) => names.get(op) || (op || link ? '联动' : '通用'),
  relics: ({ boss }, index) => (boss ? '首领级' : schools[index] || '其他'),
  enemies: ({ kind }) => FOE_KIND[kind],
};
/** 干员代号对应的名字，画牌的时候要用。 */
const names = new Map();
/** 每件收藏品是哪个流派，和图录同一个顺序；没见过的也能归到段里。 */
let schools = [];
let book = null;
let tab = 'cards';

const DRAW = {
  cards: (card, index) => (card.seen
    ? cardHtml(card, { tag: 'button', attrs: `data-look="${index}"` })
    : `<div class="ex-card is-unknown is-${card.kind}">${icon('event')}</div>`),
  relics: (relic, index) => (relic.seen
    ? `<button class="ex-piece" type="button" data-look="${index}">${relicMark(relic)}<b>${esc(relic.name)}</b></button>`
    : `<div class="ex-piece is-unknown"><i class="ex-relic">${icon('event')}</i></div>`),
  enemies: (foe, index) => (foe.seen
    ? `<button class="ex-piece is-foe" type="button" data-look="${index}"><span><img src="${faceOf(foe)}" alt="" loading="lazy"></span><b>${esc(foe.name)}</b></button>`
    : `<div class="ex-piece is-foe is-unknown"><span>${icon('event')}</span></div>`),
};
const LOOK = {
  cards: zoomCard,
  relics: (relic) => openSheet({ title: relic.name, body: `<div class="ex-relic-big">${relicMark(relic)}<p>${esc(relic.text)}</p></div>` }),
  enemies: (foe) => openSheet({
    title: foe.name,
    note: FOE_KIND[foe.kind],
    body: `<div class="ex-foe-big"><img src="${faceOf(foe)}" alt=""><div>${foe.moves.map((name) => `<span class="pl-tag">${esc(name)}</span>`).join('')}</div></div>`,
  }),
};

function paintBook() {
  const list = book[tab];
  const seen = list.filter((item) => item.seen).length;
  stage.querySelector('.ex-seg').innerHTML = TABS.map(([id, name]) => (
    `<button class="${id === tab ? 'is-on' : ''}" type="button" data-book="${id}">${name}</button>`)).join('') + `<b>${seen} / ${list.length}</b>`;
  const shelf = stage.querySelector('.ex-shelf');
  shelf.className = `ex-shelf is-${tab}`;
  const groups = Map.groupBy(list.map((item, index) => ({ item, index })), ({ item, index }) => GROUP[tab](item, index));
  shelf.innerHTML = [...groups].map(([name, items]) => {
    const got = items.filter(({ item }) => item.seen).length;
    items.sort((a, b) => b.item.seen - a.item.seen);
    return `<section><h2>${name}<small>${got} / ${items.length}</small></h2>
      <div>${items.map(({ item, index }) => DRAW[tab](item, index)).join('')}</div></section>`;
  }).join('');
}

stage.addEventListener('click', (event) => {
  if (!stage.classList.contains('ex-codex') || !book) return;
  const pick = event.target.closest('[data-book]');
  const look = event.target.closest('[data-look]');
  if (pick) {
    tab = pick.dataset.book;
    paintBook();
  } else if (look) LOOK[tab](book[tab][look.dataset.look]);
});

const failed = (retry) => {
  stage.innerHTML = `<div class="pl-empty">${icon('route')}<b>没有取到</b><button class="btn small" type="button">再试一次</button></div>`;
  stage.querySelector('.btn').onclick = retry;
};

export async function showCodex() {
  stage.className = 'pl-stage ex-codex is-fresh';
  stage.scrollTop = 0;
  stage.innerHTML = '<div class="ex-seg"></div><div class="ex-shelf"></div>';
  if (book) paintBook();
  const [next, roster, guide] = await Promise.all([guard(null, () => api('expedition/codex')), getRoster(), getGuide()]);
  const tags = new Map(guide.relic_tags.map(({ id, name }) => [id, name]));
  schools = guide.relics.map(({ tag }) => tags.get(tag));
  for (const { code, name } of roster) names.set(code, name);
  if (!stage.classList.contains('ex-codex')) return;
  if (next) {
    book = next;
    paintBook();
  } else if (!book) failed(showCodex);
}

const rankRow = (row) => `<div class="pl-row${row.me ? ' is-me' : ''}"><span class="pl-row-no">${row.rank}</span>
  ${avatarHtml(row).replace('./api/', '../api/')}<span class="pl-row-copy"><b>${esc(row.label)}</b><small>深度 ${row.depth}</small></span>
  <b class="ex-count">${row.score}</b></div>`;

export async function showRank() {
  stage.className = 'pl-stage ex-rank is-fresh';
  stage.scrollTop = 0;
  stage.innerHTML = '<section class="pl-panel"><div class="pl-skel is-row"></div></section>';
  const rank = await guard(null, () => api('expedition/rank'));
  if (!stage.classList.contains('ex-rank')) return;
  if (!rank) {
    failed(showRank);
    return;
  }
  const { top, me } = rank;
  const below = me && !top.some((row) => row.me) ? `<div class="pl-rows ex-mine-rank">${rankRow(me)}</div>` : '';
  stage.innerHTML = `<section class="pl-panel"><div class="pl-panel-head"><h2>本周最高分</h2><span>周一清空</span></div>
    ${top.length ? `<div class="pl-rows">${top.map(rankRow).join('')}</div>${below}`
    : `<div class="pl-empty">${icon('trophy')}<b>榜上还没有人</b><span>走完一局就能上榜</span></div>`}</section>`;
}
