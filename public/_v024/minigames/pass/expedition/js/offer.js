// 三选一：左边是战果，右边三张大牌摆成一排，点一张选中。战利品和首领的收藏品都用它。
import { esc, openSheet, sound } from '../../play/shell.js?v=20261230-87';
import { cardHtml } from './card.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { clearMinis, showMinis } from './minis.js?v=20261230-87';
import { setHtml } from './scenes.js?v=20261230-87';
import { game } from './store.js?v=20261230-87';
import { chipMark, relicMark } from './views.js?v=20261230-87';

const stage = document.querySelector('#stage');
const foot = document.querySelector('#go');
let send = () => undefined;
let chosen = 0;

const TITLES = { battle: '作战胜利', elite: '强敌退散', boss: '首领倒下' };

function headHtml({ kind, supply, relic, chip }) {
  return `${setHtml({ id: `act${game.run.act}`, tone: '#86304f', title: TITLES[kind] })}<header class="ex-loot"><div>
    <span>${icon('supply')}<b>+${supply}</b></span>
    ${chip ? `<button type="button" data-chip>${chipMark(chip)}<b>${esc(chip.name)}</b></button>` : ''}
    ${relic ? `<button type="button" data-relic>${relicMark(relic)}<b>${esc(relic.name)}</b></button>` : ''}
  </div></header>`;
}

/** 哪张牌都有的要点，不算配合。 */
const COMMON = ['hit', 'block', 'draw', 'energy', 'rule', 'heal', 'keep', 'recover'];
const themes = ({ brief = [] }) => brief.map(({ id }) => id).filter((id) => id && !COMMON.includes(id));

/** 和现有牌组同一套打法的有几张。 */
function matesHtml(card) {
  const mine = themes(card);
  const mates = game.run.deck.filter((item) => themes(item).some((id) => mine.includes(id))).length;
  return mates ? `<span class="ex-mates">${icon('cards')}牌组里 ${mates} 张同类</span>` : '<span class="ex-mates"></span>';
}

function cardsHtml(cards) {
  const big = (card, index) => `<div${card.tier === 3 ? ' class="is-ace"' : ''}>
    ${cardHtml(card, { tag: 'button', cls: index === chosen ? 'is-on' : '', attrs: `data-pick="${index}"` })}${matesHtml(card)}</div>`;
  return `<div class="ex-offer" style="--count:${cards.length}">${cards.map(big).join('')}</div>`;
}

const relicsHtml = (relics) => `<div class="ex-offer is-relics">${relics.map((relic, index) => (
  `<button class="${index === chosen ? 'is-on' : ''}" type="button" data-pick="${index}">${relicMark(relic)}<b>${esc(relic.name)}</b><span>${esc(relic.text)}</span></button>`
)).join('')}</div>`;

/** 换选中的那张，只换高亮，不重画。 */
function choose(index) {
  if (index === chosen) return;
  chosen = index;
  sound.play('flip');
  for (const node of stage.querySelectorAll('[data-pick]')) node.classList.toggle('is-on', Number(node.dataset.pick) === index);
}

const onScreen = () => stage.classList.contains('ex-reward');
const taking = () => (game.run.reward.cards ? 'card' : 'relic');

stage.addEventListener('click', (event) => {
  if (!onScreen()) return;
  const pick = event.target.closest('[data-pick]');
  if (pick) choose(Number(pick.dataset.pick));
  else if (event.target.closest('[data-chip]')) {
    const { chip } = game.run.reward;
    openSheet({ title: `${chip.name}芯片`, body: `<div class="ex-relic-big">${chipMark(chip)}<p>${esc(chip.text)}</p></div>` });
  } else if (event.target.closest('[data-relic]')) {
    const { relic } = game.run.reward;
    openSheet({ title: relic.name, body: `<div class="ex-relic-big">${relicMark(relic)}<p>${esc(relic.text)}</p></div>` });
  }
});
foot.addEventListener('click', (event) => {
  const button = event.target.closest('[data-take]');
  if (!button || !onScreen()) return;
  if (button.dataset.take === 'skip') send({ type: `skip_${taking()}` }, 'tap');
  else send({ type: `take_${taking()}`, index: chosen }, 'draw');
});

export function showReward(act) {
  send = act;
  chosen = 0;
  const { reward } = game.run;
  stage.className = 'pl-stage ex-reward is-fresh';
  stage.scrollTop = 0;
  clearMinis();
  stage.innerHTML = headHtml(reward) + (reward.cards ? cardsHtml(reward.cards) : relicsHtml(reward.relics));
  const crowd = document.createElement('div');
  crowd.className = 'ex-crowd';
  stage.querySelector('.ex-set').append(crowd);
  showMinis(crowd, game.run.squad, { cheer: true });
  foot.hidden = false;
  foot.innerHTML = `<button class="btn" type="button" data-take="skip">不要</button>
    <button class="btn primary" type="button" data-take="take">${reward.cards ? '拿这张' : '拿这件'}</button>`;
}
