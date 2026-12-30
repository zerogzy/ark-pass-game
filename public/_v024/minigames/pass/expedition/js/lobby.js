// 大厅：海报上一个大按钮（出发或继续），底下选深度、看队伍、看本周成绩。
import { esc, run as guard, toast } from '../../play/shell.js?v=20261230-89';
import { bust } from './art.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { game, getGuide, startRun } from './store.js?v=20261230-89';
import { getRoster, savedSquad, SIZE } from './roster.js?v=20261230-89';

const stage = document.querySelector('#stage');
let depth = 0;
let squad = [];
let texts = [];

const poster = () => {
  const { run, progress, daily, outdated } = game;
  const line = run ? `第 ${run.act} 层 · 生命 ${run.hp} / ${run.max_hp}` : (outdated && '规则换新，上一局作废，深度和成绩都在') || '走到最深处';
  return `<section class="ex-poster">
    <div class="ex-poster-cast"><img src="../media/play/expedition.webp?v=20261230-89" alt="" fetchpriority="high"></div>
    <div class="ex-poster-copy">
      <span class="pl-stamp">${run ? `深度 ${run.depth} · 进行中` : `深度 ${depth}`}</span>
      <h1>残响远征</h1>
      <p>${line}</p>
      <button class="btn foil" type="button" data-go="${run ? 'continue' : 'start'}">${run ? '继续' : '出发'}</button>
    </div>
    <div class="pl-poster-foot">
      <span><small>本周最好</small><b>${progress.week_score || '—'}</b></span>
      <span>${daily.used < daily.limit ? `<small>今日奖励</small><b>已领 ${daily.used} / ${daily.limit}</b>` : '<b>今日已领完</b>'}</span>
      <span><small>通关</small><b>${progress.wins}</b></span>
    </div>
  </section>`;
};

const depthButtons = () => Array.from({ length: game.progress.depth_max }, (_, index) => {
  const n = index + 1;
  const locked = n > game.progress.depth_unlocked;
  const cls = [n === depth && 'is-on', locked && 'is-locked', game.weekCleared.includes(n) && 'is-done'].filter(Boolean).join(' ');
  return `<button class="${cls}" type="button" data-depth="${n}" aria-pressed="${n === depth}">${locked ? icon('lock') : `<b>${n}</b>`}</button>`;
}).join('');

/** 这一级深度的说明：没解锁写条件，解锁了写它加的限制。 */
function depthLine(n) {
  if (n > game.progress.depth_unlocked) return `打通深度 ${n - 1} 解锁`;
  return texts[n - 1] || ' ';
}

const depthPanel = () => `<section class="pl-panel ex-depth">
  <div class="pl-panel-head"><h2>深度</h2><span>${game.weekCleared.includes(depth) ? '本周首通已领' : '本周首通 +150 缘元'}</span></div>
  <div class="ex-depth-row">${depthButtons()}</div>
  <p class="ex-depth-text">${depth > 1 ? '<small>新增</small>' : ''}<b>${esc(depthLine(depth))}</b></p>
</section>`;

/** 进行中的这一局带的是谁。 */
const runPanel = () => `<section class="pl-panel ex-team">
  <div class="pl-panel-head"><h2>队伍</h2><span>${game.run.deck.length} 张牌 · ${game.run.relics.length} 件收藏品</span></div>
  <div class="ex-team-row">${game.run.squad.map((member) => (
    `<span><i><img src="${bust(member.key)}" alt=""></i><b>${esc(member.name)}</b></span>`
  )).join('')}</div>
</section>`;

const squadPanel = () => `<section class="pl-panel ex-team">
  <div class="pl-panel-head"><h2>队伍</h2><button class="btn small" type="button" data-go="squad">选人</button></div>
  <button class="ex-team-row" type="button" data-go="squad" aria-label="选人">${Array.from({ length: SIZE }, (_, index) => (
    squad[index]
      ? `<span><i><img src="${bust(squad[index].key)}" alt=""></i><b>${esc(squad[index].name)}</b></span>`
      : `<span class="is-empty"><i>${icon('plus')}</i><b>空位</b></span>`
  )).join('')}</button>
</section>`;

let onGo = () => undefined;

function paint(fresh) {
  stage.className = `pl-stage ex-lobby${fresh ? ' is-fresh' : ''}`;
  stage.innerHTML = poster() + (game.run ? runPanel() : `<div class="pl-cols">${depthPanel()}${squadPanel()}</div>`);
  if (fresh) stage.scrollTop = 0;
}

/** 选深度只改这一块，海报上的字跟着换。 */
function pickDepth(n) {
  if (n > game.progress.depth_unlocked) {
    toast(depthLine(n));
    return;
  }
  depth = n;
  stage.querySelector('.ex-depth').outerHTML = depthPanel();
  stage.querySelector('.ex-poster .pl-stamp').textContent = `深度 ${depth}`;
}

async function start(button) {
  if (!squad.length) {
    onGo('squad');
    return;
  }
  const run = await guard(button, () => startRun(depth, squad.map((member) => member.key)));
  if (run) onGo('run');
}

stage.addEventListener('click', (event) => {
  if (!stage.classList.contains('ex-lobby')) return;
  const button = event.target.closest('[data-go], [data-depth]');
  if (!button) return;
  if (button.dataset.depth) pickDepth(Number(button.dataset.depth));
  else if (button.dataset.go === 'start') start(button);
  else onGo(button.dataset.go === 'continue' ? 'run' : button.dataset.go);
});

/** 现在选的深度，编队页出发时也用它。 */
export const currentDepth = () => depth;

export function showLobby(go, { fresh = true } = {}) {
  onGo = go;
  if (!depth || depth > game.progress.depth_unlocked) depth = game.progress.depth_unlocked;
  paint(fresh);
  if (game.run) return;
  Promise.all([getRoster(), getGuide()]).then(([roster, { depths }]) => {
    squad = savedSquad(roster);
    texts = depths.map((item) => item.text);
    if (!stage.classList.contains('ex-lobby') || game.run) return;
    stage.querySelector('.ex-depth').outerHTML = depthPanel();
    stage.querySelector('.ex-team').outerHTML = squadPanel();
  }).catch((error) => toast(error.message, 'bad'));
}
