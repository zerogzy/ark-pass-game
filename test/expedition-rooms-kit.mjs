/** 房间测试共用：直接进某个房间、选一项、把仗打赢。 */
import { EVENT_BY_ID } from '../app/expedition/content/events.js';
import { openRoom, roomOptions } from '../app/expedition/engine/rooms.js';
import { perform } from '../app/expedition/engine/run.js';
import { newRun, PLAIN } from './expedition-kit.mjs';

/** 直接进某个房间；有主的房间把本人放进队里。 */
export function inside(id, { seed = 1, act = 1, supply = 200, relics = [] } = {}) {
  const { op } = EVENT_BY_ID.get(id);
  const run = newRun({ seed: seed * 7919, ...(op ? { squad: [`${op}:1`, ...PLAIN.slice(0, 3)] } : {}) });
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
