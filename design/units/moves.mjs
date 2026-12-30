// 动作对照：官方动画名各模型不统一，这里翻成统一的动作名，并把一个动作拆成几段。
// 写法：「动画名」；「动画名*倍速」；「动画名@起-止」只取一截；空格接下一段；「甲|乙」取第一个有的。
import fs from 'node:fs';

const table = JSON.parse(fs.readFileSync(new URL('./moves.json', import.meta.url), 'utf8'));
const FORM = /^([^@*]+)(?:@([\d.]+)-([\d.]+))?(?:\*([\d.]+))?$/;

function parse(text, data, where) {
  return text.split(' ').map((word) => {
    const [, names, from, to, speed] = word.match(FORM);
    const name = names.split('|').find((one) => data.findAnimation(one));
    if (!name) throw new Error(`${where} 没有动画 ${names}，有的是 ${data.animations.map((one) => one.name).join(' ')}`);
    return { name, from: Number(from || 0), to: to && Number(to), speed: Number(speed || 1) };
  });
}

/** 返回 { 动作名: [段…] }。太长的动作整体加快，战斗里等不了那么久。 */
export function movesOf(unit, data) {
  const lines = { ...table.rule[unit.kind], ...table.units[unit.id] };
  const moves = {};
  for (const [move, text] of Object.entries(lines)) {
    const segments = parse(text, data, `${unit.id} ${move}`);
    const total = segments.reduce((sum, one) => sum + ((one.to ?? data.findAnimation(one.name).duration) - one.from) / one.speed, 0);
    const faster = Math.max(1, total / (table.longest[move] || Infinity));
    moves[move] = segments.map((one) => ({ ...one, speed: one.speed * faster }));
  }
  return moves;
}

export const handHits = (id, move) => table.hits[id]?.[move] || null;
