// 编队：四位干员并排站着，底下是可选的干员。点一位就上场，再点就下场；点台上的看他带来的牌。
import { api, esc, run as guard, sound, toast } from '../../play/shell.js?v=20261229-85';
import { createTileWindow } from '../../tile-window.js?v=20261229-85';
import { bust, figure } from './art.js?v=20261229-85';
import { icon } from './icons.js?v=20261229-85';
import { currentDepth } from './lobby.js?v=20261229-85';
import { autoSquad, getRoster, keepSquad, savedSquad, SIZE } from './roster.js?v=20261229-85';
import { getGuide, startRun } from './store.js?v=20261229-85';
import { showTip } from './tip.js?v=20261229-85';
import { showCards, zoomCard } from './views.js?v=20261229-85';

const JOBS = [
  ['pioneer', '先锋'], ['warrior', '近卫'], ['tank', '重装'], ['sniper', '狙击'],
  ['caster', '术师'], ['medic', '医疗'], ['support', '辅助'], ['special', '特种'],
];
const stage = document.querySelector('#stage');
const $ = (selector) => stage.querySelector(selector);
let roster = [];
/** 四个位置，空着的是 null。 */
let slots = [null, null, null, null];
let active = 0;
let filter = { stars: 0, job: '' };
let shown = [];
let tiles = null;
let preview = null;
let asked = 0;
let onStart = () => undefined;

const members = () => slots.filter(Boolean);

function slotHtml(member, index) {
  const on = index === active ? ' is-on' : '';
  if (!member) return `<button class="ex-slot is-empty${on}" type="button" data-slot="${index}" aria-label="第 ${index + 1} 位，空着">${icon('plus')}</button>`;
  return `<button class="ex-slot${on}" type="button" data-slot="${index}" data-id="${member.id}">
    <img src="${figure(member.key)}" alt="" draggable="false"><b>${esc(member.name)}</b></button>`;
}

/** 台上的人只换变了的那一位，别的不重新入场。 */
function paintSlots() {
  const line = $('.ex-line');
  slots.forEach((member, index) => {
    const old = line.children[index];
    if (old && (old.dataset.id || '') === (member?.id || '')) {
      old.classList.toggle('is-on', index === active);
      return;
    }
    const box = document.createElement('div');
    box.innerHTML = slotHtml(member, index);
    if (old) old.replaceWith(box.firstElementChild);
    else line.append(box.firstElementChild);
  });
}

/** 台上选中的这位带来的三张牌。 */
function paintCards() {
  const member = slots[active];
  $('.ex-brings').innerHTML = member
    ? member.cards.map((card) => `<button class="is-${card.kind}${card.signature ? ' is-signature' : ''}" type="button" data-card="${card.id}">
        <i>${card.cost}</i><b>${esc(card.name)}</b></button>`).join('')
    : `<span>点下面的干员补上</span>`;
}

function paintTotals() {
  const full = members().length === SIZE;
  const { hp = 0, cards = [], bonuses = [] } = preview || {};
  $('.ex-totals').innerHTML = `<span>${icon('heart')}<b>${hp}</b></span>
    <button type="button" data-deck>${icon('cards')}<b>${cards.length}</b></button>
    <div>${bonuses.map((bonus, index) => `<button class="pl-tag is-coat" type="button" data-bonus="${index}">${esc(bonus.name)} ×${bonus.count}</button>`).join('')}</div>`;
  const go = document.querySelector('.ex-go');
  go.querySelector('[data-start]').disabled = !full;
}

/** 生命、加成和牌都由服务器算；点得快时只认最后一次的结果。 */
async function refresh() {
  asked += 1;
  const ticket = asked;
  keepSquad(members());
  paintSlots();
  paintCards();
  try {
    const next = await api('expedition/preview', { squad: members().map((member) => member.key) });
    if (ticket !== asked || !$('.ex-totals')) return;
    preview = next;
    paintTotals();
  } catch (error) {
    if (ticket === asked) toast(error.message, 'bad');
  }
}

function tileHtml(member) {
  const on = slots.some((slot) => slot?.id === member.id);
  return `<button class="ex-tile${on ? ' is-on' : ''}" type="button" data-id="${member.id}">
    <span><img src="${bust(member.key)}" alt="" loading="lazy" decoding="async" draggable="false">${member.borrowed ? '<small>借用</small>' : ''}</span>
    <b>${esc(member.name)}</b><i>${icon(member.profession)}<em>${member.stars}</em>${icon('star')}</i></button>`;
}

