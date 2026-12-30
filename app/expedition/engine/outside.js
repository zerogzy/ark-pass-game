/** 收藏品在战斗之外的作用：打赢、走节点、离开行商、进新一层、移除牌。写在收藏品的 outside 里：{ on, when, every, fx }，fx 是战斗之外的效果。 */
import { RELICS } from '../content/relics.js';
import { listen } from './notes.js';
import { effectTexts, runOp } from './run-effects.js';

const TESTS = {
  strong: ({ kind }) => kind !== 'battle',
  thrifty: ({ spent }) => spent === 0,
  unknown: ({ kind }) => kind === 'event',
};

/** 每一种时机连着条件怎么写，every 填在中间。 */
const TIMES = {
  battle_won: { strong: ['击败强敌或首领后'] },
  shop_left: { thrifty: ['离开行商时什么都没买'] },
  node: { unknown: ['每走进 ', ' 个问号'] },
  act: { '': ['每进新一层'] },
  card_removed: { '': ['每移除一张牌'] },
};

export function outsideText({ on, when = '', every, fx }) {
  const [before, after = ''] = TIMES[on][when];
  return `${before}${every || ''}${after}，${effectTexts(fx).join('，')}。`;
}

listen((run, what, data, events) => {
  for (const relic of [...run.relics]) {
    const { outside } = RELICS.get(relic.id);
    if (outside?.on !== what || (outside.when && !TESTS[outside.when](data))) continue;
    if (outside.every) {
      relic.n = (relic.n || 0) + 1;
      if (relic.n < outside.every) continue;
      relic.n = 0;
    }
    events.push({ type: 'relic', id: relic.id });
    for (const fx of outside.fx) runOp(run, fx, null, events);
  }
});
