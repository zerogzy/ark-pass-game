/** 史尔特尔：黄昏。攻击大涨，但每回合开始失血越来越多；余烬让她在倒下前多撑一回合。 */
import { addStatus, emit, loseHp } from '../effects.js';
import { alive, has, stacks, val } from '../values.js';

const BOOST = 1.5;
/** 每层黄昏在回合开始时扣的生命。 */
const TOLL = 2;
/** 余烬烧完时，生命有这么多就算撑过来了。 */
const SAFE = 10;

const level = (battle) => stacks(battle.me, 'dusk');

function setDusk(ctx, n) {
  const now = level(ctx.battle);
  if (n !== now) addStatus(ctx, ctx.battle.me, 'dusk', n - now);
}

export const SURTR_MECH = {
  code: 'surtr',
  statuses: {
    dusk: { name: '黄昏', text: `攻击伤害 +50%。每回合开始失去层数 ×${TOLL} 的生命，然后加 1 层。` },
    ember: { name: '余烬', text: `不会倒下。等到标着的回合结束，生命不到 ${SAFE} 就会倒下。` },
  },

  ops: {
    enterDusk: (ctx, fx) => setDusk(ctx, Math.max(level(ctx.battle), val(fx.n, ctx.up) ?? 1)),
    calmDusk(ctx, fx) {
      if (level(ctx.battle)) setDusk(ctx, val(fx.n, ctx.up));
    },
    /** 离开黄昏，记下离开前有几层。 */
    leaveDusk(ctx) {
      ctx.left = level(ctx.battle);
      setDusk(ctx, 0);
    },
    /** 失去一半当前生命，记下失去多少。 */
    sacrifice(ctx) {
      const { me } = ctx.battle;
      const n = Math.floor(me.hp / 2);
      loseHp(ctx, me, n, 'effect');
      ctx.offered = n;
    },
  },

  says: {
    enterDusk: (env, fx) => ((val(fx.n, env.up) ?? 1) > 1 ? ['从第 ', env.number(val(fx.n, env.up)), ' 层进入黄昏'] : ['进入黄昏']),
    calmDusk: (env, fx) => ['黄昏回到第 ', env.number(val(fx.n, env.up)), ' 层'],
    leaveDusk: () => ['离开黄昏'],
    sacrifice: () => ['失去一半当前生命'],
  },
  briefs: {
    enterDusk: (env, fx) => ({ id: 'dusk', label: '进黄昏', n: val(fx.n, env.up) ?? 1 }),
    calmDusk: (env, fx) => ({ id: 'dusk', label: '黄昏', n: val(fx.n, env.up) }),
    leaveDusk: () => ({ id: 'dusk', label: '离开黄昏', n: null }),
    sacrifice: () => ({ id: 'heart', label: '失血一半', n: null, cost: true }),
  },

  counts: {
    left: { text: '每层黄昏', count: (ctx) => ctx.left || 0 },
    offered: { text: '失去的生命', percent: true, count: (ctx) => ctx.offered || 0 },
  },
  conditions: {
    inDusk: { text: '若在黄昏中', test: ({ battle }) => level(battle) > 0 },
  },

  hooks: {
    damage: ({ battle }, src) => (src === battle.me && level(battle) ? { mul: BOOST } : null),
    wake(ctx) {
      const n = level(ctx.battle);
      if (!n) return;
      loseHp(ctx, ctx.battle.me, n * TOLL, 'dusk');
      if (!has(ctx.battle, 'steady') && ctx.battle.me.hp > 0) addStatus(ctx, ctx.battle.me, 'dusk', 1);
    },
    /** 余烬：每场一次，留 1 点生命，撑到下个回合结束。 */
    fatal(ctx) {
      const { battle } = ctx;
      const { me } = battle;
      if (stacks(me, 'ember')) {
        me.hp = 1;
        return true;
      }
      if (battle.rules.emberUsed) return null;
      battle.rules = { ...battle.rules, emberUsed: 1 };
      me.hp = 1;
      addStatus(ctx, me, 'ember', battle.turn + 1);
      emit(ctx, { type: 'ember', until: battle.turn + 1 });
      return true;
    },
    lateEnd(ctx) {
      const { battle } = ctx;
      const until = stacks(battle.me, 'ember');
      if (!until || battle.turn < until || !alive(battle).length) return;
      addStatus(ctx, battle.me, 'ember', -until);
      if (battle.me.hp < SAFE) loseHp(ctx, battle.me, battle.me.hp, 'ember');
    },
    /** 莱万汀：打掉的生命，其他敌人也失去一部分。 */
    struck(ctx) {
      const { battle, target, lost } = ctx;
      const n = Math.floor((lost * (battle.rules.cleave || 0)) / 100);
      if (n > 0) for (const foe of alive(battle)) if (foe !== target) loseHp(ctx, foe, n, 'effect');
    },
  },

  view: ({ battle }) => [{ id: 'dusk', name: '黄昏', n: level(battle), max: null, text: '攻击伤害 +50%，每回合开始失血越来越多。' }],
  /** 黄昏能多打，但拖久了会把自己拖垮；余烬里没撑回来等于输。 */
  rate({ battle }) {
    const { me } = battle;
    const n = level(battle);
    const ember = stacks(me, 'ember') && me.hp < SAFE ? -120 : 0;
    return ember + (n ? 26 - n * 5 : 0);
  },
};
