// 选分队：一局的第一屏。深色的大卡片横着排开，点一张提亮放大，再按下面的确认。局内顶栏的分队图标和任务进度也在这里画。
import { esc, openSheet, sound, toast } from '../../play/shell.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { game } from './store.js?v=20261230-87';
import { faceTile } from './tiles.js?v=20261230-87';
import { artImage, bust } from './art.js?v=20261230-87';

const stage = document.querySelector('#stage');
const foot = document.querySelector('#go');
let send = () => undefined;
let chosen = '';

/** 图案是透明底的浅色线条，叠两层做出发光；图没取到时用旗子代替。 */
export const bandMark = ({ id }) => `<i class="ex-band-mark">${artImage('bands', id)}${icon('flag')}</i>`;

/** 锁着的写条件和做到哪了；只有任务的分队没有别的效果，直接写任务。 */
function cardText({ locked, unlock, text, task }) {
  if (locked) return `${icon('lock')}${esc(unlock.text)}<em>${unlock.n ?? 0} / ${unlock.need}</em>`;
  return `${text ? esc(text) : ''}${task ? `<strong>${taskLine(task)}</strong>` : ''}`;
}

const taskLine = ({ text, steps }) => `任务：${esc(text)}，得${esc(steps[0].reward)}`;

/** 队里几位对口。 */
function fitHtml({ suits, locked }) {
  const fit = game.run.squad.filter(({ profession }) => suits.includes(profession));
  return fit.length && !locked ? `<span class="ex-band-fit">${fit.map(({ key }) => `<img src="${bust(key)}" alt="">`).join('')}</span>` : '';
}

const cardHtml = (band) => `<button type="button" class="${band.id === chosen ? 'is-on' : ''}${band.locked ? ' is-locked' : ''}" data-band-id="${band.id}">
  ${bandMark(band)}${fitHtml(band)}<b>${esc(band.name)}</b><hr><p>${cardText(band)}</p></button>`;

function paintFoot() {
  const band = game.run.bands.find(({ id }) => id === chosen);
  foot.innerHTML = `<button class="btn foil" type="button" data-band-ok ${band ? '' : 'disabled'}>${band ? `带${esc(band.name)}` : '选一支分队'}</button>`;
}

stage.addEventListener('click', (event) => {
  const node = event.target.closest('[data-band-id]');
  if (!node || !stage.classList.contains('ex-bands')) return;
  const band = game.run.bands.find(({ id }) => id === node.dataset.bandId);
  if (band.locked) {
    toast(`${band.unlock.text}后解锁`);
    return;
  }
  chosen = band.id;
  sound.play('flip');
  for (const card of stage.querySelectorAll('[data-band-id]')) card.classList.toggle('is-on', card === node);
  node.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  paintFoot();
});
foot.addEventListener('click', (event) => {
  if (event.target.closest('[data-band-ok]') && chosen) send({ type: 'choose_band', id: chosen }, 'win');
});

export function showBands(act) {
  send = act;
  chosen = '';
  const { bands } = game.run;
  stage.className = 'pl-stage ex-bands is-fresh';
  stage.innerHTML = `<h1>选择分队</h1><div class="ex-band-row">${bands.map(cardHtml).join('')}</div>`;
  stage.querySelector('.ex-band-row').scrollLeft = 0;
  foot.hidden = false;
  paintFoot();
}

/** 顶栏上的分队：图标加任务进度，没有任务的只有图标。 */
export const bandChip = (band) => (band
  ? `<button class="ex-hud-band" type="button" data-hud="band" data-band aria-label="${esc(band.name)}">${bandMark(band)}${band.task ? '<b data-n="task"></b>' : ''}</button>` : '');

/** 任务做到哪了；全做完了打个勾。 */
export const taskCount = ({ task } = {}) => (task ? (task.active === false && '✓') || `${task.n}/${task.need}` : '');

export function showBand(band) {
  const { task, text, line, name } = band;
  const state = task && (task.active === false ? '全部完成' : `${task.n} / ${task.need} · 下一件：${task.reward}`);
  openSheet({
    title: name,
    body: `<div class="ex-relic-big">${bandMark(band)}<p>${esc(text || line)}</p></div>
      ${task ? `<p class="ex-band-task"><b>${esc(task.text)}</b><span>${esc(state)}</span></p>` : ''}`,
  });
}

/** 战斗里任务往前走了一步：顶栏上的数字先变，跳一下。 */
export function bandStep({ n, need }) {
  const node = document.querySelector('.ex-hud-band [data-n]');
  if (!node) return;
  node.textContent = `${n}/${need}`;
  node.animate({ transform: ['scale(1.6)', 'none'] }, 420);
}

/** 做成一档：奖品从中间亮出来，再飞进顶栏。 */
export function bandReward({ item }) {
  const band = game.run?.band;
  if (!band) return;
  const el = document.createElement('div');
  el.className = 'ex-band-prize';
  el.innerHTML = `<small>${esc(band.name)}</small>${faceTile(item, { cls: 'is-big' })}`;
  document.body.append(el);
  sound.play('win');
  setTimeout(() => el.remove(), 1900);
}
