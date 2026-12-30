/**
 * 一局远征：开局、走节点、领奖、行商、休整、际遇和结束。
 * 引擎不碰数据库和时间。createRun 开局；perform 执行一个动作，直接改传进来的局面；step 先复制一份再执行，原来的不动。
 */
import { HttpError } from '../../errors.js';
import { ACT_HEAL, REST_HEAL, SUPPLY } from '../content/balance.js';
import { depthMods } from '../content/depths.js';
import { ENCOUNTERS } from '../content/enemies-normal.js';
import { BANDS } from '../content/bands.js';
import { ENEMIES } from '../content/enemies.js';
import { BOSSES_BY_ACT, ELITES_BY_ACT } from '../content/enemies-strong.js';
import { endTurn, pickCards, playCard, startBattle } from './battle.js';
import { installChip } from './install.js';
import { gainCard, gainRelic, openShop, priceOf, removePrice, rollCards, rollRelics } from './loot.js';
import { createMap, nextNodes } from './map.js';
import { backToRoom, chooseRoom, leaveRoom, openRoom } from './rooms.js';
import { changeHp, changeSupply, refinable, refineCard, removeCard } from './run-effects.js';
import { pickOne, randomInt } from './rng.js';
import { scoreOf } from './score.js';
import { note } from './notes.js';
import { squadCards, squadHp } from './squad.js';
import { modOf } from './values.js';
import { dueVisit, interrupt, pickRoom, revealUnknown } from './visits.js';

export const ACTS = 3;

/** 局面的版本，旧的接不上就加 1。 */
export const RUN_VERSION = 3;

function newMap(run) {
  const id = pickOne(run, BOSSES_BY_ACT[run.act - 1]);
  const { name, model } = ENEMIES.get(id);
  run.map = createMap(run, depthMods(run.depth), { id, name, model });
}

/** squad 是 memberOf 的结果。seed 是 32 位整数。 */
export function createRun({ runId, seed, depth, squad }) {
  const run = {
    v: RUN_VERSION,
    id: runId,
    rng: seed | 0,
    nextUid: 1,
    depth,
    act: 1,
    screen: BANDS.size ? 'band' : 'map',
    squad,
    band: '',
    /** 行囊里还没装的芯片；整局的长期标记（欠的账、种下的种子、问号的机会）；干员机制的整局数据。 */
    chips: [],
    flags: {},
    marks: {},
    ops: {},
    hp: 0,
    maxHp: squadHp(squad),
    supply: SUPPLY.start,
    deck: [],
    relics: [],
    removed: 0,
    seen: { events: [], fights: [] },
    stats: { nodes: 0, depthNodes: 0, battles: 0, elites: 0, bosses: 0, kills: 0, turns: 0, cards: 0, damage: 0 },
    battle: null,
    reward: null,
    shop: null,
    event: null,
    result: null,
  };
  run.hp = Math.round(run.maxHp * (1 + depthMods(depth).startHp));
  for (const card of squadCards(squad)) gainCard(run, card, []);
  newMap(run);
  return run;
}

export function finishRun(run, outcome, events) {
  run.screen = 'over';
  run.battle = null;
  run.reward = null;
  run.shop = null;
  run.event = null;
  run.result = { outcome, act: run.act, ...scoreOf(run, outcome) };
  events.push({ type: 'run_end', outcome, score: run.result.score });
}

const toMap = (run) => {
  run.screen = 'map';
};

/** 从候选里挑一个这一局没见过的，都见过了就重新来。 */
function unseen(run, kind, list, idOf) {
  const fresh = list.filter((item) => !run.seen[kind].includes(idOf(item)));
  const chosen = pickOne(run, fresh.length ? fresh : list);
  run.seen[kind].push(idOf(chosen));
  return chosen;
}

