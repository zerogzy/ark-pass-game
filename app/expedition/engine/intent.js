/** 敌人的下一步：动作取自固定的行动顺序，数字按传进来的局面算，和真正行动时用同一套公式。给玩家看的由 battle.js 的 forecast 预演得出。 */
import { ENEMIES } from '../content/enemies.js';
import { canHold } from './ops/hold.js';
import { STATUSES } from './statuses.js';
import { baseHit, conditionOf, finalHit, scaled, stacks, val } from './values.js';

/** order 是被我方逼着做的动作（嘲讽一类），做完就回到原来的顺序。 */
export function nextMove(enemy) {
  if (enemy.order) return enemy.order;
  const { phases, moves } = ENEMIES.get(enemy.id);
  const { loop } = phases[enemy.phase];
  return moves[loop[enemy.step % loop.length]];
}

function partOf(run, ctx, fx) {
  const { src, battle } = ctx;
  if (fx.op === 'hit') return { type: 'attack', n: finalHit(run, src, battle.me, baseHit(ctx, fx)), times: val(fx.times, false) || 1 };
  if (fx.op === 'block' || fx.op === 'heal') return { type: fx.op, n: scaled(fx.n, ctx), all: fx.to === 'allies' };
  if (fx.op === 'add') return { type: 'noise', n: fx.n };
  if (fx.op === 'call') return { type: 'call', name: ENEMIES.get(fx.id).name };
  if (fx.op !== 'status') return null;
  const mine = fx.to === 'self' || fx.to === 'allies';
  return { type: mine ? 'buff' : 'debuff', id: fx.id, name: STATUSES[fx.id].name, n: fx.n, all: fx.to === 'allies' };
}

/** 这次会不会跳过行动。上回合刚停过的一定能动，束缚的层数留着，免得控场让人整场动不了。 */
export const willSkip = (battle, enemy) => canHold(battle, enemy) && (Boolean(enemy.stunned) || stacks(enemy, 'bind') >= enemy.cap);

/** 意图：{ move, name, parts }。束缚已经叠满时 parts 只有 bound，表示这次不会行动。 */
export function intentOf(run, enemy) {
  if (willSkip(run.battle, enemy)) return { move: 'bound', name: '动弹不得', parts: [{ type: 'bound' }] };
  const move = nextMove(enemy);
  const ctx = { run, battle: run.battle, src: enemy, target: run.battle.me, up: false, power: 1 };
  const parts = move.fx.filter((fx) => !fx.when || conditionOf(fx.when).test(ctx)).map((fx) => partOf(run, ctx, fx)).filter(Boolean);
  return { move: move.key, name: move.name, parts };
}
