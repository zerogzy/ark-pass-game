// 九宫对弈的入口：四个页面的切换，进来时取数据，第一次来先走引导。
import { createTabs, esc, icon, onShow, toast } from '../../play/shell.js?v=20261230-88';
import { arenaPage } from './arena.js?v=20261230-88';
import { loadHome, recall, store } from './data.js?v=20261230-88';
import { deckPage } from './deck.js?v=20261230-88';
import { homePage } from './home.js?v=20261230-88';
import { openLesson } from './lesson.js?v=20261230-88';
import { openManual } from './manual.js?v=20261230-88';
import { inMatch } from './match.js?v=20261230-88';
import { rankPage } from './rank.js?v=20261230-88';
import { keeperFoe, nav, openVersus } from './versus.js?v=20261230-88';

const PAGES = { home: homePage, arena: arenaPage, deck: deckPage, rank: rankPage };
const TABS = [['home', 'grid', '对局'], ['arena', 'flag', '擂台'], ['deck', 'cards', '牌组'], ['rank', 'users', '榜单']];

const stage = document.querySelector('#stage');
const tabs = document.querySelector('.pl-tabs');
tabs.insertAdjacentHTML('beforeend', TABS.map(([name, glyph, label]) => (
  `<button class="pl-tab" type="button" data-tab="${name}">${icon(glyph)}<span>${label}</span></button>`)).join(''));
let current = 'home';

/** fresh 为真时回到顶上、播入场；只是刷新内容时原地换。 */
function paint(fresh) {
  if (!store.home) return;
  const top = stage.scrollTop;
  stage.classList.remove('is-fresh');
  stage.dataset.page = current;
  stage.innerHTML = PAGES[current].html();
  if (fresh) {
    stage.scrollTop = 0;
    stage.getBoundingClientRect(); // 让浏览器先认下没有动画的样子，入场才会重新播
    stage.classList.add('is-fresh');
  }
  PAGES[current].mount?.(stage);
  if (!fresh) stage.scrollTop = top;
}

function go(name) {
  const fresh = name !== current;
  current = name;
  setTab(name);
  paint(fresh);
}
const setTab = createTabs(tabs, go);
setTab(current);

function showProblem(error) {
  stage.innerHTML = `<section class="pl-panel pl-empty">${icon('refresh')}<b>${esc(error.message)}</b>
    <button class="btn primary" type="button" data-do="reload">重试</button></section>`;
}

/** 重取大厅。画面没变就不重画，免得正在看的页面闪一下。 */
async function refresh() {
  const before = JSON.stringify({ ...store.home, now: 0, balance: 0 });
  try {
    await loadHome();
  } catch (error) {
    if (error.status === undefined) console.error(error);
    if (error.status === 401) return;
    if (store.home) toast(error.message, 'bad');
    else showProblem(error);
    return;
  }
  if (!inMatch() && JSON.stringify({ ...store.home, now: 0, balance: 0 }) !== before) paint(before === '{"now":0,"balance":0}');
}

function lesson() {
  openLesson((learned) => {
    const [chapter] = store.home.chapters;
    if (learned && !chapter.keepers[0].cleared) openVersus(keeperFoe(chapter.keepers[0], chapter));
  });
}

nav.go = go;
nav.refresh = refresh;

stage.addEventListener('click', (event) => {
  const button = event.target.closest('[data-do]');
  if (!button || button.disabled) return;
  if (button.dataset.do === 'reload') refresh();
  else PAGES[current].actions[button.dataset.do]?.(button, go);
});
document.querySelector('[data-manual]').addEventListener('click', () => store.table && openManual(lesson));

onShow(async () => {
  await refresh();
  const { home } = store;
  const newcomer = home && !home.active && !home.stats.wins && !home.stats.losses;
  if (newcomer && !recall('lesson', false) && !inMatch()) lesson();
});
