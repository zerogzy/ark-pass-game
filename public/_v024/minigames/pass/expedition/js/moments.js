// 房间里见分晓的那一下：得手、炸了、赌输了，铺满全屏演一拍，再回到棋盘。
import { isStill, sound } from '../../play/shell.js?v=20261230-87';
import { move, shake, span } from './fx.js?v=20261230-87';
import { pace } from './store.js?v=20261230-87';
import { faceTile } from './tiles.js?v=20261230-87';

const HANDS = { win: ['赢了', 'good'], lose: ['输了', 'bad'], tie: ['平手', 'even'] };
/** 前面还有动作要播的，等它播完再亮结果。 */
const WAIT = { spin: 1750, lift: 700, boom: 380, found: 380, sold: 900, hand: 480, cut: 260, shoot: 260, draw: 260 };
const BIG = ['relic', 'chip', 'card', 'refine'];
const LOSS = ['hp', 'noise', 'bomb'];

/** 有后果的几间，选了什么就写什么；没列出来的按得失算。 */
const TITLES = {
  furnace: { weld: ['焊上了', 'good'] },
  lake: { throw: ['沉下去了', 'even'] },
  draft: { start: ['重画', 'even'], again: ['重画', 'even'] },
  loan: { small: ['按了手印', 'even'], big: ['按了手印', 'even'] },
  collector: { pay: ['两清', 'good'], pawn: ['两清', 'even'], part: ['拿命抵', 'bad'] },
  pup: { keep: ['跟定你了', 'good'], feed: ['吃饱了', 'good'] },
  pup_grown: { free: ['再见', 'good'], stay: ['还要背', 'good'] },
  planter: { card: ['种下了', 'even'], supply: ['种下了', 'even'] },
  bounty: { mark: ['盯上了', 'even'] },
  letter: { carry: ['收好了', 'even'], peek: ['拆开了', 'even'] },
  reply: { deny: ['他看出来了', 'bad'] },
  advance: { take: ['记在账上', 'even'] },
  dues: { give: ['还了', 'good'] },
  st_hoshiguma: { punch: ['站住了', 'good'] },
};

/** 光看得失分不出好坏的几间：杂音也是进牌组的牌，猜错杯子只是少一张牌。 */
const BY_ROOM = {
  wheel: ({ slots, landed }) => landed !== null && (slots[landed].bad ? ['倒霉', 'bad'] : ['好格子', 'good']),
  cups: ({ cups, mine }) => cups.some(({ card }) => card) && (cups[mine].card ? ['猜中了', 'good'] : ['归她了', 'bad']),
  vault: ({ guesses, length, alarm, alarm_max: max }) => (guesses.at(-1)?.exact === length && ['门开了', 'good']) || (alarm >= max && ['警报响了', 'bad']),
  snow: ({ meter }) => meter.value <= 0 && ['冻僵了', 'bad'],
};

/** 这一步算什么结果，没有值得演的返回 null。 */
function verdict(events, haul, { id, board, did }) {
  const title = events.some(({ type }) => type === 'event_choice') && TITLES[id]?.[did?.id];
  if (title) return title;
  const told = events.filter(({ type }) => type === 'room');
  const own = told.length && BY_ROOM[id]?.(board);
  if (own) return own;
  const has = (what) => told.findLast((event) => event.what === what);
  if (has('boom') || has('cut')?.right === false) return ['炸了', 'bad'];
  if (has('hand')) return HANDS[has('hand').result];
  if (has('draw') && board?.sum >= board?.target) return board.sum === board.target ? ['正好', 'good'] : ['超了', 'bad'];
  if (has('water')) return board.meter.value >= board.meter.max ? ['被冲走了', 'bad'] : null;
  if (has('lost') && !haul.some(({ type }) => BIG.includes(type))) return [has('draw') ? '超了' : '没了', 'bad'];
  if (has('match')) return has('match').face.type === 'noise' ? ['是杂音', 'bad'] : ['配上了', 'good'];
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

export function playMoment(stage, events, haul, room) {
  const result = verdict(events, haul, room);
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
