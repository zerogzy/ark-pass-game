/**
 * 改规则的收藏品，写法同干员机制：RULES 按收藏品的代号分，一件的钩子只在带着它时才会调用。
 * 每回合一次的用回合数记在 battle.relicUsed 里，换新的一份再改，预演用的副本才不会影响真正的局面。
 */
import { ACE } from '../../content/cards.js';
import { drawCards } from '../effects.js';
import { replaceInHand } from '../hand.js';
import { isNimble } from '../traits.js';
import { val } from '../values.js';

const LEFTOVER = 2;
/** 剑雨残片每场战斗管用几次。 */
const SHARDS = 3;
const CROWN_CUT = 2;
/** 牌组多小才算小。 */
const LEAN = 15;

const usedTimes = (battle, id) => {
  const [turn, n] = battle.relicUsed?.[id] || [0, 0];
  return turn === battle.turn ? n : 0;
};
const use = ({ battle, events }, id) => {
  battle.relicUsed = { ...battle.relicUsed, [id]: [battle.turn, usedTimes(battle, id) + 1] };
  events.push({ type: 'relic', id });
};

const RULES = {
  domino: {
    wake: ({ battle }) => { battle.lastCost = null; },
    resolved(ctx, card, def) {
      const { battle } = ctx;
      const cost = def.cost === 'x' ? null : val(def.cost, card.up);
      const before = battle.lastCost ?? null;
      battle.lastCost = cost;
      if (before === null || cost !== before + 1 || usedTimes(battle, 'domino') >= 1 || battle.over) return;
      use(ctx, 'domino');
      drawCards(ctx, 1);
    },
  },

  fifth: {
    repeat(ctx) {
      if (ctx.battle.played !== 4 || usedTimes(ctx.battle, 'fifth')) return 0;
      use(ctx, 'fifth');
      return 1;
    },
  },

  /** 隔一回合一次：每回合都有的话，比别的首领收藏品强出一截。 */
  spring: {
    repeat(ctx) {
      if (ctx.battle.played !== 0 || ctx.battle.turn % 2 === 0 || usedTimes(ctx.battle, 'spring')) return 0;
      use(ctx, 'spring');
      return 1;
    },
  },

  anchor: {
    turnEnd(ctx) {
      const { battle } = ctx;
      const n = Math.min(LEFTOVER, battle.energy);
      if (n <= 0) return;
      use(ctx, 'anchor');
      battle.later = [...battle.later, { fx: [{ op: 'energy', n }], up: false, power: 1, key: '' }];
    },
  },

  /** 和「无鞘」是同一条规则，叠着算。 */
  tassel: {
    start: ({ battle }) => { battle.rules = { ...battle.rules, sheath: (battle.rules.sheath || 0) + 2 }; },
  },

  rain_shard: {
    repeat(ctx) {
      if (!ctx.auto || !isNimble(ctx.card) || (ctx.battle.shards || 0) >= SHARDS) return 0;
      ctx.battle.shards = (ctx.battle.shards || 0) + 1;
      use(ctx, 'rain_shard');
      return 1;
    },
  },

  wolf_tag: {
    lateEnd: ({ battle }) => replaceInHand(battle, battle.hand.filter(isNimble), () => ({ kept: true })),
  },

  suitcase: {
    lateEnd: ({ battle }) => replaceInHand(battle, battle.hand, () => ({ kept: true })),
  },

  crown: {
    cost: ({ battle }, card, def) => (def.tier === ACE && !usedTimes(battle, 'crown') ? -CROWN_CUT : 0),
    resolved(ctx, card, def) {
      if (def.tier === ACE && !ctx.auto && !usedTimes(ctx.battle, 'crown')) use(ctx, 'crown');
    },
  },
};

const NAMES = [...new Set(Object.values(RULES).flatMap(Object.keys))];

/** 把带着的几件的同名钩子依次调用，有数的加起来。 */
const hooks = Object.fromEntries(NAMES.map((name) => [name, (ctx, ...args) => {
  let total = null;
  for (const { id } of ctx.run.relics) {
    const n = RULES[id]?.[name]?.(ctx, ...args);
    if (typeof n === 'number') total = (total || 0) + n;
  }
  return total;
}]));

export const RULE_RELICS = Object.keys(RULES);

export const RELIC_MECH = {
  hooks,
  conditions: {
    leanDeck: { text: `若牌组不超过 ${LEAN} 张`, test: ({ run }) => run.deck.length <= LEAN },
    unhurt: { text: '若这回合没失去生命', test: ({ battle }) => battle.wounds === 0 },
    foeHeld: { text: '若有敌人没能行动', test: ({ battle }) => battle.enemies.some((foe) => foe.heldTurn === battle.turn) },
    block20: { text: '若护盾不低于 20', test: ({ battle }) => battle.me.block >= 20 },
  },
};
