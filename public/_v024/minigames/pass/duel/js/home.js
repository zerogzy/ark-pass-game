// 对局首页：今日对局的海报，没下完的一局，四章守擂人。
import { esc, icon } from '../../play/shell.js?v=20261230-88';
import { bust, nameOf, starterKeeper, store } from './data.js?v=20261230-88';
import { faceHtml } from './piece.js?v=20261230-88';
import { keeperFoe, lineHtml, openVersus, resume } from './versus.js?v=20261230-88';

const coin = (amount) => `<span class="pl-price"><i class="coin-mark"></i>${amount}</span>`;
const ruleNames = (rules) => rules.map((code) => store.table.rules[code].name).join(' · ') || '无';

const resumeHtml = ({ key, name, turn }) => `<button class="du-resume" type="button" data-do="resume" data-sfx="tap">
    ${faceHtml(key)}<span><b>${esc(name)}</b><small>下到第 ${turn} 手</small></span><i class="btn foil">接着下</i>
  </button>`;

/** 首页主位的海报。gain 是右下角那格 [说明, 内容]。 */
function posterHtml({ key, name, line, rules }, { stamp, action, attrs, gain: [label, value] }) {
  return `<section class="pl-poster du-today">
    <div class="pl-poster-cast"><img src="${bust(key, 1)}" alt=""></div>
    <div class="pl-poster-copy">
      <span class="pl-stamp">${stamp}</span>
      <h1 data-long="${name.length > 5 ? 7 : name.length}">${esc(name)}</h1><p>${lineHtml(line)}</p>
      <button class="btn du-ink" type="button" ${attrs}>${action}</button>
    </div>
    <div class="pl-poster-foot"><span><small>规约</small><b class="du-names">${ruleNames(rules)}</b></span>
      <span><small>${label}</small>${value}</span></div>
  </section>`;
}

const DONE = '<b class="du-names">已领</b>';
const todayPoster = (today) => posterHtml(today, {
  stamp: '今日对局',
  action: today.done ? '再下一局' : '开始挑战',
  attrs: 'data-do="today"',
  gain: ['首胜', today.done ? DONE : `<b>${today.reward}</b>`],
});

/** 新玩家先打守擂人：第一章没打完时主位给下一位，今日对局收成一行。 */
const starterHtml = (keeper, { key, name, done, reward }) => `${posterHtml(keeper, {
  stamp: '下一位守擂人',
  action: '开始挑战',
  attrs: `data-do="keeper" data-id="${keeper.id}"`,
  gain: ['首胜', keeper.beaten ? DONE : `<b>${keeper.reward}</b>`],
})}<button class="du-resume" type="button" data-do="today" data-sfx="tap">
    ${faceHtml(key)}<span><b>今日对局</b><small>${esc(name)}</small></span>${done ? '<small>已领</small>' : coin(reward)}<i class="btn small">挑战</i>
  </button>`;

function keeperHtml(keeper, isNext) {
  const { id, key, open, beaten, cleared, reward } = keeper;
  const state = !open ? `<span class="du-state">${icon('lock')}</span>`
    : beaten ? `<span class="du-state is-done">${icon('check')}已胜</span>` : `<span class="du-state">${coin(reward)}</span>`;
  const kind = !open ? ' is-locked' : beaten ? ' is-beaten' : isNext ? ' is-next' : '';
  const label = !open ? '未解锁' : beaten ? '本周已胜' : cleared ? '本周还没打' : '可挑战';
  return `<button class="du-keeper${kind}" type="button" data-do="keeper" data-id="${id}" data-sfx="tap" ${open ? '' : 'disabled'}
    aria-label="${nameOf(key)}，${label}">
    <span class="du-keeper-art"><img src="${bust(key, 1)}" alt="" loading="lazy" draggable="false"></span>
    <b>${nameOf(key)}</b>${state}
  </button>`;
}

function chaptersHtml(chapters) {
  const next = chapters.flatMap(({ keepers }) => keepers).find(({ open, beaten }) => open && !beaten);
  return `<div class="du-chapters">${chapters.map(({ name, keepers }) => `<section class="pl-panel">
      <div class="pl-panel-head"><h2>${name}</h2><span class="du-tally">${keepers.filter(({ beaten }) => beaten).length} / ${keepers.length}</span></div>
      <div class="du-keepers">${keepers.map((keeper) => keeperHtml(keeper, keeper === next)).join('')}</div>
    </section>`).join('')}</div>`;
}

export const homePage = {
  html() {
    const { active, today, chapters } = store.home;
    const starter = starterKeeper();
    return `${active ? resumeHtml(active) : ''}${starter ? starterHtml(starter, today) : todayPoster(today)}${chaptersHtml(chapters)}`;
  },

  actions: {
    resume: (button) => resume(button),

    today() {
      const { today } = store.home;
      const { key, name, line, rules, terrain, done, reward } = today;
      const stake = done ? '<small>今天已领</small>' : `<small>今日首胜</small><b>${coin(reward)}</b>`;
      openVersus({ mode: 'today', key, name, line, rules, terrain, note: '今日对局', stake });
    },

    keeper(button) {
      const chapter = store.home.chapters.find(({ keepers }) => keepers.some(({ id }) => id === button.dataset.id));
      openVersus(keeperFoe(chapter.keepers.find(({ id }) => id === button.dataset.id), chapter));
    },
  },
};
