/** 全部敌人，按代号取；三类敌人在这里整理成同样的结构。 */
import { NORMAL_ENEMIES } from './enemies-normal.js';
import { ROOM_ENEMIES } from './enemies-room.js';
import { BOSSES, STRONG_ENEMIES } from './enemies-strong.js';

/** 动作在内容里写成 [名字, ...效果]，这里拆开。 */
function tidy(def) {
  const moves = Object.fromEntries(Object.entries(def.moves).map(([key, [name, ...fx]]) => [key, { key, name, fx }]));
  const phases = def.phases || [{ loop: def.loop }];
  return { kind: 'normal', starts: [0], ...def, moves, phases };
}

export const ENEMIES = new Map([...NORMAL_ENEMIES, ...STRONG_ENEMIES, ...BOSSES, ...ROOM_ENEMIES].map((def) => [def.id, tidy(def)]));
