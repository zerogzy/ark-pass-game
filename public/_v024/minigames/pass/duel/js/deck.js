// 牌组页：三套牌组，五个位置，费用条，下面是能带的牌。凑满五张自动保存，没凑满的记在本机。
import { JOBS, jobIcon } from '../../play/icons.js?v=20261230-88';
import { api, esc, icon, openSheet, sound, toast } from '../../play/shell.js?v=20261230-88';
import { createTileWindow } from '../../tile-window.js?v=20261230-88';
import { autoDeck } from './auto-deck.js?v=20261230-88';
import { canBring, costOf, info, isLoan, keepDecks, recall, remember, store, usable } from './data.js?v=20261230-88';
import { pieceHtml } from './piece.js?v=20261230-88';

const SIZE = 5;
/** 按方向筛选时，那条边至少要这么大。 */
const HARD = 8;
const SIDES = ['上', '右', '下', '左'];
const total = ({ edges }) => edges.reduce((sum, edge) => sum + edge, 0);
const byRank = (a, b) => b.stars - a.stars || b.stage - a.stage || total(b) - total(a);

const FILTERS = {
  star: { name: '星级', all: '全部', options: [6, 5, 4, 3, 2, 1].map((star) => [String(star), `${star} 星`]), fits: (card, star) => card.stars === Number(star) },
  job: { name: '职业', all: '全部', options: Object.entries(JOBS), fits: (card, job) => card.profession === job },
  side: { name: '方向', all: '不限', options: SIDES.map((word, at) => [String(at), `${word}边`]), fits: (card, at) => card.edges[Number(at)] >= HARD },
  sort: { name: '排序', all: '星级', options: [['cheap', '费用低'], ...SIDES.map((word, at) => [String(at), `${word}边大`])] },
};
const picked = { star: '', job: '', side: '', sort: '' };

let slot = 0;
let draft = [];
let pool = [];
let grid = null;
let page = null;
let saving = null;

const savedKeys = (at) => (store.home.decks[at]?.cards || []).map(({ key }) => key);
/** 没组完的牌只记在本机，回来接着组。 */
const draftOf = (at) => (recall('drafts', {})[at] || savedKeys(at)).filter((key) => info(key) && canBring(key));

function keepDraft() {
  const drafts = recall('drafts', {});
  if (draft.length === SIZE) delete drafts[slot];
  else drafts[slot] = draft;
  remember('drafts', drafts);
}

/** 这张牌现在为什么不能加，能加返回空。 */
function whyNot(card) {
  if (draft.includes(card.key) || draft.length >= SIZE) return '';
  if (draft.some((key) => info(key).id === card.id)) return '同一位';
  return costOf(draft) + card.cost > store.table.budget ? '费用不够' : '';
}

function listCards() {
  const cards = usable().map(info).filter((card) => (
    ['star', 'job', 'side'].every((name) => !picked[name] || FILTERS[name].fits(card, picked[name]))));
  const { sort } = picked;
  if (sort === 'cheap') return cards.sort((a, b) => a.cost - b.cost || byRank(a, b));
  return cards.sort((a, b) => (sort ? b.edges[Number(sort)] - a.edges[Number(sort)] : 0) || byRank(a, b));
}

// ---------- 画 ----------

const costTag = (cost) => `<i class="du-cost">${cost}</i>`;

function tileHtml(at) {
  const card = pool[at];
  const why = whyNot(card);
  const chosen = draft.includes(card.key);
  return `<button class="du-tile${chosen ? ' is-chosen' : ''}${why ? ' is-off' : ''}" type="button" data-do="toggle" data-key="${card.key}" data-sfx="none">
    ${pieceHtml(card.key, { more: `${costTag(card.cost)}${isLoan(card.key) ? '<i class="du-loan">借</i>' : ''}` })}
    <span class="du-why">${chosen ? icon('check') : why}</span>
    <b>${esc(card.name)}</b>
  </button>`;
}

const slotsHtml = () => Array.from({ length: SIZE }, (_, at) => {
  const key = draft[at];
  if (!key) return `<span class="du-place">${icon('plus')}</span>`;
  return `<button class="du-place" type="button" data-do="toggle" data-key="${key}" data-sfx="none">${pieceHtml(key, { more: costTag(info(key).cost) })}</button>`;
}).join('');

function statusText() {
  if (draft.length < SIZE) return `还差 ${SIZE - draft.length} 张`;
  return saving ? '保存中' : '已保存';
}

function paintStatus() {
  const line = page.querySelector('[data-status]');
  if (!line) return;
  line.textContent = statusText();
  line.classList.remove('is-alert');
}

function paintDeck() {
  if (!page?.isConnected) return;
  const cost = costOf(draft);
  const { budget } = store.table;
  page.querySelector('.du-places').innerHTML = slotsHtml();
  page.querySelector('[data-cost]').textContent = `${cost} / ${budget}`;
  page.querySelector('.pl-bar').style.setProperty('--done', Math.min(1, cost / budget));
  paintStatus();
  for (const tab of page.querySelectorAll('[data-do="slot"]')) tab.classList.toggle('is-on', Number(tab.dataset.slot) === slot);
  const guard = page.querySelector('[data-do="guard"]');
  const isGuard = store.home.defense === slot && Boolean(store.home.decks[slot]);
  guard.textContent = isGuard ? '守阵中' : '设为守阵';
  guard.disabled = isGuard || draft.length < SIZE;
  for (const tab of page.querySelectorAll('.du-guard-mark')) tab.hidden = Number(tab.dataset.slot) !== store.home.defense;
}

