/**
 * 新玩法共用的接口：首页「玩法」区的一行状态。两个玩法自己的接口在各自的目录里注册。
 */
import { requireSession } from '../auth.js';
import { checkRate } from '../limits.js';

/** 摘要还没有或者取不到时显示的话。 */
const DEFAULTS = {
  duel: { line: '三乘三，一子翻盘', hot: false },
  expedition: { line: '带上干员，走到最深处', hot: false },
};

/**
 * 每个玩法的摘要函数，收 session，返回 { line, hot }。玩法做好后在这里接上：
 * duel 用 app/duel/index.js 的 duelSummary，expedition 用 app/expedition/index.js 的 expeditionSummary。
 */
const SOURCES = {
  duel: async () => DEFAULTS.duel,
  expedition: async () => DEFAULTS.expedition,
};

/** 两个玩法的摘要一起取；其中一个出错只影响它自己，换成默认的话。 */
export async function playSummary(session, { sources = SOURCES, log } = {}) {
  const read = async (mode) => {
    try {
      const { line, hot } = await sources[mode](session);
      return { line: line || DEFAULTS[mode].line, hot: Boolean(hot) };
    } catch (error) {
      log?.warn(error, `${mode} summary failed`);
      return DEFAULTS[mode];
    }
  };
  const [duel, expedition] = await Promise.all([read('duel'), read('expedition')]);
  return { duel, expedition };
}

export function registerPlay(app) {
  app.post('/api/play_summary', async (req) => {
    const session = await requireSession(req);
    checkRate(req, 'play_summary', 240, 60);
    return playSummary(session, { log: req.log });
  });
}