function applyFilter() {
  shown = roster.filter((member) => (!filter.stars || member.stars === filter.stars) && (!filter.job || member.profession === filter.job));
  $('.ex-empty').hidden = shown.length > 0;
  tiles.reset(shown.length);
  for (const chip of stage.querySelectorAll('[data-stars]')) chip.classList.toggle('is-on', Number(chip.dataset.stars) === filter.stars);
  for (const chip of stage.querySelectorAll('[data-job]')) chip.classList.toggle('is-on', chip.dataset.job === filter.job);
}

const markTiles = () => {
  for (const tile of stage.querySelectorAll('.ex-tile')) tile.classList.toggle('is-on', slots.some((slot) => slot?.id === tile.dataset.id));
};

/** 点一位干员：在台上就下来，不在就站到选中的位置；那里有人时直接换。 */
function toggle(id) {
  const at = slots.findIndex((slot) => slot?.id === id);
  if (at >= 0) {
    slots[at] = null;
    active = at;
    sound.play('tap');
  } else {
    slots[active] = roster.find((member) => member.id === id);
    const empty = slots.indexOf(null);
    if (empty >= 0) active = empty;
    sound.play('place');
  }
  markTiles();
  refresh();
}

async function openCard(id) {
  const card = preview?.cards.find((item) => item.id === id && item.owner?.id === slots[active]?.id);
  if (card) zoomCard(card);
}

const ACTIONS = [
  ['[data-slot]', (node) => {
    active = Number(node.dataset.slot);
    sound.play('tap');
    paintSlots();
    paintCards();
  }],
  ['.ex-tile', (node) => toggle(node.dataset.id)],
  ['[data-card]', (node) => openCard(node.dataset.card)],
  ['[data-deck]', () => preview && showCards('开局牌组', preview.cards)],
  ['[data-bonus]', (node) => {
    const bonus = preview.bonuses[node.dataset.bonus];
    showTip(node, [{ title: `${bonus.name} ${bonus.count} 位`, text: bonus.text }]);
  }],
  ['[data-stars]', (node) => {
    filter.stars = Number(node.dataset.stars);
    applyFilter();
  }],
  ['[data-job]', (node) => {
    filter.job = filter.job === node.dataset.job ? '' : node.dataset.job;
    applyFilter();
  }],
  ['[data-auto]', () => {
    slots = [...autoSquad(roster), null, null, null, null].slice(0, SIZE);
    active = 0;
    sound.play('place');
    markTiles();
    refresh();
  }],
  ['[data-start]', async (node) => {
    const done = await guard(node, () => startRun(currentDepth(), members().map((member) => member.key)));
    if (done) onStart();
  }],
];

function handle(event) {
  if (!stage.classList.contains('ex-squad')) return;
  for (const [selector, run] of ACTIONS) {
    const node = event.target.closest(selector);
    if (node) {
      run(node);
      return;
    }
  }
}
stage.addEventListener('click', handle);
document.querySelector('#go').addEventListener('click', handle);

const starChips = () => [0, 6, 5, 4, 3, 2, 1].map((n) => (
  `<button class="ex-chip" type="button" data-stars="${n}">${n ? `${n}${icon('star')}` : '全部'}</button>`
)).join('');
const jobChips = () => JOBS.map(([id, name]) => `<button class="ex-chip" type="button" data-job="${id}">${icon(id)}${name}</button>`).join('');

export async function showSquad(start) {
  onStart = start;
  stage.className = 'pl-stage ex-squad is-fresh';
  stage.scrollTop = 0;
  stage.innerHTML = `<section class="ex-stand"><div class="ex-line"></div></section>
    <section class="ex-bench"><div class="ex-brings"></div><div class="ex-totals"></div></section>
    <section class="ex-pool">
      <div class="ex-chips">${starChips()}</div><div class="ex-chips">${jobChips()}</div>
      <div class="ex-tiles"></div>
      <div class="pl-empty ex-empty" hidden>${icon('users')}<b>没有这样的干员</b></div>
    </section>`;
  const go = document.querySelector('#go');
  go.hidden = false;
  go.innerHTML = `<button class="btn" type="button" data-auto>自动编队</button>
    <button class="btn foil" type="button" data-start disabled>出发 · 深度 ${currentDepth()}</button>`;
  preview = null;
  filter = { stars: 0, job: '' };
  getGuide().catch(() => undefined);
  roster = await getRoster();
  if (!stage.classList.contains('ex-squad')) return;
  slots = [...savedSquad(roster), null, null, null, null].slice(0, SIZE);
  active = Math.max(0, slots.indexOf(null));
  tiles = createTileWindow({ list: $('.ex-tiles'), scroller: stage, draw: (index) => tileHtml(shown[index]) });
  applyFilter();
  paintTotals();
  refresh();
}
