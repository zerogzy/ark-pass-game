/** 羽毛笔：收割和渐入佳境。攻击打中几个回几点血；击倒的人数整局记着，越往后每段越疼，但一次比一次难涨。 */
import { emit, healUnit, loseHp, runEffects, strike } from '../effects.js';
import { drawCards } from '../hand.js';
import { pickOne } from '../rng.js';
import { alive, has, isOurs, stacks, val } from '../values.js';

/** 记到这么多笔时，每段伤害各加 1。差距越来越大，最多 +5。 */
export const STEPS = [4, 9, 15, 22, 30];
/** 每张牌最多靠收割回这么多。 */
const REAP_MAX = 3;
const REAPING = 1.3;
/** 汲取一次最多回这么多。不封顶的话，回血快过所有敌人的伤害。 */
const DRINK_MAX = 4;
/** 每回合最多靠收割回这么多，以血为墨那次除外；快意、余温都按它算，不会越滚越大。 */
const REAPED_MAX = 4;

const marksOf = (run) => run.ops?.crow?.marks || 0;
export const flowLevel = (run) => STEPS.filter((need) => marksOf(run) >= need).length;
const stateOf = (battle) => battle.ops.crow;

const isLow = (battle, foe) => foe.hp * 2 < foe.maxHp || (has(battle, 'inked') && stacks(foe, 'venom') > 0);

/** 只打一名敌人的攻击牌。 */
const isSingle = (def) => def.kind === 'attack' && def.fx.some((fx) => fx.op === 'hit' && (fx.to || 'foe') === 'foe');

function addMark(ctx) {
  const { run } = ctx;
  const before = flowLevel(run);
  run.ops = { ...run.ops, crow: { ...run.ops.crow, marks: marksOf(run) + 1 } };
  emit(ctx, { type: 'gauge', id: 'flow', n: 1, value: marksOf(run), max: STEPS.at(-1), level: flowLevel(run), up: flowLevel(run) > before });
}

function reap(ctx) {
  const { battle, target } = ctx;
  const state = stateOf(battle);
  if (state.hit.includes(target.uid)) return;
  if (!state.gorge && (state.hit.length >= REAP_MAX || state.healed >= REAPED_MAX)) return;
  state.hit = [...state.hit, target.uid];
  state.healed += 1;
  healUnit(ctx, battle.me, 1);
  const { relish = 0 } = battle.rules;
  if (relish && alive(battle).length) loseHp(ctx, pickOne(ctx.run, alive(battle)), relish, 'effect');
}

/** 敌人第一次跌破一半：强敌和首领也记一笔，单打一个大家伙时不会一直停着。 */
function halved(ctx) {
  const { battle, target } = ctx;
  const state = stateOf(battle);
  if (target.hp * 2 >= target.maxHp || state.halved.includes(target.uid)) return;
  state.halved = [...state.halved, target.uid];
  if (battle.kind !== 'battle') addMark(ctx);
  const { season = 0 } = battle.rules;
  if (!season) return;
  drawCards(ctx, 1);
  battle.discounts = [...battle.discounts, { kind: 'attack', n: season > 1 ? 9 : 1 }];
}

/** 把刚打出、已经进了弃牌堆的这张拿回手里。 */
function comeBack(ctx, card, cut) {
  const { battle } = ctx;
  const found = battle.discard.find((item) => item.uid === card.uid);
  if (!found) return;
  battle.discard = battle.discard.filter((item) => item !== found);
  battle.hand.push(cut ? { ...found, cut } : found);
  ctx.events.push({ type: 'recover', uid: found.uid });
}

const weakest = (battle) => alive(battle).reduce((best, foe) => (!best || foe.hp < best.hp ? foe : best), null);

