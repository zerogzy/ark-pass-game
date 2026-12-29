// 对局首页：今日对局的海报，没下完的一局，四章守擂人。
import { esc, icon } from '../../play/shell.js?v=20261229-85';
import { bust, nameOf, store } from './data.js?v=20261229-85';
import { faceHtml } from './piece.js?v=20261229-85';
import { keeperFoe, openVersus, resume } from './versus.js?v=20261229-85';

const coin = (amount) => `<span class="pl-price"><i class="coin-mark"></i>${amount}</span>`;
const ruleNames = (rules) => rules.map((code) => store.table.rules[code].name).join(' · ') || '无';

const resumeHtml = ({ key, name, turn }) => `<button class="du-resume" type="button" data-do="resume" data-sfx="tap">
    ${faceHtml(key)}<span><b>${esc(name)}</b><small>下到第 ${turn} 手</small></span><i class="btn foil">接着下</i>
  </button>`;

function todayHtml({ key, name, line, rules, done, reward }) {
  return `<section class="pl-poster du-today">
    <div class="pl-poster-cast"><img src="${bust(key, 1)}" alt=""></div>
    <div class="pl-poster-copy">
      <span class="pl-stamp">今日对局</span>
      <h1 data-long="${name.length > 5 ? 7 : name.length}">${esc(name)}</h1><p>${esc(line)}</p>
      <button class="btn du-ink" type="button" data-do="today">${done ? '再下一局' : '开始挑战'}</button>
    </div>
    <div class="pl-poster-foot"><span><small>规约</small><b class="du-names">${ruleNames(rules)}</b></span>
      <span><small>首胜</small>${done ? '<b class="du-names">已领</b>' : `<b>${reward}</b>`}</span></div>
  </section>`;
}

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
    return `${active ? resumeHtml(active) : ''}${todayHtml(today)}${chaptersHtml(chapters)}`;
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
