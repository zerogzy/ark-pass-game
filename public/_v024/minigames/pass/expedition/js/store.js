// 这一局的局面和跟服务器的来往：取总览、开局、执行动作。规则都在服务器，这里只发意图、存回来的局面。
import { api, requestId, setBalance, toast } from '../../play/shell.js?v=20261230-89';

/** 当前的总览和进行中的一局，各个画面都读这一份。 */
export const game = {
  progress: null,
  daily: { used: 0, limit: 2 },
  weekCleared: [],
  step: 0,
  run: null,
  /** 旧版没打完的一局作废了。 */
  outdated: false,
};

let guide;
/** 图鉴说明不会变，取一次就够；没取到下次再试。 */
export function getGuide() {
  guide ||= api('expedition/guide').catch((error) => {
    guide = null;
    throw error;
  });
  return guide;
}

/** 取最新的总览。 */
export async function loadState() {
  const state = await api('expedition/state');
  Object.assign(game, {
    progress: state.progress, daily: state.daily, weekCleared: state.week_cleared, step: state.step, run: state.run, outdated: state.outdated,
  });
  return game;
}

/** 服务器上的进度和这边对不上，要按服务器的重画。 */
export const isStale = (error) => error.status === 409 || error.status === 404;

/**
 * 开局。断网重发用同一个编号，不会开出两局。
 * 已经有一局在打（上次的回应丢了，或者在别的设备上开的），就取回那一局接着打，不把人留在大厅。
 */
export async function startRun(depth, squad) {
  try {
    const { run, step } = await api('expedition/start', { request_id: requestId(), depth, squad }, { retry: true });
    Object.assign(game, { run, step });
  } catch (error) {
    if (!isStale(error)) throw error;
    await loadState();
    if (!game.run) throw error;
    toast('有一局还没打完，接着打');
  }
  return game.run;
}

/** 出错时跟玩家说一声。进度对不上的，画面已经换成最新的了；登录过期由外壳处理。 */
export function report(error) {
  if (error.status === 401) return;
  if (isStale(error)) toast('别处走过一步，已换成最新进度');
  else toast(error.message, 'bad');
}

/**
 * 执行一个动作，返回 { events, run }。同一步重发拿到的是同一份结果，所以断网可以放心再发一次。
 * 进度对不上时先取回最新的局面，再把错误抛出去，由画面重画。
 */
export async function act(action) {
  const { run_id } = game.run;
  let reply;
  try {
    reply = await api('expedition/action', { run_id, step: game.step, action }, { retry: true });
  } catch (error) {
    if (isStale(error)) await loadState();
    throw error;
  }
  game.step = reply.step;
  game.run = reply.run;
  if (reply.run.result?.settle) {
    setBalance(reply.run.result.settle.balance);
    game.daily = reply.run.result.settle.daily;
  }
  return reply;
}

const FAST_KEY = 'ark-expedition-fast';
/** 战斗动画要不要快放，记在这台设备上。 */
export const pace = {
  fast: localStorage.getItem(FAST_KEY) === '1',
  set(on) {
    pace.fast = on;
    localStorage.setItem(FAST_KEY, on ? '1' : '0');
  },
};
