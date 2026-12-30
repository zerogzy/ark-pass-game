/** 缄默德克萨斯：灵动和弃牌。灵动本身是通用规则，这里只有她自己的几条。 */
import { discardCards } from '../hand.js';
import { isNimble } from '../traits.js';
import { has } from '../values.js';

const nimbles = (battle) => battle.hand.filter(isNimble);

export const TEXAS_MECH = {
  code: 'texas',

  ops: {
    /** 只弃手里有灵动的牌，全都会自己打出来。 */
    unleash: (ctx) => discardCards(ctx, nimbles(ctx.battle)),
  },
  says: { unleash: () => ['弃掉手里所有灵动牌'] },
  briefs: { unleash: () => ({ id: 'discard', label: '灵动全放', n: null }) },

  counts: {
    nimbleHand: { text: '手里每有一张灵动牌', count: ({ battle }) => nimbles(battle).length },
  },

  hooks: {
    /** 独行：自动打出的灵动牌再打一次。 */
    repeat: (ctx) => (ctx.auto && has(ctx.battle, 'solo') ? 1 : null),
    /** 德克萨斯传统：回合结束时手里的灵动牌也算弃掉。 */
    turnEnd(ctx) {
      if (has(ctx.battle, 'tradition')) discardCards(ctx, nimbles(ctx.battle));
    },
  },

  view: ({ battle }) => [{ id: 'discards', name: '弃牌', n: battle.discards, max: null, text: '这回合因效果弃掉了几张牌。' }],
  rate: ({ battle }) => Math.min(battle.discards, 6) * 0.4 + nimbles(battle).length * 1.5,
};