const ENTER = {
  battle(run, events) {
    const { easy, hard } = ENCOUNTERS[run.act - 1];
    const first = run.map.path.filter((id) => run.map.nodes.find((node) => node.id === id).kind === 'battle').length <= 1;
    startBattle(run, 'battle', unseen(run, 'fights', first ? easy : hard, (ids) => ids.join('+')), events);
  },
  elite: (run, events) => startBattle(run, 'elite', [unseen(run, 'fights', ELITES_BY_ACT[run.act - 1], (id) => id)], events),
  boss: (run, events) => startBattle(run, 'boss', [run.map.boss.id], events),
  shop: (run) => openShop(run),
  rest: () => {},
  chest(run, events) {
    openRoom(run, 'chest', events);
    note(run, 'chest', {}, events);
  },
  event(run, events) {
    const becomes = revealUnknown(run, events);
    if (becomes === 'visit') openRoom(run, dueVisit(run), events);
    else if (becomes === 'room') openRoom(run, pickRoom(run), events);
    else enter(run, becomes, events);
  },
};

function enter(run, kind, events) {
  run.screen = ['elite', 'boss'].includes(kind) ? 'battle' : kind;
  ENTER[kind](run, events);
}

function move(run, { node: id }, events) {
  const node = nextNodes(run.map).includes(id) ? run.map.nodes.find((item) => item.id === id) : null;
  if (!node) throw new HttpError(400, '走不到那里。');
  run.map.at = id;
  run.map.path.push(id);
  run.stats.nodes += 1;
  run.stats.depthNodes += run.act;
  events.push({ type: 'node', id, kind: node.kind });
  note(run, 'node', { kind: node.kind }, events);
  if (['shop', 'rest'].includes(node.kind) && interrupt(run, node.kind, events)) return;
  enter(run, node.kind, events);
}

/** 战斗分出胜负后：输了结束，赢了发补给、收藏品，摆出三选一。 */
function afterBattle(run, events) {
  const { kind, over, turn, harmed = false, room } = run.battle;
  if (!over) return;
  if (over === 'lose') {
    finishRun(run, 'lose', events);
    return;
  }
  if (over === 'draw') {
    backToRoom(run, 'draw', events);
    return;
  }
  run.battle = null;
  run.stats[{ battle: 'battles', elite: 'elites', boss: 'bosses' }[kind]] += 1;
  note(run, 'battle_won', { kind, turns: turn, harmed }, events);
  if (room) {
    backToRoom(run, 'win', events);
    return;
  }
  if (kind === 'boss' && run.act === ACTS) {
    finishRun(run, 'win', events);
    return;
  }
  const supply = Math.round(randomInt(run, ...SUPPLY[kind]) * (1 + modOf(run, 'supply')));
  changeSupply(run, supply, events);
  const relic = kind === 'elite' ? rollRelics(run, 1)[0] || null : null;
  if (relic) gainRelic(run, relic, events);
  run.reward = {
    kind,
    supply,
    relic,
    relics: kind === 'boss' ? rollRelics(run, 3, true) : null,
    cards: rollCards(run, kind, 3 + modOf(run, 'choices')),
  };
  run.screen = 'reward';
  events.push({ type: 'reward' });
}

/** 该拿的都处理完就回到地图；打完首领进入下一层。 */
function closeReward(run, events) {
  if (run.reward.cards || run.reward.relics) return;
  const wasBoss = run.reward.kind === 'boss';
  run.reward = null;
  toMap(run);
  if (!wasBoss) return;
  run.act += 1;
  newMap(run);
  events.push({ type: 'act', n: run.act });
  note(run, 'act', { act: run.act }, events);
  changeHp(run, Math.round(run.maxHp * ACT_HEAL), events);
}

function choice(list, index, message) {
  const item = Number.isInteger(index) ? list?.[index] : null;
  if (!item) throw new HttpError(400, message);
  return item;
}

function deckCard(run, uid, test = () => true) {
  const card = run.deck.find((item) => item.uid === Number(uid));
  if (!card || !test(card)) throw new HttpError(400, '这张牌不能选。');
  return card;
}

