/** 房间、芯片、分队、收藏品的测试共用：开一局、直接进某个房间、选一项、把仗打赢、摆一场战斗。 */
import { getCard } from '../app/catalog.js';
import { EVENT_BY_ID, EVENTS } from '../app/expedition/content/events.js';
import { OPERATOR_BY_ID, OPERATORS } from '../app/expedition/content/roster.js';
import { startBattle } from '../app/expedition/engine/battle.js';
import { openRoom, roomOptions } from '../app/expedition/engine/rooms.js';
import { createRun, perform } from '../app/expedition/engine/run.js';
import { memberOf } from '../app/expedition/engine/squad.js';

export const PLAIN = ['texas', 'chen', 'hoshiguma'];

export const newRun = ({ seed = 7, squad = PLAIN, depth = 1 } = {}) => {
  const run = createRun({ runId: 'test', seed, depth, squad: squad.map((code) => memberOf(getCard(`${OPERATORS.get(code).id}:1`))) });
  // 大多数测试不关心分队，直接站到地图上。
  Object.assign(run, { screen: 'map', bands: [] });
  return run;
};

/** 本人还没有做进来的干员，剧情先不测；等 TA 登记进名单就会自动测上。 */
export const playable = (id) => {
  const { op } = EVENT_BY_ID.get(id);
  return !op || OPERATOR_BY_ID.has(op);
};
export const ROOMS = EVENTS.filter(({ id }) => playable(id));

/** 直接进某个房间；有主的房间把本人放进队里。 */
export function inside(id, { seed = 1, act = 1, supply = 200, relics = [] } = {}) {
  const { op } = EVENT_BY_ID.get(id);
  const owner = op ? [OPERATOR_BY_ID.get(op).code] : [];
  const run = newRun({ seed: seed * 7919, squad: [...new Set([...owner, ...PLAIN])].slice(0, 3) });
  Object.assign(run, { act, supply, relics: relics.map((key) => ({ id: key, n: 0 })) });
  // 房间总是在地图上走到的，把人放在第一排。
  run.map.at = run.map.nodes[0].id;
  openRoom(run, id, []);
  return run;
}

export const choose = (run, id, more = {}) => perform(run, { type: 'choose', id, ...more });
export const has = (run, id) => roomOptions(run).some((option) => option.id === id && !option.locked);

/** 把战斗直接打赢，房间会接着往下走。 */
export function winFight(run) {
  for (const enemy of run.battle.enemies) enemy.hp = 0;
  return perform(run, { type: 'end_turn' });
}

let uid = 5000;
export const makeCard = (id, more = {}) => {
  uid += 1;
  return { uid, id, key: OPERATORS.get(id.split('_')[0])?.id.concat(':1') || '', up: false, power: 1, ...more };
};

/**
 * 摆一场战斗：hand 是手牌，敌人默认两名，血很厚。牌组垫满没有效果的杂音，免得影响结果；deck 可以自己给。
 * 开场的触发已经执行，事件在 opening 里。
 */
export function fight({ hand = [], deck = [], enemies = ['greatsword', 'greatsword'], relics = [], kind = 'battle', hp = 500, squad, extra, setup } = {}) {
  const run = newRun({ squad });
  Object.assign(run, { relics: relics.map((id) => ({ id, n: 0 })), maxHp: 100, hp: 100, screen: 'battle' });
  run.deck = deck.length ? deck : Array.from({ length: 30 }, () => makeCard('noise'));
  setup?.(run);
  const opening = [];
  startBattle(run, kind, enemies, opening, extra);
  for (const enemy of run.battle.enemies) Object.assign(enemy, { hp, maxHp: hp });
  if (hand.length) run.battle.hand = hand;
  run.battle.energy = 10;
  return { run, battle: run.battle, me: run.battle.me, foe: run.battle.enemies[0], opening };
}
