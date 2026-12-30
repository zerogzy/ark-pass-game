/**
 * 房间内容写规则时用的工具箱，每次调用都新建一个。房间自己的状态放两处：
 * k.d 里的都能给玩家看，k.hidden 里的（没翻开的、对手的底价、密码）永远不下发，画面和选项的文字不许读它。
 */
import { CARDS } from '../content/cards.js';
import { ROOM_RELICS } from '../content/balance.js';
import { startBattle } from './battle.js';
import { faceOf, gainChip, hurt, itemName, rollChips, rollItem, scaleBy, takeItem } from './items.js';
import { gainCard } from './loot.js';
import { pickOne, pickSome, random, randomInt, shuffle } from './rng.js';
import { changeHp, changeMaxHp, changeSupply, refinable, refineCard, removeCard } from './run-effects.js';

const relicsFound = (run) => run.flags.roomRelics || 0;

/** 房间给的东西都从这里拿到手，顺便记下整局的房间给过几件收藏品。 */
function takeFound(run, item, events) {
  if (item.type === 'relic') run.flags.roomRelics = relicsFound(run) + 1;
  takeItem(run, item, events);
}

export function kitOf(run, events) {
  const room = run.event;
  const kit = {
    run,
    events,
    room,
    d: room.d,
    hidden: room.hidden,

    /** 说一句话，接在前面的话后面。 */
    say: (text) => room.log.push(text),
    /** 换到房间里的下一步。 */
    go(scene) {
      room.scene = scene;
    },
    /** 房间结束，只剩离开。 */
    end(text) {
      if (text) room.log.push(text);
      room.done = true;
    },
    emit: (what, more = {}) => events.push({ type: 'room', id: room.id, what, ...more }),

    chance: (odds) => random(run) < odds,
    int: (min, max) => randomInt(run, min, max),
    one: (list) => pickOne(run, list),
    some: (list, count) => pickSome(run, list, count),
    mix: (list) => shuffle(run, list),
    scale: (n) => scaleBy(run, n),

    /** 随机一样东西。房间给的收藏品够数了，就换成难得的牌，免得一路捡东西就能赢。 */
    roll: (what, n) => rollItem(run, what === 'relic' && relicsFound(run) >= ROOM_RELICS ? 'rare' : what, n),
    /** 文字里已经说好给什么的，照给。 */
    promised: (what) => rollItem(run, what),
    chips: (count) => rollChips(run, count),
    take: (item) => takeFound(run, item, events),
    takeAll: (items) => items.forEach((item) => takeFound(run, item, events)),
    hurt: (n) => hurt(run, n, events),
    heal: (n) => changeHp(run, n, events),
    maxHp: (n) => changeMaxHp(run, n, events),
    supply: (n) => changeSupply(run, n, events),
    gainCard: (card) => gainCard(run, card, events),
    gainChip: (id) => gainChip(run, id, events),
    remove: (card) => removeCard(run, card, events),
    refine: (card) => refineCard(card, events),

    /** 开打。打完回到这个房间，由房间的 fought 接着处理；没有写就是直接领 d.reward。 */
    fight(kind, ids, more = {}) {
      run.screen = 'battle';
      startBattle(run, kind, ids, events, more);
      run.battle.room = true;
    },
  };
  return kit;
}

/** 牌组里哪些牌能选，写法是 pick 的 of。 */
export const PICK_TESTS = {
  any: () => true,
  real: (card) => CARDS.get(card.id).kind !== 'junk',
  refine: refinable,
};

/** 一组东西连成一句话，写在得失里。 */
export const listItems = (items) => items.map((item) => itemName(item));
export { faceOf };