function pay(run, price, events) {
  if (run.supply < price) throw new HttpError(400, '补给不够。');
  changeSupply(run, -price, events);
}

function buy(run, kind, index, events) {
  const item = choice(run.shop[kind], index, '没有这件货。');
  if (item.sold) throw new HttpError(400, '已经卖出去了。');
  pay(run, priceOf(run, item.price), events);
  item.sold = true;
  if (kind === 'cards') gainCard(run, item, events);
  else gainRelic(run, item.id, events);
}

/** 每个画面能做的动作。 */
const ACTIONS = {
  map: { move },
  battle: {
    play(run, action, events) {
      playCard(run, action, events);
      afterBattle(run, events);
    },
    pick(run, action, events) {
      pickCards(run, action, events);
      afterBattle(run, events);
    },
    end_turn(run, action, events) {
      const { played, discards } = run.battle;
      endTurn(run, events);
      note(run, 'turn_done', { played, discards }, events);
      afterBattle(run, events);
    },
  },
  reward: {
    take_card(run, { index }, events) {
      gainCard(run, choice(run.reward.cards, index, '没有这张牌。'), events);
      run.reward.cards = null;
      closeReward(run, events);
    },
    skip_card(run, action, events) {
      run.reward.cards = null;
      closeReward(run, events);
    },
    take_relic(run, { index }, events) {
      gainRelic(run, choice(run.reward.relics, index, '没有这件收藏品。'), events);
      run.reward.relics = null;
      closeReward(run, events);
    },
    skip_relic(run, action, events) {
      run.reward.relics = null;
      closeReward(run, events);
    },
  },
  shop: {
    buy_card: (run, { index }, events) => buy(run, 'cards', index, events),
    buy_relic: (run, { index }, events) => buy(run, 'relics', index, events),
    buy_remove(run, { uid }, events) {
      if (run.shop.removed) throw new HttpError(400, '这里只能删一张。');
      const card = deckCard(run, uid);
      pay(run, removePrice(run), events);
      removeCard(run, card, events);
      run.removed += 1;
      run.shop.removed = true;
    },
    leave(run) {
      run.shop = null;
      toMap(run);
    },
  },
  rest: {
    rest(run, action, events) {
      changeHp(run, restAmount(run), events);
      toMap(run);
    },
    refine(run, { uid }, events) {
      refineCard(deckCard(run, uid, refinable), events);
      toMap(run);
    },
    trim(run, { uid }, events) {
      removeCard(run, deckCard(run, uid), events);
      toMap(run);
    },
  },
  event: {
    choose: chooseRoom,
    leave(run, action, events) {
      const then = leaveRoom(run);
      if (then) enter(run, then, events);
      else toMap(run);
    },
  },
  band: {
    choose_band(run, { id }, events) {
      if (!BANDS.has(id)) throw new HttpError(400, '没有这支分队。');
      run.band = id;
      events.push({ type: 'band_chosen', id });
      toMap(run);
    },
  },
  over: {},
};

export const restAmount = (run) => Math.round(run.maxHp * Math.max(0.05, REST_HEAL + depthMods(run.depth).restHeal + modOf(run, 'restHeal')));

/** 执行一个动作，直接改 run，返回按先后排好的事件。动作不合法会抛错，这时 run 可能改了一半，不能再用。 */
export function perform(run, action) {
  const events = [];
  if (run.screen === 'over') throw new HttpError(409, '这一局已经结束了。');
  if (action.type === 'abandon') {
    finishRun(run, 'abandon', events);
    return events;
  }
  if (action.type === 'install' && run.screen !== 'battle') {
    installChip(run, action, events);
    return events;
  }
  const actions = ACTIONS[run.screen];
  if (!Object.hasOwn(actions, action.type)) throw new HttpError(400, '现在不能这样做。');
  actions[action.type](run, action, events);
  return events;
}

/** perform 的安全版本：不动原来的局面，返回新的一份。 */
export function step(run, action) {
  const next = structuredClone(run);
  const events = perform(next, action);
  return { run: next, events };
}

