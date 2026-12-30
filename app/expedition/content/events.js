/**
 * 问号房间的总表。每个房间是一个对象：
 * id、kind（前端用哪种画面）、name、who（在场的人）、group（分组，免得同类连着来）、op（哪位干员上场才有）、acts（出现在哪几层）、when（别的条件）；
 * open(k) 进门时摆好 k.d（公开）和 k.hidden（不下发），text 是正文，board(k) 是公开的状态，options(k) 是此刻能做的动作，fought(k, 结果) 打完回来。
 * 选项：{ id, label, effects, hint, cost: { supply, hp }, slots, pick, check, locked, act(k, { index, cards }) }。k 见 engine/room-kit.js。
 * text、board、options 不许读 k.hidden，测试会守着。
 */
import { CRAFT_ROOMS } from './events-craft.js';
import { FATE_ROOMS } from './events-fates.js';
import { FIGHT_ROOMS } from './events-fights.js';
import { GAME_ROOMS } from './events-games.js';
import { PATH_ROOMS } from './events-paths.js';
import { PUZZLE_ROOMS } from './events-puzzles.js';
import { STORY_ROOMS } from './events-story.js';
import { STORY_ROOMS_2 } from './events-story2.js';
import { VISIT_ROOMS } from './events-visits.js';

const tagged = (group, rooms) => rooms.map((room) => ({ group, ...room }));

export const EVENTS = [
  ...tagged('game', GAME_ROOMS),
  ...tagged('game', PUZZLE_ROOMS),
  ...tagged('craft', CRAFT_ROOMS),
  ...tagged('fight', FIGHT_ROOMS),
  ...tagged('path', PATH_ROOMS),
  ...tagged('fate', VISIT_ROOMS),
  ...tagged('fate', FATE_ROOMS),
  ...tagged('story', [...STORY_ROOMS, ...STORY_ROOMS_2]),
];

export const EVENT_BY_ID = new Map(EVENTS.map((event) => [event.id, event]));
