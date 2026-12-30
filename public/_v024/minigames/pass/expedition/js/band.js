// 选分队：一局的第一屏。深色的大卡片横着排开，点一张提亮放大，再按下面的确认。局内顶栏的分队图标和任务进度也在这里画。
import { esc, openSheet, sound, toast } from '../../play/shell.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { game } from './store.js?v=20261230-87';
import { artImage } from './art.js?v=20261230-87';

const stage = document.querySelector('#stage');
const foot = document.querySelector('#go');
let send = () => undefined;
let chosen = '';

/** 图案是透明底的浅色线条，叠两层做出发光；图没取到时用旗子代替。 */
export const bandMark = ({ id }) => `<i class="ex-band-mark">${artImage('bands', id)}${icon('flag')}</i>`;

const cardHtml = (band) => `<button type="button" class="${band.id === chosen ? 'is-on' : ''}${band.locked ? ' is-locked' : ''}" data-band-id="${band.id}">
  ${bandMark(band)}<b>${esc(band.name)}</b><hr><span>${band.locked ? `${icon('lock')}${esc(band.locked)}` : esc(band.text)}</span></button>`;

function paintFoot() {
  const band = game.run.bands.find(({ id }) => id === chosen);
  foot.innerHTML = `<button class="btn foil" type="button" data-band-ok ${band ? '' : 'disabled'}>${band ? `带${esc(band.name)}` : '选一支分队'}</button>`;
}

stage.addEventListener('click', (event) => {
  const node = event.target.closest('[data-band-id]');
  if (!node || !stage.classList.contains('ex-bands')) return;
  const band = game.run.bands.find(({ id }) => id === node.dataset.bandId);
  if (band.locked) {
    toast(band.locked);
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
export const bandChip = (band) => (band?.name
  ? `<button class="ex-hud-band" type="button" data-hud="band" data-band aria-label="${esc(band.name)}">${bandMark(band)}${band.task ? '<b data-n="task"></b>' : ''}</button>` : '');

export function showBand(band) {
  const { task } = band;
  const progress = task ? `<p class="ex-band-task"><b>${esc(task.text)}</b><span>${task.n} / ${task.max}</span></p>` : '';
  openSheet({ title: band.name, body: `<div class="ex-relic-big">${bandMark(band)}<p>${esc(band.text)}</p></div>${progress}` });
}
