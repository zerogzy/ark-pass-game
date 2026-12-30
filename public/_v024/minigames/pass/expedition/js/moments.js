// 房间里见分晓的那一下：得手、炸了、赌输了，铺满全屏演一拍，再回到棋盘。
import { isStill, sound } from '../../play/shell.js?v=20261230-87';
import { move, shake, span } from './fx.js?v=20261230-87';
import { pace } from './store.js?v=20261230-87';
import { faceTile } from './tiles.js?v=20261230-87';

const HANDS = { win: ['赢了', 'good'], lose: ['输了', 'bad'], tie: ['平手', 'even'] };
/** 前面还有动作要播的，等它播完再亮结果。 */
const WAIT = { spin: 1750, boom: 380, found: 380, sold: 900, hand: 480, cut: 260, shoot: 260, draw: 260 };
const BIG = ['relic', 'chip', 'card', 'refine'];
const LOSS = ['hp', 'noise', 'bomb'];

/** 这一步算什么结果，没有值得演的返回 null。 */
function verdict(events, haul, board) {
  const told = events.filter(({ type }) => type === 'room');
  const has = (what) => told.findLast((event) => event.what === what);
  if (has('boom') || has('cut')?.right === false) return ['炸了', 'bad'];
  if (has('hand')) return HANDS[has('hand').result];
  if (has('draw') && board?.sum >= board?.target) return board.sum === board.target ? ['正好', 'good'] : ['超了', 'bad'];
  if (has('lost')) return ['没了', 'bad'];
  if (has('match')) return ['配上了', 'good'];
  if (has('sold')) return ['成交', 'good'];
  if (haul.some(({ type }) => BIG.includes(type))) return ['到手', 'good'];
  if (has('spin') || haul.some(({ type }) => LOSS.includes(type))) {
    const hurt = haul.some(({ type, n }) => LOSS.includes(type) || n < 0);
    return hurt ? ['倒霉', 'bad'] : ['到手', 'good'];
  }
  return null;
}

/** 快放也得看得清结果，只收短三成。 */
const hold = (ms) => (pace.fast ? ms * 0.7 : ms);
const RAYS = Array.from({ length: 12 }, (_, index) => `<i style="rotate:${index * 30}deg"></i>`).join('');

export function playMoment(stage, events, haul, board) {
  const result = verdict(events, haul, board);
  if (!result) return;
  const [title, tone] = result;
  const wait = Math.max(0, ...events.filter(({ type }) => type === 'room').map(({ what }) => WAIT[what] || 0));
  setTimeout(() => {
    if (!stage.classList.contains('ex-event')) return;
    sound.play({ good: 'win', bad: 'lose' }[tone] || 'tap');
    if (isStill()) return;
    stage.querySelector('.ex-moment')?.remove();
    const el = document.createElement('div');
    el.className = `ex-moment is-${tone}`;
    el.innerHTML = `<div>${tone === 'good' ? RAYS : ''}</div><strong>${title}</strong>
      <p>${haul.slice(0, 4).map((face) => faceTile(face, { cls: 'is-big' })).join('')}</p>`;
    stage.append(el);
    if (tone === 'bad') shake(stage.querySelector('.ex-set'), 14);
    move(el.querySelector('strong'), [{ transform: 'scale(2.4) rotate(-8deg)', opacity: 0 }, { transform: 'scale(1) rotate(-4deg)', opacity: 1 }], 260, { fill: 'both' });
    const ms = hold(haul.length ? 1700 : 1150);
    el.animate({ opacity: [0, 1, 1, 0], offset: [0, 0.1, 0.84, 1] }, { duration: ms, fill: 'forwards' });
    setTimeout(() => el.remove(), ms);
  }, isStill() ? 0 : span(wait));
}
