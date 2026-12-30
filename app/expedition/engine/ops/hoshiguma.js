/** 星熊：护盾留一半，反击不消失，还能逼敌人来打她。 */
import { addStatus, emit, gainBlock, targetsOf } from '../effects.js';
import { pickOne } from '../rng.js';
import { willAttack } from '../traits.js';
import { alive, has, stacks, val } from '../values.js';

/** 被嘲讽的敌人下一次行动改成这个。 */
const ANGRY = { normal: 7, elite: 11, boss: 14 };
const angryMove = (enemy) => ({ key: 'taunted', name: '冲着星熊来', fx: [{ op: 'hit', n: ANGRY[enemy.boss ? 'boss' : enemy.kind] || ANGRY.normal }] });

function taunt(ctx, enemy) {
  if (enemy.hp <= 0 || willAttack(enemy)) return;
  enemy.order = angryMove(enemy);
  emit(ctx, { type: 'taunt', who: enemy.uid });
}

function setBlock(ctx, unit, value) {
  unit.block = value;
  emit(ctx, { type: 'block', who: unit.uid, n: 0, value });
}

export const HOSHIGUMA_MECH = {
  code: 'hoshiguma',
  aimed: ['taunt', 'steal'],

  ops: {
    /** 嘲讽：to 是 idle 时只挑一名不打算攻击的。 */
    taunt(ctx, fx) {
      if (fx.to !== 'idle') targetsOf(ctx, fx.to).forEach((enemy) => taunt(ctx, enemy));
      else {
        const idle = alive(ctx.battle).filter((enemy) => !willAttack(enemy));
        if (idle.length) taunt(ctx, pickOne(ctx.run, idle));
      }
    },
    /** 花护盾，n 不写就是花光。 */
    spendBlock(ctx, fx) {
      const { me } = ctx.battle;
      ctx.paid = true;
      setBlock(ctx, me, fx.n ? Math.max(0, me.block - val(fx.n, ctx.up)) : 0);
    },
    /** 护盾变成几倍。 */
    swell: (ctx, fx) => gainBlock(ctx, ctx.battle.me, Math.floor(ctx.battle.me.block * (val(fx.n, ctx.up) - 1))),
    steal(ctx) {
      const n = ctx.target?.block || 0;
      if (!n) return;
      setBlock(ctx, ctx.target, 0);
      gainBlock(ctx, ctx.battle.me, n);
    },
    /** 按护盾的百分比得反击。 */
    harden: (ctx, fx) => addStatus(ctx, ctx.battle.me, 'thorns', Math.floor((ctx.battle.me.block * val(fx.n, ctx.up)) / 100)),
  },

  says: {
    taunt: (env, fx) => [fx.to === 'idle' ? '嘲讽一名不打算攻击的敌人' : `嘲讽${env.whom(fx.to)}`],
    spendBlock: (env, fx) => (fx.n ? ['花掉 ', env.number(val(fx.n, env.up)), ' 点护盾'] : ['花光护盾']),
    swell: (env, fx) => ['护盾变为 ', env.number(val(fx.n, env.up)), ' 倍'],
    steal: () => ['抢走目标的全部护盾'],
    harden: (env, fx) => ['获得等同于护盾 ', env.number(val(fx.n, env.up)), '% 的反击'],
  },
  briefs: {
    taunt: (env, fx) => ({ id: 'taunt', label: '嘲讽', n: null, scope: fx.to === 'foes' ? '全体' : '' }),
    spendBlock: (env, fx) => ({ id: 'block', label: '花护盾', n: fx.n ? val(fx.n, env.up) : null, cost: true }),
    swell: (env, fx) => ({ id: 'block', label: '翻倍', n: val(fx.n, env.up) }),
    steal: () => ({ id: 'block', label: '抢光护盾', n: null }),
    harden: () => ({ id: 'thorns', label: '反击', n: null, plus: true }),
  },

  counts: {
    struckAll: { text: '本场每挨过一段攻击', count: ({ battle }) => battle.struck },
    blockedNow: { text: '挡下的伤害', percent: true, count: (ctx) => ctx.blocked || 0 },
  },
  conditions: {
    foeAttacks: { text: '若目标打算攻击', test: ({ target }) => Boolean(target) && target.hp > 0 && willAttack(target) },
    wholeBlock: { text: '若完全挡下', test: (ctx) => Boolean(ctx.whole) },
    spentBlock: { text: '若花掉了', test: (ctx) => Boolean(ctx.paid) },
    block8: { text: '若护盾不低于 8', test: ({ battle }) => battle.me.block >= 8 },
  },

  hooks: { keepBlock: (ctx) => (has(ctx.battle, 'mask') ? 1 : 0.5) },

  view: ({ battle }) => [{ id: 'thorns', name: '反击', n: stacks(battle.me, 'thorns'), max: null, text: '每挨一段攻击，攻击者失去这么多生命。' }],
};