/** 选了或拿下一张以后，只改露在外面的格子的状态，不重画图。 */
function paintTiles() {
  for (const tile of page.querySelectorAll('.du-tile')) {
    const card = info(tile.dataset.key);
    const why = whyNot(card);
    const chosen = draft.includes(card.key);
    tile.classList.toggle('is-chosen', chosen);
    tile.classList.toggle('is-off', Boolean(why));
    tile.querySelector('.du-why').innerHTML = chosen ? icon('check') : why;
  }
}

function paintFilters() {
  for (const button of page.querySelectorAll('[data-do="filter"]')) {
    const { name, options } = FILTERS[button.dataset.name];
    const value = picked[button.dataset.name];
    button.textContent = value ? options.find(([id]) => id === value)[1] : name;
    button.classList.toggle('is-on', Boolean(value));
  }
}

function paintPool() {
  pool = listCards();
  page.querySelector('.du-none').hidden = pool.length > 0;
  page.querySelector('[data-count]').textContent = `${pool.length} 张`;
  grid.reset(pool.length);
}

// ---------- 存 ----------

/** 凑满五张就存。连着改时只存最后一次；存的时候又改了，存完再存一遍。 */
async function save() {
  if (saving) {
    saving.again = true;
    return;
  }
  const job = { again: false };
  saving = job;
  paintDeck();
  const [at, cards] = [slot, [...draft]];
  try {
    keepDecks(await api('duel/deck', { slot: at, cards }, { retry: true }));
  } catch (error) {
    if (error.status !== 401) toast(error.message, 'bad');
  }
  saving = null;
  paintDeck();
  if (job.again && draft.length === SIZE) save();
}

function changed() {
  keepDraft();
  paintDeck();
  paintTiles();
  if (draft.length === SIZE && draft.join() !== savedKeys(slot).join()) save();
}

/** 加不进去的原因写在费用那一行，不用浮条，免得盖住上面的牌组按钮。 */
function refuse(why) {
  const line = page.querySelector('[data-status]');
  line.textContent = why;
  line.classList.add('is-alert');
  clearTimeout(refuse.timer);
  refuse.timer = setTimeout(paintStatus, 1800);
}

function toggle(key) {
  if (draft.includes(key)) {
    draft = draft.filter((one) => one !== key);
    sound.play('draw');
  } else if (draft.length >= SIZE) {
    refuse('先拿下一张');
    return;
  } else {
    const why = whyNot(info(key));
    if (why) {
      refuse(why === '同一位' ? '同一位只能带一张' : `费用最多 ${store.table.budget}`);
      return;
    }
    draft = [...draft, key];
    sound.play('place');
  }
  changed();
}

function openFilter(name) {
  const { name: title, all, options } = FILTERS[name];
  const row = (value, label) => (
    `<button class="du-option${picked[name] === value ? ' is-on' : ''}" type="button" data-act="pick" data-value="${value}">${
      name === 'job' && value ? jobIcon(value) : ''}${label}</button>`);
  openSheet({
    title: name === 'side' ? `${title} ${HARD} 点以上` : title,
    body: `<div class="du-options">${row('', all)}${options.map(([value, label]) => row(value, label)).join('')}</div>`,
    actions: {
      pick(button, sheet) {
        picked[name] = button.dataset.value;
        sheet.close();
        paintFilters();
        paintPool();
      },
    },
  });
}

export const deckPage = {
  html() {
    const tabs = store.home.decks.map((_, at) => (
      `<button class="du-pill" type="button" data-do="slot" data-slot="${at}" data-sfx="tap">牌组 ${at + 1}<i class="du-guard-mark" data-slot="${at}">守</i></button>`));
    const filters = Object.entries(FILTERS).map(([name, { name: label }]) => (
      `<button class="du-pill" type="button" data-do="filter" data-name="${name}" data-sfx="tap">${label}</button>`));
    return `<div class="du-builder">
      <div class="du-side">
        <section class="du-setup">
          <div class="du-pills">${tabs.join('')}</div>
          <div class="du-deck-go"><button class="btn small" type="button" data-do="auto">自动组牌</button>
            <button class="btn small" type="button" data-do="guard">设为守阵</button></div>
        </section>
        <section class="du-hold">
          <div class="du-places"></div>
          <div class="du-budget"><small>费用</small><b data-cost></b><div class="pl-bar"><i></i></div><span data-status role="status"></span></div>
        </section>
      </div>
      <section class="du-pool">
        <div class="du-pills du-filters">${filters.join('')}<span data-count></span></div>
        <div class="du-grid"></div>
        <div class="pl-empty du-none" hidden>${icon('cards')}<b>没有这样的牌</b></div>
      </section>
    </div>`;
  },

  mount(stage) {
    page = stage;
    draft = draftOf(slot);
    grid = createTileWindow({ list: stage.querySelector('.du-grid'), scroller: stage, draw: tileHtml });
    paintDeck();
    paintFilters();
    paintPool();
  },

  actions: {
    slot(button) {
      slot = Number(button.dataset.slot);
      draft = draftOf(slot);
      paintDeck();
      paintTiles();
    },
    toggle: (button) => toggle(button.dataset.key),
    filter: (button) => openFilter(button.dataset.name),
    auto() {
      draft = autoDeck(usable().map(info), store.table.budget);
      sound.play('draw');
      changed();
    },
    async guard(button) {
      button.disabled = true;
      try {
        keepDecks(await api('duel/defense', { slot }, { retry: true }));
        toast('已设为守阵', 'good');
      } catch (error) {
        toast(error.message, 'bad');
      }
      paintDeck();
    },
  },
};
