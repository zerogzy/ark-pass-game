/** 分队：选定、任务进度和发奖。进度存在 run.task：{ n, step, done, kinds }，前端随时看得到。 */
import { HttpError } from '../../errors.js';
import { BAND_LIST, BANDS } from '../content/bands.js';
import { faceOf, rollItem, takeItem } from './items.js';
import { listen } from './notes.js';
import { runOp } from './run-effects.js';

/** 按玩家的进度，能选哪几支。 */
export const openBands = (progress) => BAND_LIST.filter(({ unlock }) => !unlock || unlock.test(progress)).map(({ id }) => id);

export function chooseBand(run, id, events) {
  if (!BANDS.has(id)) throw new HttpError(400, '没有这支分队。');
  if (!run.bands.includes(id)) throw new HttpError(400, '这支分队还没解锁。');
  run.band = id;
  run.bands = [];
  run.task = { n: 0, step: 0, done: 0, kinds: [] };
  events.push({ type: 'band_chosen', id });
  for (const fx of BANDS.get(id).pickup || []) runOp(run, fx, null, events);
}

/** 正在做的那一档；全做完了返回空。 */
export function stepOf(run) {
  const { task } = BANDS.get(run.band) || {};
  if (!task) return null;
  return task.steps[run.task.step] || (task.loop ? task.steps.at(-1) : null);
}

function advance(progress, mode, got) {
  if (mode === 'kinds') {
    progress.kinds = [...new Set([...progress.kinds, got])];
    progress.n = progress.kinds.length;
  } else progress.n = mode === 'best' ? Math.max(progress.n, got) : progress.n + got;
}

/** 做成一档：发奖，进度从头数。攒着数的，多出来的留给下一档；取最好一次的，下一档要重新打出来。 */
function finish(run, { need, reward }, mode, events) {
  const { task } = run;
  task.n = mode ? 0 : task.n - need;
  task.kinds = [];
  task.step += 1;
  task.done += 1;
  const item = rollItem(run, reward);
  events.push({ type: 'band_reward', id: run.band, done: task.done, item: faceOf(item) });
  takeItem(run, item, events);
}

listen((run, what, data, events) => {
  const band = BANDS.get(run.band);
  if (!band) return;
  if (what === 'act') for (const fx of band.acts || []) runOp(run, fx, null, events);
  const step = stepOf(run);
  if (!step || band.task.on !== what) return;
  const before = run.task.n;
  advance(run.task, band.task.mode, band.task.count(run, data));
  if (run.task.n === before) return;
  events.push({ type: 'band_task', id: run.band, n: Math.min(run.task.n, step.need), need: step.need });
  if (run.task.n >= step.need) finish(run, step, band.task.mode, events);
});
