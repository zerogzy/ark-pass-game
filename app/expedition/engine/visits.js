/**
 * 问号后面是什么：到期的后续最先，其次可能撞上作战、行商、宝箱，剩下的是房间。
 * 没撞上的那几种，下次的机会会涨一点，撞上后回到起点；各自的机会记在 run.flags.odds。
 */
import { EVENT_BY_ID, EVENTS } from '../content/events.js';
import { openRoom } from './rooms.js';
import { pickOne, pickWeighted, random } from './rng.js';

/** [起点, 每次没撞上加多少] */
const ODDS = { battle: [0.07, 0.04], shop: [0.02, 0.02], chest: [0.03, 0.02] };

/** 各类房间的权重；同一类不会连着来，除非没别的可选。 */
const GROUPS = { game: 28, craft: 18, fight: 14, path: 11, fate: 13, story: 26 };

/** 答应过的事对应的后续房间。 */
const VISITS = { debt: 'collector', bounty: 'bounty_done', pup: 'pup_grown', letter: 'reply', seed: 'harvest', advance: 'dues' };

/** 有没有到期的后续，有就返回房间代号。 */
export function dueVisit(run) {
  const due = Object.keys(VISITS).filter((flag) => run.flags[flag] && run.stats.nodes >= run.flags[flag].at);
  return due.length ? VISITS[due[0]] : '';
}

function fits(run, room) {
  if (room.visit) return false;
  if (room.op && !run.squad.some(({ id }) => id === room.op)) return false;
  if (room.acts && !room.acts.includes(run.act)) return false;
  return !room.when || room.when(run);
}

export function pickRoom(run) {
  const able = EVENTS.filter((room) => fits(run, room));
  const fresh = able.filter(({ id }) => !run.seen.events.includes(id));
  // 干员剧情一局只有一次，其余见完了可以再来。
  let list = fresh.length ? fresh : able.filter(({ group }) => group !== 'story');
  const last = EVENT_BY_ID.get(run.seen.events.at(-1))?.group;
  if (list.some(({ group }) => group !== last)) list = list.filter(({ group }) => group !== last);
  const groups = [...new Set(list.map(({ group }) => group))];
  const group = pickWeighted(run, groups.map((name) => [name, GROUPS[name]]));
  const { id } = pickOne(run, list.filter((room) => room.group === group));
  run.seen.events.push(id);
  return id;
}

/** 揭开问号：返回 visit、battle、shop、chest 或 room。 */
export function revealUnknown(run, events) {
  const odds = { ...Object.fromEntries(Object.entries(ODDS).map(([kind, [start]]) => [kind, start])), ...run.flags.odds };
  let becomes = dueVisit(run) ? 'visit' : 'room';
  if (becomes === 'room') {
    let left = random(run);
    for (const kind of Object.keys(ODDS)) {
      if (left >= 0 && left < odds[kind]) becomes = kind;
      left -= odds[kind];
    }
  }
  for (const [kind, [start, grow]] of Object.entries(ODDS)) odds[kind] = becomes === kind ? start : Math.round((odds[kind] + grow) * 100) / 100;
  run.flags.odds = odds;
  events.push({ type: 'unknown', becomes });
  return becomes;
}

/** 走到行商或休整时，到期的后续会先拦下来，办完再继续。拦下了返回 true。 */
export function interrupt(run, screen, events) {
  const id = dueVisit(run);
  if (!id) return false;
  events.push({ type: 'unknown', becomes: 'visit' });
  openRoom(run, id, events, { then: screen });
  return true;
}
