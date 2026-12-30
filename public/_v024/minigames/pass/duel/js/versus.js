// 开打之前的弹层：对手、本局规约、带哪套牌、赢了有什么。也负责开局、接着下和下完以后去哪。
import { api, ask, closeSheets, esc, openSheet, run, setBalance, toast } from '../../play/shell.js?v=20261230-87';
import { autoDeck } from './auto-deck.js?v=20261230-87';
import { bust, canBring, info, loadHome, nameOf, recall, remember, starterKeeper, store, usable } from './data.js?v=20261230-87';
import { openMatch, serverDriver } from './match.js?v=20261230-87';
import { pieceHtml, terrainHtml } from './piece.js?v=20261230-87';
import { showResult } from './result.js?v=20261230-87';

/** 由 app.js 填：go(页名) 换页，refresh() 重取大厅并重画。 */
export const nav = { go() {}, refresh() {} };

/** 能选的牌组：存好的三套；一套都没有时给一套自动组的，新玩家也能直接开打。 */
export function deckChoices() {
  const saved = store.home.decks.flatMap((deck, slot) => (deck ? [{ slot, label: `牌组 ${slot + 1}`, keys: deck.cards.map(({ key }) => key) }] : []));
  if (saved.length) return saved;
  return [{ slot: -1, label: '推荐牌组', keys: autoDeck(usable().map(info), store.table.budget) }];
}

/** 台词按标点分成小段，换行只落在段与段之间。 */
export const lineHtml = (text) => esc(text).replace(/[^，。！？…]+[，。！？…]*/g, '<span class="du-clause">$&</span>');

const ruleRows = (rules, terrain) => (rules.length ? rules.map((code) => {
  const { name, text } = store.table.rules[code];
  return `<div class="du-rule"><i class="pl-tag is-coat">${name}</i><p>${esc(text)}</p>${code === 'terrain' ? terrainHtml(terrain) : ''}</div>`;
}).join('') : '<div class="du-rule"><i class="pl-tag">无规约</i><p>只比点数大小。</p></div>');

function deckHtml(choices, picked) {
  const tabs = choices.map(({ label }, at) => (
    `<button class="du-pill${at === picked ? ' is-on' : ''}" type="button" data-act="deck" data-at="${at}">${label}</button>`)).join('');
  const cards = choices[picked].keys.map((key) => (
    `<div class="du-mini${canBring(key) ? '' : ' is-missing'}">${pieceHtml(key)}</div>`)).join('');
  return `<div class="du-pills">${tabs}<button class="du-pill is-link" type="button" data-act="edit">换牌</button></div><div class="du-five">${cards}</div>`;
}

/** 有一局没下完时不能开新的，问要不要先接着下。 */
async function offerResume({ key }) {
  const yes = await ask({ title: '还有一局没下完', text: `先和${nameOf(key)}下完这局。`, ok: '接着下' });
  if (yes) resume();
  else nav.refresh();
}

/**
 * foe 是 { mode, target, name, key, line, rules, terrain, note, stake }；stake 是赢了有什么的 HTML。
 */
export function openVersus(foe) {
  if (store.home.active) {
    offerResume(store.home.active);
    return;
  }
  const choices = deckChoices();
  let picked = Math.max(0, choices.findIndex(({ slot }) => slot === recall('deck', 0)));
  const paint = (sheet) => {
    sheet.body.querySelector('[data-decks]').innerHTML = deckHtml(choices, picked);
    sheet.el.querySelector('[data-act="go"]').disabled = !choices[picked].keys.every(canBring);
  };
  const sheet = openSheet({
    title: foe.name,
    note: foe.note,
    body: `<div class="pl-poster du-meet"><div class="pl-poster-cast"><img src="${bust(foe.key, 1)}" alt=""></div>
        <div class="pl-poster-copy">${foe.line ? `<p>${lineHtml(foe.line)}</p>` : `<h1>${esc(foe.points)}</h1><p>擂台积分</p>`}</div></div>
      <div class="du-rule-list">${ruleRows(foe.rules, foe.terrain)}</div>
      <div data-decks></div>`,
    foot: `<div class="du-stake">${foe.stake}</div><button class="btn foil" type="button" data-act="go">开始对局</button>`,
    actions: {
      deck(button, self) {
        picked = Number(button.dataset.at);
        remember('deck', choices[picked].slot);
        paint(self);
      },
      edit(button, self) {
        self.close();
        nav.go('deck');
      },
      go: (button, self) => begin(foe, choices[picked].keys, button, self),
    },
  });
  paint(sheet);
}

