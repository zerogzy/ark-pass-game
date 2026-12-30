// 选角色：上面是正在看的这一位，中间是能选的干员，点一位就看他、再点上场。选好的一到三位在最底下，两两之间写着怎么配合。
import { api, esc, run as guard, sound, toast } from '../../play/shell.js?v=20261230-87';
import { bust, figure } from './art.js?v=20261230-87';
import { cardHtml } from './card.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { currentDepth } from './lobby.js?v=20261230-87';
import { easeOf, shortOf, toneOf } from './ops.js?v=20261230-87';
import { getRoster, keepSquad, savedSquad, SIZE } from './roster.js?v=20261230-87';
import { getGuide, startRun } from './store.js?v=20261230-87';
import { showCards, zoomCard } from './views.js?v=20261230-87';

const stage = document.querySelector('#stage');
const foot = document.querySelector('#go');
const $ = (selector) => stage.querySelector(selector);
const EASE = ['', '好上手', '要动脑', '有难度'];
let roster = [];
let squad = [];
let seen = null;
let preview = null;
let asked = 0;
let onStart = () => undefined;

const isIn = (member) => squad.includes(member);
const nameOf = (code) => roster.find((member) => member.code === code)?.name || '';

/* ---------- 正在看的这一位 ---------- */

/** 先看王牌，再看开局带的。 */
const cardsOf = ({ aces, starting }) => [...aces, ...starting];

function heroHtml(member) {
  const { mech } = member;
  const ease = easeOf(member.code);
  return `<div class="ex-hero-art"><img src="${figure(member.key)}" alt="" draggable="false"></div>
    <div class="ex-hero-name"><span class="pl-stamp">${esc(mech.name)}</span><h1>${esc(member.name)}</h1>
      <p>${icon(member.profession)}<span>${EASE[ease]}</span>${member.owned ? '<b>已持有 · 有加成</b>' : ''}</p></div>`;
}

function moreHtml(member) {
  const { mech, talent, paths } = member;
  return `
      <p class="ex-hero-line">${esc(mech.text)}</p>
      <p class="ex-hero-talent"><b>${esc(talent.name)}</b>${esc(talent.text)}</p>
      <ul>${paths.map(({ name, text }) => `<li><b>${esc(name)}</b><span>${esc(text)}</span></li>`).join('')}</ul>
      <div class="ex-hero-cards">${cardsOf(member).map((card, index) => cardHtml(card, { tag: 'button', attrs: `data-card="${index}"` })).join('')}</div>`;
}

function paintHero() {
  const hero = $('.ex-hero');
  stage.style.setProperty('--tone', toneOf(seen.code));
  hero.innerHTML = heroHtml(seen);
  $('.ex-more').innerHTML = moreHtml(seen);
}

/* ---------- 能选的和选好的 ---------- */

const faceHtml = (member) => `<button type="button" class="${member === seen ? 'is-seen' : ''}${isIn(member) ? ' is-in' : ''}" data-op="${member.id}"
  style="--tone:${toneOf(member.code)}" aria-pressed="${isIn(member)}"><i><img src="${bust(member.key)}" alt="" draggable="false"></i>
  <b>${esc(shortOf(member))}</b>${isIn(member) ? `<em>${squad.indexOf(member) + 1}</em>` : ''}${member.owned ? `<small>${icon('star')}</small>` : ''}</button>`;

function paintFaces() {
  $('.ex-faces').innerHTML = roster.map(faceHtml).join('');
}

/** 两两之间怎么配合，由服务器写好；只带一位时写还能再带几位。 */
function paintLinks() {
  const links = preview?.links || [];
  $('.ex-pairs').innerHTML = links.length
    ? links.map(({ ops, text, cards }) => `<li><b>${ops.map(nameOf).map(esc).join(' × ')}</b><span>${esc(text)}</span>${cards.map(({ name }) => `<em>${esc(name)}</em>`).join('')}</li>`).join('')
    : `<li class="is-hint">${squad.length < SIZE ? `一位就能出发，最多带 ${SIZE} 位` : '这三位各打各的'}</li>`;
}

