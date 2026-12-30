/** W：炸弹。挂在敌人身上，我方回合结束时倒数，到 0 爆炸；持有者倒下，剩下的掉到另一名敌人身上。 */
import { emit, fall, targetsOf } from '../effects.js';
import { pickOne } from '../rng.js';
import { fire } from '../triggers.js';
import { alive, finalHit, has, scaled, val } from '../values.js';

const bombsOn = (unit) => unit?.bombs || [];
const allBombs = (battle) => alive(battle).reduce((sum, enemy) => sum + bombsOn(enemy).length, 0);
/** 炸弹不吃玩家自己的攻势和虚弱，只看目标。 */
const NEUTRAL = { uid: 'bomb', status: {} };
/** 恶作剧留下的炸弹小到这个数就不再留。 */
const TINY = 3;

function plant(ctx, foe, n, left, quiet = false) {
  if (foe.hp <= 0) return;
  foe.bombs = [...bombsOn(foe), { n, left }];
  emit(ctx, { type: 'plant', who: foe.uid, n, left, bombs: foe.bombs });
  if (!quiet) fire({ ...ctx, target: foe }, 'plant');
}

/** 炸一下：先扣护盾再扣生命。 */
function blast(ctx, foe, base) {
  const n = finalHit(ctx.run, NEUTRAL, foe, base);
  const blocked = Math.min(foe.block, n);
  foe.block -= blocked;
  const lost = Math.min(foe.hp, n - blocked);
  foe.hp -= lost;
  ctx.run.stats.damage += lost;
  emit(ctx, { type: 'boom', who: foe.uid, n, blocked, lost, hp: foe.hp, block: foe.block, bombs: bombsOn(foe) });
  if (foe.hp <= 0) fall(ctx, foe);
}

/** 引爆一颗。先从身上拿掉再炸，炸死了才不会把自己也掉给别人。 */
function explode(ctx, foe, bomb, rate = 1) {
  const { battle } = ctx;
  foe.bombs = bombsOn(foe).filter((item) => item !== bomb);
  const n = Math.round(bomb.n * rate);
  blast(ctx, foe, n);
  if (has(battle, 'splash')) for (const other of alive(battle)) if (other !== foe) blast(ctx, other, Math.round(n * 0.5));
  if (has(battle, 'prank') && foe.hp > 0 && bomb.n / 2 >= TINY) plant(ctx, foe, Math.round(bomb.n / 2), 2, true);
  fire({ ...ctx, target: foe }, 'boom');
}

const soonest = (foe) => bombsOn(foe).reduce((best, bomb) => (!best || bomb.left < best.left ? bomb : best), null);
const toughest = (list) => list.reduce((best, foe) => (!best || foe.hp > best.hp ? foe : best), null);