export const CROW_MECH = {
  code: 'crow',
  gauges: { flow: { name: '佳境', text: '她击倒的人数，整局保留。4、9、15、22、30 笔时，攻击每段各 +1。' } },
  aimed: ['circle'],

  ops: {
    /** 展臂：下一张单体攻击牌打向所有敌人。 */
    reach: ({ battle }) => { stateOf(battle).reach = true; },
    circle: (ctx) => { if (ctx.target?.hp > 0) stateOf(ctx.battle).circled = [...stateOf(ctx.battle).circled, ctx.target.uid]; },
    ink: ({ battle }) => { stateOf(battle).ink += 1; },
    /** 这张牌打完回到手里，每回合一次。放在 fx 里只做记号，真正拿回在牌打完之后。 */
    comeBack(ctx, fx) {
      const state = stateOf(ctx.battle);
      const again = state.backed.includes(ctx.card.uid);
      if (fx.once && again) return;
      state.backed = [...state.backed, ctx.card.uid];
      state.back = { uid: ctx.card.uid, cut: again ? 0 : val(fx.cut, ctx.up) || 0 };
    },
    /** 打生命最低的，多出来的伤害往下传。chain 是最多传几次。 */
    pass(ctx, fx) {
      const { battle } = ctx;
      let n = val(fx.n, ctx.up);
      for (let i = 0; i <= val(fx.chain, ctx.up); i += 1) {
        const foe = weakest(battle);
        if (!foe || n <= 0 || battle.over) return;
        const before = foe.hp + foe.block;
        const from = ctx.events.length;
        strike(ctx, foe, { op: 'hit', n }, i + 1, 1);
        const hit = ctx.events.slice(from).find((item) => item.type === 'hit');
        n = foe.hp <= 0 && hit ? hit.n - before : 0;
      }
    },
    /** 收拾残局：打所有敌人，每击倒一名就再来一遍。 */
    cull(ctx, fx) {
      const before = ctx.kills || 0;
      for (let done = 0; done <= (ctx.kills || 0) - before && alive(ctx.battle).length && !ctx.battle.over; done += 1) {
        runEffects(ctx, [{ op: 'hit', n: fx.n, to: 'foes' }]);
      }
    },
    /** 收割的第二下：对残血翻倍。 */
    mow(ctx, fx) {
      const n = val(fx.n, ctx.up);
      for (const foe of alive(ctx.battle)) strike(ctx, foe, { op: 'hit', n: n * (isLow(ctx.battle, foe) ? 2 : 1) }, 1, 1);
    },
    /** 以血为墨：这张牌的收割没有上限。 */
    gorge: ({ battle }) => { stateOf(battle).gorge = true; },
    /** 永不落笔：击倒目标，这张牌整局永久变强。 */
    engrave(ctx, fx) {
      const { run, card } = ctx;
      const n = val(fx.n, ctx.up);
      run.deck = run.deck.map((item) => (item.uid === card.uid ? { ...item, inked: (item.inked || 0) + n } : item));
      emit(ctx, { type: 'engrave', uid: card.uid, n });
    },
    /** 汲取：按这张牌打掉的生命回复，有上限。 */
    drink(ctx, fx) {
      const share = Math.floor(((stateOf(ctx.battle).lost || 0) * val(fx.n, ctx.up)) / 100);
      healUnit(ctx, ctx.battle.me, Math.min(DRINK_MAX, share));
    },
  },

  says: {
    reach: () => ['本回合下一张单体攻击牌打向所有敌人'],
    circle: () => ['圈住目标：它倒下时抽 2 张牌，得 1 点费用'],
    ink: () => ['下一张单体攻击牌多打一遍'],
    comeBack: (env, fx) => [
      '这张牌回到手里', ...(val(fx.cut, env.up) ? ['，每回合第一次费用 −', env.number(val(fx.cut, env.up))] : []), ...(fx.once ? ['（每回合一次）'] : []),
    ],
    pass: (env, fx) => [
      '对生命最低的敌人造成 ', env.number(env.damage(fx.n)), ` 点伤害，打倒后多出来的转给下一名${val(fx.chain, env.up) > 1 ? '，一直传下去' : ''}`,
    ],
    cull: (env, fx) => ['对所有敌人造成 ', env.number(env.damage(fx.n)), ' 点伤害，每击倒一名就再来一遍'],
    mow: (env, fx) => ['再对所有敌人造成 ', env.number(env.damage(fx.n)), ' 点伤害，生命不足一半的翻倍'],
    gorge: () => ['这次收割没有上限'],
    engrave: (env, fx) => ['这张牌整局伤害 +', env.number(val(fx.n, env.up))],
    drink: (env, fx) => ['回复打掉生命的 ', env.number(val(fx.n, env.up)), `%，最多 ${DRINK_MAX} 点`],
  },
  briefs: {
    reach: () => ({ id: 'hit', label: '下张单体打全体', n: null }),
    circle: () => ({ id: 'mark', label: '倒下抽2得1费', n: null }),
    ink: () => ({ id: 'hit', label: '下张单体打两遍', n: null }),
    comeBack: () => ({ id: 'recover', label: '回手', n: null }),
    pass: (env, fx) => ({ id: 'hit', label: '最弱', n: env.damage(fx.n), plus: true }),
    cull: (env, fx) => ({ id: 'hit', label: '', scope: '全体', n: env.damage(fx.n), plus: true }),
    mow: (env, fx) => ({ id: 'hit', label: '', scope: '全体', n: env.damage(fx.n), plus: true }),
    gorge: () => ({ id: 'heal', label: '收割不限', n: null }),
    engrave: (env, fx) => ({ id: 'flow', label: '永久', n: val(fx.n, env.up), plus: true }),
    drink: () => ({ id: 'heal', label: '打多少回一半', n: null, plus: true }),
  },

  counts: {
    kills: { text: '本回合每击倒过一名敌人', count: ({ battle }) => stateOf(battle).kills },
    reaped: { text: '本回合收割每回复过 1 点', count: ({ battle }) => stateOf(battle).healed },
    felled: { text: '这张牌每击倒一名', count: (ctx) => ctx.kills || 0 },
    flowLevel: { text: '每级佳境', count: ({ run }) => flowLevel(run) },
  },
  conditions: {
    felled: { text: '若击倒了敌人', test: (ctx) => (ctx.kills || 0) > 0 },
    noneFelled: { text: '若没有击倒', test: (ctx) => !ctx.kills },
    anyLow: { text: '若有敌人生命不足一半', test: ({ battle }) => alive(battle).some((foe) => isLow(battle, foe)) },
    foeNearly: { text: '若目标还站着且生命不足一半', test: ({ battle, target }) => Boolean(target) && target.hp > 0 && isLow(battle, target) },
  },

  hooks: {
    start({ battle, run }) {
      battle.ops.crow = { hit: [], healed: 0, kills: 0, lost: 0, circled: [], halved: [], backed: [], back: null, ink: 0, reach: false, swept: false };
      if (!run.ops?.crow) run.ops = { ...run.ops, crow: { marks: 0 } };
    },
    wake({ battle }) { Object.assign(stateOf(battle), { healed: 0, kills: 0, backed: [] }); },
    lateEnd({ battle }) { stateOf(battle).reach = false; },

    begin(ctx, def) {
      const { battle, card } = ctx;
      const state = stateOf(battle);
      Object.assign(state, { hit: [], lost: 0, gorge: false });
      if (def.kind !== 'attack') return null;
      const single = isSingle(def);
      const patch = {};
      if (state.reach && single) {
        patch.sweep = true;
        state.swept = true;
      }
      // 专注：只会打中一名的攻击多打一段。
      if (has(battle, 'focus') && card.key === ctx.key && (alive(battle).length === 1 || (single && !patch.sweep))) patch.moreTimes = 1;
      return patch;
    },
    repeat(ctx, def) {
      const state = stateOf(ctx.battle);
      if (!isSingle(def) || !state.ink) return null;
      // 只认单体攻击：收割这样的全体牌打两遍，一回合就能清场。几张蘸血也不叠在同一张牌上。
      state.ink -= 1;
      return 1;
    },
    plus: (ctx) => (ctx.actor === ctx.key && isOurs(ctx.battle, ctx.src) && !ctx.src.ally ? flowLevel(ctx.run) + (ctx.card?.inked || 0) : null),
    damage: (ctx, src, target) => (
      ctx.actor === ctx.key && src === ctx.battle.me && target && target !== src && isLow(ctx.battle, target) ? { mul: REAPING } : null
    ),
    struck(ctx) {
      const { battle, played, lost } = ctx;
      halved(ctx);
      if (played?.key !== ctx.key) return;
      stateOf(battle).lost += lost;
      reap(ctx);
    },
    kill(ctx) {
      const { battle, played, target } = ctx;
      const state = stateOf(battle);
      state.kills += 1;
      if (played?.key === ctx.key) addMark(ctx);
      if (!state.circled.includes(target.uid)) return;
      state.circled = state.circled.filter((uid) => uid !== target.uid);
      drawCards(ctx, 2);
      battle.energy += 1;
      ctx.events.push({ type: 'energy', n: 1, value: battle.energy, by: ctx.by, act: ctx.act });
    },
    play(ctx) {
      const { battle, played } = ctx;
      const state = stateOf(battle);
      if (state.back) {
        comeBack(ctx, played, state.back.cut);
        state.back = null;
      }
    },
    playAttack(ctx) {
      const { battle } = ctx;
      const { rhythm = 0 } = battle.rules;
      if (rhythm && battle.attacks === (rhythm > 1 ? 2 : 3)) runEffects(ctx, [{ op: 'energy', n: 1 }, { op: 'draw', n: 2 }]);
      const state = stateOf(battle);
      if (state.swept) Object.assign(state, { reach: false, swept: false });
    },
  },

  view: (run) => [{
    id: 'flow', name: '佳境', n: flowLevel(run), max: STEPS.length, text: '她击倒的敌人越多，攻击每段越疼，整局保留。',
    healed: run.battle ? stateOf(run.battle).healed : 0,
  }],
  rate(run) {
    const { battle } = run;
    const state = stateOf(battle);
    return marksOf(run) * 5 + state.circled.length * 2 + state.ink * 5 + (state.reach ? alive(battle).length * 1.5 : 0);
  },
};
