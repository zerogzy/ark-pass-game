/** 分队：选定、任务进度和发奖。进度存在 run.task：{ n, step, done, kinds }，前端随时看得到。 */
import { HttpError } from '../../errors.js';
import { BAND_LIST, BANDS } from '../content/bands.js';
import { faceOf, rollItem, takeItem } from './items.js';
import { listen } from './notes.js';
import { runOp } from './run-effects.js';

/** 有的旧进度没有累计数，按每次出发、每次通关至少走过多少来折算，往少里算。 */
const guess = ({ runs, wins }) => ({ nodes: runs * 4 + wins * 26, battles: runs * 2 + wins * 12, elites: wins * 2, bosses: wins * 3 });

/** 解锁条件要看的几个数：旧进度记过的用记下的，没记过的用折算的。 */
export function careerOf({ depth = 1, runs = 0, wins = 0, stats = {} }) {
  // 解锁过更高的深度，说明每一级都通关过一次。
  const cleared = Math.max(wins, depth - 1);
  const floor = guess({ runs: Math.max(runs, cleared), wins: cleared });
  const counted = Object.entries(floor).map(([key, n]) => [key, stats[key] ?? n]);
  return { depth, runs: Math.max(runs, cleared), wins: cleared, ...Object.fromEntries(counted) };
}

/** 按玩家的进度，能选哪几支。 */
export function openBands(progress) {
  const career = careerOf(progress);
  return BAND_LIST.filter(({ unlock }) => !unlock || career[unlock.key] >= unlock.need).map(({ id }) => id);
}

/** 没解锁的几支各做到哪了，存进这一局给选分队的画面看。 */
export function lockedBands(progress) {
  const career = careerOf(progress);
  return Object.fromEntries(BAND_LIST.filter(({ unlock }) => unlock && career[unlock.key] < unlock.need).map(({ id, unlock }) => [id, career[unlock.key]]));
}

export function chooseBand(run, id, events) {
  if (!BANDS.has(id)) throw new HttpError(400, '没有这支分队。');
  if (!run.bands.includes(id)) throw new HttpError(400, '这支分队还没解锁。');
  run.band = id;
  run.bands = [];
  run.locks = null;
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
