// 结算画面：海报块上一个大字，对手的一句话、比分、到账，下面是接下来去哪。
import { esc, isStill, pushBack, rollNumber, sound } from '../../play/shell.js?v=20261230-89';
import { bust, nameOf, store } from './data.js?v=20261230-89';
import { faceHtml } from './piece.js?v=20261230-89';

/** 不是靠棋子多少分出胜负时，写明是怎么赢的。 */
const reasonOf = (reason, won) => ({ flips: `${won ? '你' : '对方'}最后翻子`, forfeit: '认输' })[reason];
const signed = (value) => (value > 0 ? `+${value}` : String(value).replace('-', '−'));

function rowsHtml({ outcome, coins, prize, points, unlocked }) {
  const rows = [];
  if (coins) rows.push('<div class="du-gain"><span>缘元</span><b class="pl-price"><i class="coin-mark"></i>+<span data-coins>0</span></b></div>');
  if (prize) rows.push(`<div class="du-gain"><span>上赛季奖励</span><b class="pl-price"><i class="coin-mark"></i>+${prize}</b></div>`);
  if (points) {
    rows.push(`<div class="du-gain"><span>积分</span><b class="pl-price"><span data-points>${points.before}</span>
      <small class="${points.change < 0 ? 'is-down' : 'is-up'}">${signed(points.change)}</small></b></div>`);
  }
  const next = unlocked && store.home.chapters.flatMap(({ keepers }) => keepers).find(({ id }) => id === unlocked);
  if (next) rows.push(`<div class="du-gain"><span>新对手</span><b class="du-next">${faceHtml(next.key)}${esc(nameOf(next.key))}</b></div>`);
  if (!rows.length && outcome === 'win') rows.push('<div class="du-gain"><span>奖励</span><b class="du-quiet">已经领过了</b></div>');
  return rows.join('');
}

/**
 * 盖在对局上面。buttons 是 [{ label, run, tone }]，第一个最显眼；点哪个都会先收起结算。
 * tip 是给输了的新玩家的一句指引，leave() 在按返回键时执行。
 */
export function showResult(view, { buttons, tip = '', leave }) {
  const { result, foe } = view;
  const won = result.outcome === 'win';
  const root = document.createElement('section');
  root.className = `du-result${won ? ' is-win' : ''}`;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', won ? '胜' : '负');
  root.innerHTML = `<div class="du-result-card">
    <div class="pl-poster">
      <div class="pl-poster-cast"><img src="${bust(foe.key, 1)}" alt=""></div>
      <div class="pl-poster-copy"><span class="pl-stamp">${esc(foe.name)}</span><h1>${won ? '胜' : '负'}</h1></div>
      <div class="pl-poster-foot"><b>${result.score.me}<i>:</i>${result.score.foe}</b>
        ${reasonOf(result.reason, won) ? `<small>${reasonOf(result.reason, won)}</small>` : ''}</div>
    </div>
    ${result.line ? `<p class="du-line">${esc(result.line)}</p>` : ''}
    ${tip ? `<p class="du-tip">${esc(tip)}</p>` : ''}
    <div class="du-gains">${rowsHtml(result)}</div>
    <div class="du-result-go">${buttons.map(({ label, tone }, at) => (
    `<button class="btn ${tone || ''}" type="button" data-at="${at}">${esc(label)}</button>`)).join('')}</div>
  </div>`;
  document.body.append(root);
  sound.play(won ? 'win' : 'lose');

  const close = () => {
    release();
    root.remove();
  };
  const release = pushBack(() => {
    close();
    leave();
  });
  root.querySelector('.du-result-go').addEventListener('click', (event) => {
    const button = event.target.closest('[data-at]');
    if (!button) return;
    close();
    buttons[Number(button.dataset.at)].run();
  });
  root.querySelector('.btn').focus({ preventScroll: true });

  // 大字落定以后数字再开始滚
  setTimeout(() => {
    const coins = root.querySelector('[data-coins]');
    const points = root.querySelector('[data-points]');
    if (coins && root.isConnected) {
      rollNumber(coins, 0);
      rollNumber(coins, result.coins, { ms: 900 });
      sound.play('coin');
    }
    if (points && root.isConnected) {
      rollNumber(points, result.points.before);
      rollNumber(points, result.points.after, { ms: 900 });
    }
  }, isStill() ? 0 : 620);
}