export const W_MECH = {
  code: 'w',
  gauges: {},
  aimed: ['plant', 'detonate', 'defuse', 'handOver'],

  ops: {
    plant(ctx, fx) {
      const count = val(fx.times, ctx.up) ?? 1;
      for (let i = 0; i < count; i += 1) {
        for (const foe of targetsOf(ctx, fx.to)) plant(ctx, foe, scaled(fx.n, ctx), fx.spread ? i + 1 : val(fx.left, ctx.up));
      }
    },
    detonate(ctx, fx) {
      for (const foe of targetsOf(ctx, fx.to)) {
        for (const bomb of bombsOn(foe)) if (foe.hp > 0) explode(ctx, foe, bomb, val(fx.rate, ctx.up) ?? 1);
      }
    },
    /** 全场炸弹晚一回合爆，伤害更高。 */
    delay(ctx, fx) {
      for (const foe of alive(ctx.battle)) {
        if (!bombsOn(foe).length) continue;
        foe.bombs = bombsOn(foe).map((bomb) => ({ n: bomb.n + val(fx.n, ctx.up), left: bomb.left + 1 }));
        emit(ctx, { type: 'bombs', who: foe.uid, bombs: foe.bombs });
      }
    },
    /** 炸弹全移给生命最高的敌人。只有一名敌人时留在原处，照样加伤害。 */
    handOver(ctx, fx) {
      const from = ctx.target;
      const bombs = bombsOn(from).map((bomb) => ({ ...bomb, n: bomb.n + val(fx.n, ctx.up) }));
      if (!bombs.length) return;
      const to = toughest(alive(ctx.battle).filter((foe) => foe !== from)) || from;
      from.bombs = [];
      emit(ctx, { type: 'bombs', who: from.uid, bombs: [] });
      to.bombs = [...bombsOn(to), ...bombs];
      emit(ctx, { type: 'bombs', who: to.uid, bombs: to.bombs, from: from.uid });
    },
    /** 拆掉目标身上的炸弹，拆了几颗记在 tossed 里。 */
    defuse(ctx) {
      ctx.defused = bombsOn(ctx.target).length;
      ctx.target.bombs = [];
      emit(ctx, { type: 'bombs', who: ctx.target.uid, bombs: [] });
    },
  },

  says: {
    plant(env, fx) {
      const count = val(fx.times, env.up) ?? 1;
      const to = { foe: '给目标', foes: '给每名敌人', random: '随机给敌人' }[fx.to || 'foe'];
      const when = fx.spread ? '，分别在 1 到 3 回合后爆炸' : `，${val(fx.left, env.up)} 回合后爆炸`;
      return [`${to}埋 `, env.number(count), ' 颗伤害 ', env.number(scaled(fx.n, env)), ' 的炸弹', when];
    },
    detonate: (env, fx) => [`${env.whom(fx.to)}身上的炸弹立刻爆炸`, ...(fx.rate ? ['，伤害变为 ', env.number(val(fx.rate, env.up)), ' 倍'] : [])],
    delay: (env, fx) => ['全场炸弹推迟 1 回合，伤害 +', env.number(val(fx.n, env.up))],
    handOver: (env, fx) => ['目标的炸弹全移给生命最高的另一名敌人，每颗伤害 +', env.number(val(fx.n, env.up))],
    defuse: () => ['拆掉目标身上的炸弹'],
  },
  briefs: {
    plant: (env, fx) => ({ id: 'bomb', label: '炸弹', n: scaled(fx.n, env), times: val(fx.times, env.up) ?? 1, scope: { foes: '全体', random: '随机' }[fx.to] || '' }),
    detonate: (env, fx) => ({ id: 'bomb', label: '引爆', n: null, scope: fx.to === 'foes' ? '全体' : '' }),
    delay: (env, fx) => ({ id: 'bomb', label: '推迟', n: val(fx.n, env.up), plus: true }),
    handOver: (env, fx) => ({ id: 'bomb', label: '移炸弹', n: val(fx.n, env.up), plus: true }),
    defuse: () => ({ id: 'bomb', label: '拆弹', n: null, cost: true }),
  },

  counts: {
    bombs: { text: '场上每有一颗炸弹', count: ({ battle }) => allBombs(battle) },
    defused: { text: '每拆一颗', count: (ctx) => ctx.defused || 0 },
  },
  conditions: {
    foeBombed: { text: '若目标身上有炸弹', test: ({ target }) => bombsOn(target).length > 0 },
    anyBomb: { text: '若场上有炸弹', test: ({ battle }) => allBombs(battle) > 0 },
  },

  hooks: {
    lateEnd(ctx) {
      for (const foe of ctx.battle.enemies) {
        if (foe.hp <= 0 || !bombsOn(foe).length) continue;
        foe.bombs = bombsOn(foe).map((bomb) => ({ ...bomb, left: bomb.left - 1 }));
        emit(ctx, { type: 'bombs', who: foe.uid, bombs: foe.bombs });
        for (const bomb of foe.bombs.filter((item) => item.left <= 0)) if (foe.hp > 0) explode(ctx, foe, bomb);
      }
    },
    kill(ctx) {
      const { target, battle } = ctx;
      const bombs = bombsOn(target);
      const others = alive(battle);
      if (!bombs.length || !others.length) return;
      target.bombs = [];
      battle.random = true;
      const to = pickOne(ctx.run, others);
      to.bombs = [...bombsOn(to), ...bombs];
      emit(ctx, { type: 'bombs', who: to.uid, bombs: to.bombs, from: target.uid });
    },
    /** 遥控器：每回合第一次打中有炸弹的敌人，最快要爆的那颗立刻爆。 */
    struck(ctx) {
      const { battle, target } = ctx;
      if (!has(battle, 'remote') || battle.rules.remoteUsed === battle.turn || !bombsOn(target).length || target.hp <= 0) return;
      battle.rules = { ...battle.rules, remoteUsed: battle.turn };
      explode(ctx, target, soonest(target));
    },
  },

  view: ({ battle }) => [{ id: 'bombs', name: '炸弹', n: allBombs(battle), max: null, text: '场上一共有几颗炸弹。回合结束时倒数，到 0 爆炸。' }],
  rate({ battle }) {
    return alive(battle).reduce((sum, foe) => sum + Math.min(foe.hp, bombsOn(foe).reduce((n, bomb) => n + bomb.n * (0.95 - bomb.left * 0.06), 0)), 0) * 0.85;
  },
};