/** 开局。成功后关掉弹层进棋盘；还有一局没下完时问要不要先接着下。 */
export async function begin(foe, cards, button, sheet) {
  const answer = await run(button, async () => {
    try {
      return await api('duel/start', { mode: foe.mode, target: foe.target, cards }, { once: true });
    } catch (error) {
      if (error.status !== 409) throw error;
      const home = await loadHome();
      if (!home.active) {
        nav.refresh();
        throw error;
      }
      return { active: home.active };
    }
  });
  if (!answer) return;
  if (answer.active) {
    sheet?.close();
    offerResume(answer.active);
    return;
  }
  closeSheets();
  if (answer.prize) {
    setBalance(answer.balance);
    toast(`上赛季奖励到账 ${answer.prize} 缘元`, 'good');
  }
  enter(answer, foe, cards);
}

/** 第一章没打完就输了今日对局：指条好走的路。 */
const needsStarter = ({ mode, result }) => mode === 'today' && result.outcome === 'lose' && Boolean(starterKeeper());

/** 下完以后的去处，按这局是哪种玩法给。 */
function afterwards(view, foe, cards, close) {
  const again = () => {
    close();
    begin(foe, cards, null);
  };
  const home = (page) => () => {
    close();
    nav.go(page);
  };
  const back = { label: '回去', run: home(view.mode === 'arena' ? 'arena' : 'home') };
  if (view.mode === 'arena') return [{ label: '再找对手', tone: 'foil', run: home('arena') }, { label: '看榜单', run: home('rank') }, back];
  const next = { label: '换个对手', run: () => nextFoe(close) };
  if (needsStarter(view)) return [{ label: '去打守擂人', tone: 'foil', run: () => nextFoe(close) }, ...(foe ? [{ label: '再来一局', run: again }] : []), back];
  if (!foe) return [{ ...next, tone: 'foil' }, back];
  if (view.result.unlocked) return [{ ...next, label: '挑战下一位', tone: 'foil' }, { label: '再来一局', run: again }, back];
  return [{ label: '再来一局', tone: 'foil', run: again }, next, back];
}

/** 守擂人开打前的资料。 */
export function keeperFoe(keeper, chapter) {
  const { id, key, name, line, rules, terrain, beaten, reward } = keeper;
  const stake = beaten ? '<small>本周已领</small>' : `<small>本周首胜</small><b class="pl-price"><i class="coin-mark"></i>${reward}</b>`;
  return { mode: 'keeper', target: id, key, name, line, rules, terrain, note: chapter.name, stake };
}

/** 下一位能打、这周还没赢过的守擂人；都赢过就回列表自己挑。 */
async function nextFoe(close) {
  close();
  nav.go('home');
  await loadHome().catch(() => undefined);
  for (const chapter of store.home.chapters) {
    const keeper = chapter.keepers.find(({ open, beaten }) => open && !beaten);
    if (keeper) {
      openVersus(keeperFoe(keeper, chapter));
      return;
    }
  }
}

function enter(opening, foe, cards, resumed = false) {
  store.home.active = null; // 从这里起以棋盘为准，收起后会重取大厅
  openMatch(opening, {
    driver: serverDriver,
    resumed,
    done: (view, close) => showResult(view, {
      buttons: afterwards(view, foe, cards, close),
      tip: needsStarter(view) ? '先打守擂人，对手会一位比一位强。' : '',
      leave: close,
    }),
    onClose: () => nav.refresh(),
  });
}

/** 接着下没下完的那局；再来一局时用开局带的那五张。 */
export async function resume(button = null) {
  const view = await run(button, () => serverDriver.current());
  if (!view) return;
  const chapter = store.home.chapters.find(({ keepers }) => keepers.some(({ id }) => id === view.ref));
  const keeper = chapter?.keepers.find(({ id }) => id === view.ref);
  const foe = view.mode === 'keeper' ? keeperFoe(keeper, chapter) : null;
  enter({ match: view, events: [] }, foe, view.deck || deckChoices()[0].keys, true);
}
