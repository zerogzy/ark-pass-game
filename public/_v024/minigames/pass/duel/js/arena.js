// 擂台页：积分和名次、上赛季奖励、守阵的情况、三位对手。
import { api, esc, icon, run, setBalance, toast } from '../../play/shell.js?v=20261230-88';
import { bust, info, store } from './data.js?v=20261230-88';
import { backHtml, pieceHtml } from './piece.js?v=20261230-88';
import { foeFace } from './table-view.js?v=20261230-88';
import { openVersus } from './versus.js?v=20261230-88';

let offers = null;
let stage = null;

const guardDeck = () => store.home.decks[store.home.defense] || null;
const signed = (value) => (value > 0 ? `+${value}` : `−${Math.abs(value)}`);

function prizeHtml({ points, coins }) {
  return `<section class="du-resume is-prize"><span><b>上赛季 ${points} 分</b><small>奖励待领取</small></span>
    <button class="btn foil" type="button" data-do="claim">领取 ${coins}</button></section>`;
}

function posterHtml({ points, rank, wins, games, paid, paid_max: most, rules }) {
  const lead = guardDeck()?.cards[0].key || 'char_172_svrash:1';
  return `<section class="pl-poster du-season"><div class="pl-poster-cast"><img src="${bust(lead, 1)}" alt=""></div>
    <div class="pl-poster-copy"><span class="pl-stamp">本周擂台</span><h1 class="du-points">${points}<small>积分</small></h1>
      <p>规约　${rules.map((code) => store.table.rules[code].name).join(' · ') || '无'}</p></div>
    <div class="pl-poster-foot"><span><small>名次</small><b>${rank ?? '—'}</b></span>
      <span><small>战绩</small><b class="du-names">${wins} 胜 ${games - wins} 负</b></span>
      <span><small>奖励</small><b>${paid}/${most}</b></span></div></section>`;
}

function guardHtml({ guard }) {
  const deck = guardDeck();
  if (!deck) {
    return `<section class="pl-panel"><div class="pl-panel-head"><h2>我的守阵</h2></div>
      <div class="du-empty-guard"><span>还没摆守阵</span><button class="btn small primary" type="button" data-do="guard">去摆一套</button></div></section>`;
  }
  return `<section class="pl-panel"><div class="pl-panel-head"><h2>我的守阵</h2>
      <span>守住 ${guard.wins} · 失守 ${guard.losses}</span><button class="btn small" type="button" data-do="guard">换牌</button></div>
    <div class="du-five">${deck.cards.map(({ key }) => `<div class="du-mini">${pieceHtml(key)}</div>`).join('')}</div></section>`;
}

function rivalHtml(offer) {
  const { id, key, name, bot, points, win, lose } = offer;
  const plain = bot ? name.replace(/^陪练·/, '') : name;
  return `<article class="pl-panel du-rival">
    <div class="du-rival-who">${offer.avatar ? foeFace(offer) : ''}<span class="pl-row-copy"><b>${esc(plain)}</b><small>积分 ${points}</small></span>
      ${bot ? '<i class="pl-tag">陪练</i>' : ''}</div>
    <div class="du-five">${`<div class="du-mini">${pieceHtml(key)}</div>`}${`<div class="du-mini">${backHtml()}</div>`.repeat(4)}</div>
    <div class="du-rival-go"><span class="is-up">胜 ${signed(win)}</span><span class="is-down">负 ${signed(lose)}</span>
      <button class="btn small primary" type="button" data-do="fight" data-id="${id}">挑战</button></div>
  </article>`;
}

function paintOffers() {
  const box = stage?.querySelector('.du-rivals');
  if (!box?.isConnected) return;
  box.innerHTML = offers ? offers.map(rivalHtml).join('') : '<div class="pl-skel is-block"></div>'.repeat(3);
}

/** 取对手；失败时留一个重试按钮。 */
async function loadOffers(refresh = false) {
  try {
    const next = await api('duel/arena', refresh ? { refresh } : {}, { retry: true });
    offers = next.offers.filter(({ key }) => info(key));
    paintOffers();
  } catch (error) {
    if (offers) throw error;
    const box = stage?.querySelector('.du-rivals');
    if (box) {
      box.innerHTML = `<div class="pl-panel pl-empty">${icon('refresh')}<b>${esc(error.message)}</b>
        <button class="btn" type="button" data-do="retry">重试</button></div>`;
    }
  }
}

export const arenaPage = {
  html() {
    const { arena } = store.home;
    return `${arena.prize ? prizeHtml(arena.prize) : ''}${posterHtml(arena)}
      <div class="du-rival-head"><h2>挑一位对手</h2><button class="btn small" type="button" data-do="refresh">${icon('refresh')}换一批</button></div>
      <div class="du-rivals"></div>${guardHtml(arena)}`;
  },

  mount(node) {
    stage = node;
    paintOffers();
    loadOffers();
  },

  actions: {
    refresh: (button) => run(button, () => loadOffers(true)),
    retry: () => {
      paintOffers();
      loadOffers();
    },
    guard: (button, go) => go('deck'),

    async claim(button, go) {
      const answer = await run(button, () => api('duel/claim'));
      if (!answer) return;
      setBalance(answer.balance);
      store.home.arena.prize = null;
      toast(answer.coins ? `到账 ${answer.coins} 缘元` : '这台设备已经领过了', answer.coins ? 'good' : '');
      go('arena');
    },

    fight(button) {
      const offer = offers.find(({ id }) => id === button.dataset.id);
      if (!offer) return;
      const { rules, terrain, paid, paid_max: most, reward } = store.home.arena;
      const coins = paid < most ? `<b class="pl-price"><i class="coin-mark"></i>${reward}</b>` : '';
      openVersus({
        ...offer, mode: 'arena', target: offer.id, rules, terrain, note: '擂台', stake: `<small>胜 ${signed(offer.win)} 分</small>${coins}`,
      });
    },
  },
};
