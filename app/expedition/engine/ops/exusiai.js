/** 能天使：弹药。子弹是 0 费小牌，一回合打得越多越强。 */
import { HAND_MAX } from '../../content/balance.js';
import { emit, targetsOf, strike } from '../effects.js';
import { addGauge, gaugeOf } from '../gauges.js';
import { createCard, replaceInHand } from '../hand.js';
import { resolveCard, actOf } from '../play.js';
import { face } from '../traits.js';
import { fire } from '../triggers.js';
import { alive, has, perBonus, val } from '../values.js';

const isBullet = (card) => card.id === 'bullet';
const bulletsIn = (cards) => cards.filter(isBullet);
/** 没打完的子弹每留一回合多这么多伤害。 */
const AGED = 2;

const bulletPlus = ({ battle, card }) => (battle.rules.ap || 0) + (battle.rules.hot || 0) + (card?.aged || 0) * AGED;

export const EXUSIAI_MECH = {
  code: 'exusiai',
  gauges: {
    shots: { name: '弹药', text: '这回合打出了几颗子弹。' },
    shotsAll: { name: '总弹药', hidden: true },
  },
  aimed: ['shoot', 'emptyMag'],

  ops: {
    /** 子弹自己的伤害：穿甲弹头让它无视护盾，过载模式下每颗打两次。 */
    shoot(ctx, fx) {
      const plus = bulletPlus(ctx);
      const n = Array.isArray(fx.n) ? fx.n.map((item) => item + plus) : fx.n + plus;
      const times = has(ctx.battle, 'overload') ? 2 : 1;
      for (let i = 1; i <= times; i += 1) {
        for (const unit of targetsOf(ctx)) strike(ctx, unit, { op: 'hit', n, pierce: has(ctx.battle, 'ap') }, i, times);
      }
    },

    load(ctx, fx) {
      const n = val(fx.n, ctx.up) + perBonus(ctx, fx.per);
      if (n <= 0) return;
      const more = ctx.battle.rules.faith || 0;
      for (let i = 0; i < n + more; i += 1) createCard(ctx, 'bullet', { up: Boolean(val(fx.refined, ctx.up)) });
      fire({ ...ctx, made: 'bullet' }, 'create');
    },

    /** 把手里的子弹一次打光，每颗多几点伤害。 */
    emptyMag(ctx, fx) {
      const { battle, run, events } = ctx;
      const cards = bulletsIn(battle.hand);
      const before = battle.rules;
      battle.rules = { ...before, hot: (before.hot || 0) + val(fx.n, ctx.up) };
      for (const card of cards) {
        const foe = ctx.target?.hp > 0 ? ctx.target : alive(battle)[0];
        if (!foe || battle.over || !battle.hand.includes(card)) break;
        battle.hand = battle.hand.filter((item) => item !== card);
        events.push({
          type: 'play', uid: card.uid, id: card.id, by: card.key || null, act: actOf(face(card)), target: foe.uid, energy: battle.energy, cost: 0, auto: true,
        });
        resolveCard(run, card, foe, { depth: (ctx.depth || 0) + 1 }, events);
      }
      battle.rules = { ...battle.rules, hot: before.hot || 0 };
    },

    /** 从消耗堆拿回子弹。 */
    reclaim(ctx, fx) {
      const { battle } = ctx;
      for (const card of bulletsIn(battle.exhaust).slice(0, val(fx.n, ctx.up))) {
        if (battle.hand.length >= HAND_MAX) return;
        battle.exhaust = battle.exhaust.filter((item) => item !== card);
        battle.hand.push(card);
        emit(ctx, { type: 'recover', uid: card.uid });
      }
    },
  },

  says: {
    shoot: (env, fx) => ['造成 ', env.number(env.damage(fx.n, env.live ? bulletPlus({ battle: env.live.battle, card: env.card }) : 0)), ' 点伤害'],
    load: (env, fx) => [
      ...(fx.per ? env.perLead(fx.per) : []), '获得 ', env.number(val(fx.per ? fx.per.n : fx.n, env.up)), ' 颗', val(fx.refined, env.up) ? '精修的子弹' : '子弹',
    ],
    emptyMag: (env, fx) => ['打光手里的子弹，每颗伤害 +', env.number(val(fx.n, env.up))],
    reclaim: (env, fx) => ['从消耗堆拿回 ', env.number(val(fx.n, env.up)), ' 颗子弹'],
  },
  briefs: {
    shoot: (env, fx) => ({ id: 'hit', label: '伤害', n: env.damage(fx.n, env.live ? bulletPlus({ battle: env.live.battle, card: env.card }) : 0) }),
    load: (env, fx) => ({ id: 'bullet', label: '子弹', n: val(fx.per ? fx.per.n : fx.n, env.up) }),
    emptyMag: (env, fx) => ({ id: 'bullet', label: '全射', n: val(fx.n, env.up), plus: true }),
    reclaim: (env, fx) => ({ id: 'bullet', label: '回收', n: val(fx.n, env.up) }),
  },

  counts: {
    shots: { text: '本回合每打过一颗子弹', count: ({ battle }) => gaugeOf(battle, 'shots') },
    shots3: { text: '本回合每打过 3 颗子弹', count: ({ battle }) => Math.floor(gaugeOf(battle, 'shots') / 3) },
    shotsAll: { text: '本场每打过一颗子弹', count: ({ battle }) => gaugeOf(battle, 'shotsAll') },
    bullets: { text: '手里每有一颗子弹', count: ({ battle }) => bulletsIn(battle.hand).length },
  },
  conditions: {
    hasBullet: { text: '若手里有子弹', test: ({ battle }) => battle.hand.some(isBullet) },
  },

  hooks: {
    wake: (ctx) => { addGauge(ctx, 'shots', -gaugeOf(ctx.battle, 'shots')); },
    playToken(ctx) {
      if (!ctx.played || !isBullet(ctx.played)) return;
      addGauge(ctx, 'shots', 1);
      addGauge(ctx, 'shotsAll', 1);
    },
    /** 无限弹链：子弹打完进弃牌堆，不消耗。 */
    spare: (ctx, card) => (isBullet(card) && has(ctx.battle, 'belt') ? true : null),
    /** 公证所认证：没打完的子弹留下，越放越疼。 */
    lateEnd({ battle }) {
      if (has(battle, 'notary')) replaceInHand(battle, bulletsIn(battle.hand), (card) => ({ kept: true, aged: (card.aged || 0) + 1 }));
    },
  },

  rate: ({ battle }) => bulletsIn(battle.hand).length * 2.6,
};
