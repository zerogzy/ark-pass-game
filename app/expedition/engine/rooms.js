/**
 * 问号房间：开门、执行选项、离开。每个房间的内容在 content/events-*.js，写法见 content/events.js。
 * 房间存在 run.event：{ id, scene, d, hidden, log, done, then }，d 是玩家看得到的状态，hidden 是不下发的。
 * 玩家能做的只有 options 里列出来的动作，执行前重新算一遍再核对，前端传来的格子和牌都要在允许的范围里。
 */
import { HttpError } from '../../errors.js';
import { EVENT_BY_ID } from '../content/events.js';
import { PICK_TESTS, kitOf } from './room-kit.js';
import { hurt } from './items.js';
import { changeSupply } from './run-effects.js';

const roomOf = (run) => EVENT_BY_ID.get(run.event.id);

/** 进一个房间。then 是离开以后要接着去的画面，被人半路拦下时用。 */
export function openRoom(run, id, events, { then = '', args = null } = {}) {
  run.screen = 'event';
  run.event = { id, scene: 'start', d: {}, hidden: {}, log: [], done: false, then, args };
  const kit = kitOf(run, events);
  EVENT_BY_ID.get(id).open?.(kit);
}

/** 选要付出的代价够不够：不够返回原因。生命至少要剩 1 点。 */
function shortOf(run, cost = {}) {
  if (cost.supply > run.supply) return '补给不够';
  if (cost.hp >= run.hp) return '生命不够';
  return '';
}

function pickOf(run, { text, min = 1, max = 1, of = 'any', test }) {
  const fits = typeof of === 'function' ? of : PICK_TESTS[of];
  const uids = run.deck.filter((card) => fits(card) && (!test || test(card))).map((card) => card.uid);
  return { text, min, max: Math.min(max, uids.length), uids };
}

/** 此刻的全部选项，补上能不能选。act 和 check 只在服务端用。 */
export function roomOptions(run) {
  if (run.event.done) return [];
  const kit = kitOf(run, []);
  return roomOf(run).options(kit).filter(Boolean).map((option) => {
    const pick = option.pick ? pickOf(run, option.pick) : null;
    const lack = (pick && pick.uids.length < pick.min && '没有合适的牌') || (option.slots?.length === 0 && '没有可选的') || '';
    return { effects: [], hint: '', slots: null, ...option, pick, locked: option.locked || shortOf(run, option.cost) || lack };
  });
}

function pickedCards(run, { pick, check }, uids) {
  if (!pick) return [];
  const ids = Array.isArray(uids) ? [...new Set(uids.map(Number))] : [];
  if (ids.length < pick.min || ids.length > pick.max || ids.some((uid) => !pick.uids.includes(uid))) throw new HttpError(400, '这几张牌不能选。');
  const cards = ids.map((uid) => run.deck.find((card) => card.uid === uid));
  const wrong = check?.(cards);
  if (wrong) throw new HttpError(400, wrong);
  return cards;
}

export function chooseRoom(run, { id, index, uids }, events) {
  if (run.event.done) throw new HttpError(400, '这里已经没什么可做的了。');
  const option = roomOptions(run).find((item) => item.id === id);
  if (!option) throw new HttpError(400, '没有这个选项。');
  if (option.locked) throw new HttpError(400, `${option.locked}。`);
  if (option.slots && !option.slots.includes(index)) throw new HttpError(400, '这一格不能选。');
  const cards = pickedCards(run, option, uids);

  events.push({ type: 'event_choice', id, index: option.slots ? index : null });
  if (option.cost?.supply) changeSupply(run, -option.cost.supply, events);
  if (option.cost?.hp) hurt(run, option.cost.hp, events);
  run.event.did = { id, index: option.slots ? index : null };
  option.act(kitOf(run, events), { index, cards });
}

/** 离开，返回接下来要去的画面，没有就是空的。 */
export function leaveRoom(run) {
  if (!run.event.done) throw new HttpError(400, '先做个选择。');
  const { then } = run.event;
  run.event = null;
  return then;
}

/** 房间里的作战打完了：result 是 win 或 draw（回合用完撤出来）。 */
export function backToRoom(run, result, events) {
  run.battle = null;
  run.screen = 'event';
  const kit = kitOf(run, events);
  roomOf(run).fought(kit, result);
}

/** 公开的样子。这里不许碰 hidden，测试会把它换掉再比对。 */
export function roomView(run) {
  const room = roomOf(run);
  const { id, scene, log, done, did = null } = run.event;
  const kit = kitOf(run, []);
  const text = typeof room.text === 'function' ? room.text(kit) : room.text;
  return {
    id,
    kind: room.kind,
    name: room.name,
    who: room.who || null,
    scene,
    text,
    log: [...log],
    board: room.board ? room.board(kit) : null,
    options: roomOptions(run).map(({ id: key, label, effects, hint, locked, slots, pick }) => ({ id: key, label, effects, hint, locked, slots, pick })),
    done,
    // 刚才选的是哪一项，画面照着停在那个结果上；重新进来也一样。
    did,
  };
}