/** 人多配合多，敌人的生命也跟着加；一个人时不加。 */
const foeHtml = ({ foe_hp: rate }) => `<span>敌人生命 <b>${rate > 1 ? `+${Math.round(rate * 100 - 100)}%` : '不变'}</b></span>`;

function paintFoot() {
  const full = squad.length >= SIZE;
  const label = isIn(seen) ? '换下' : (full && '人满了') || '上场';
  foot.innerHTML = `<button class="btn" type="button" data-toggle ${full && !isIn(seen) ? 'disabled' : ''}>${label}</button>
    <button class="btn foil" type="button" data-start ${squad.length ? '' : 'disabled'}>出发 · 深度 ${currentDepth()}</button>`;
  $('.ex-totals').innerHTML = preview ? `<span>${icon('heart')}<b>${preview.hp}</b></span>${foeHtml(preview)}<button type="button" data-deck>${icon('cards')}<b>${preview.cards.length}</b></button>` : '';
}

/** 生命、联动和牌组都由服务器算；点得快时只认最后一次的结果。 */
async function refresh() {
  asked += 1;
  const ticket = asked;
  keepSquad(squad);
  if (!squad.length) preview = null;
  paintLinks();
  paintFoot();
  if (!squad.length) return;
  try {
    const next = await api('expedition/preview', { squad: squad.map((member) => member.key) });
    if (ticket !== asked || !$('.ex-pairs')) return;
    preview = next;
    paintLinks();
    paintFoot();
  } catch (error) {
    if (ticket === asked) toast(error.message, 'bad');
  }
}

function look(member) {
  if (member === seen) {
    toggle();
    return;
  }
  seen = member;
  sound.play('tap');
  paintHero();
  paintFaces();
  paintFoot();
}

function toggle() {
  if (isIn(seen)) squad = squad.filter((member) => member !== seen);
  else if (squad.length < SIZE) squad = [...squad, seen];
  else {
    toast(`最多带 ${SIZE} 位，先换下一位`);
    return;
  }
  sound.play('place');
  paintFaces();
  refresh();
}

const ACTIONS = [
  ['[data-op]', (node) => look(roster.find((member) => member.id === node.dataset.op))],
  ['[data-card]', (node) => zoomCard(cardsOf(seen)[node.dataset.card])],
  ['[data-deck]', () => showCards('开局牌组', preview.cards)],
  ['[data-toggle]', toggle],
  ['[data-start]', async (node) => {
    const done = await guard(node, () => startRun(currentDepth(), squad.map((member) => member.key)));
    if (done) onStart();
  }],
];

function handle(event) {
  if (!stage.classList.contains('ex-squad')) return;
  for (const [selector, run] of ACTIONS) {
    const node = event.target.closest(selector);
    if (node && !node.disabled) {
      run(node);
      return;
    }
  }
}
stage.addEventListener('click', handle);
foot.addEventListener('click', handle);

export async function showSquad(start) {
  onStart = start;
  stage.className = 'pl-stage ex-squad is-fresh';
  stage.scrollTop = 0;
  stage.innerHTML = `<section class="ex-hero"></section>
    <section class="ex-faces"></section>
    <section class="ex-more"></section>
    <section><div class="ex-pairs-head"><h2>配合</h2><div class="ex-totals"></div></div><ul class="ex-pairs"></ul></section>`;
  foot.hidden = false;
  foot.innerHTML = '';
  preview = null;
  getGuide().catch(() => undefined);
  roster = await getRoster();
  if (!stage.classList.contains('ex-squad')) return;
  squad = savedSquad(roster);
  [seen] = squad;
  paintHero();
  paintFaces();
  refresh();
}
