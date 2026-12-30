// 结算：大字海报说走到了哪里，得分一条条滚出来，最后是缘元和解锁。
import { isStill, rollNumber, sound } from '../../play/shell.js?v=20261230-89';
import { cardHtml } from './card.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { ACT_NAMES } from './map.js?v=20261230-89';
import { clearMinis, showMinis } from './minis.js?v=20261230-89';
import { setHtml } from './scenes.js?v=20261230-89';
import { game } from './store.js?v=20261230-89';
import { relicMark } from './views.js?v=20261230-89';

const stage = document.querySelector('#stage');
const foot = document.querySelector('#go');
const HEADS = {
  win: { title: '远征完成', stamp: '三层打穿' },
  lose: { title: '止步于此', stamp: '队伍倒下' },
  abandon: { title: '提前收队', stamp: '放弃' },
};

const lineHtml = ({ name, count, score }, index) => `<li style="--i:${index}"><span>${name}</span><small>×${count}</small><b>${Math.round(score)}</b></li>`;

/** 这套牌的门面：王牌、装了芯片的、精修过的排前面，同名只留一张。 */
function coreOf(deck) {
  const weight = (card) => (card.tier === 3 ? 6 : card.tier) + (card.chip ? 2 : 0) + (card.refined ? 1 : 0);
  const own = [...new Map(deck.filter(({ kind }) => kind !== 'junk').map((card) => [card.id, card])).values()];
  return own.sort((a, b) => weight(b) - weight(a)).slice(0, 4);
}

function prizes({ settle }) {
  const coins = settle.coins + settle.clear_coins;
  const list = [
    coins > 0 && `<span class="is-coins"><i class="coin-mark"></i><b>+${coins}</b></span>`,
    settle.new_depth && `<span>${icon('lock')}<b>深度 ${settle.depth_unlocked} 解锁</b></span>`,
    settle.week_best && `<span>${icon('trophy')}<b>本周新高</b></span>`,
  ].filter(Boolean);
  return list.length ? `<div class="ex-prizes">${list.join('')}</div>` : '';
}

/** again() 是再来一次，home() 回大厅。 */
export function showResult({ again, home }) {
  const { result, squad, depth } = game.run;
  const { title, stamp } = HEADS[result.outcome];
  const { relics, deck, map } = game.run;
  const kinds = new Map(map.nodes.map((node) => [node.id, node.kind]));
  const steps = map.path.map((id) => `<i>${icon(kinds.get(id))}</i>`).join('');
  stage.className = `pl-stage ex-result is-${result.outcome} is-fresh`;
  stage.scrollTop = 0;
  clearMinis();
  stage.innerHTML = `${setHtml({ id: result.outcome === 'win' ? 'win' : 'lose', tone: result.outcome === 'win' ? '#86304f' : '#4a5468' })}
    <header><span class="pl-stamp">${stamp}</span><h1>${title}</h1><p>深度 ${depth} · ${ACT_NAMES[result.act - 1]}</p><b class="ex-total">0</b></header>
    <section class="ex-tally"><ul>${result.lines.map(lineHtml).join('')}
      ${result.rate === 100 ? '' : `<li style="--i:${result.lines.length}"><span>深度加成</span><small></small><b>${result.rate}%</b></li>`}</ul>
      ${prizes(result)}</section>
    <section class="ex-keep"><div class="ex-core">${coreOf(deck).map((card) => cardHtml(card)).join('')}</div>
      <div class="ex-haul-row">${relics.slice(-14).map(relicMark).join('')}</div>
      ${steps ? `<div class="ex-result-path"><span>${ACT_NAMES[result.act - 1]}</span>${steps}</div>` : ''}</section>`;
  const crowd = document.createElement('div');
  crowd.className = 'ex-crowd';
  stage.querySelector('.ex-set').append(crowd);
  showMinis(crowd, squad, { cheer: result.outcome === 'win' });
  const total = stage.querySelector('.ex-total');
  rollNumber(total, 0);
  setTimeout(() => rollNumber(total, result.score, { ms: 1100 }), isStill() ? 0 : 300);
  sound.play(result.outcome === 'win' ? 'win' : 'lose');
  foot.hidden = false;
  foot.innerHTML = '<button class="btn" type="button" data-end-go="home">回大厅</button><button class="btn foil" type="button" data-end-go="again">再来一次</button>';
  foot.onclick = (event) => {
    const button = event.target.closest('[data-end-go]');
    if (!button) return;
    foot.onclick = null;
    if (button.dataset.endGo === 'again') again();
    else home();
  };
}
