/** 圣聆初雪：积雪。敌人每次行动前踩雪掉血、挨冻，寒冷叠满就冻结；这回合没打攻击牌（静默）时雪下得更快，人也更硬。 */
import { ENEMIES } from '../../content/enemies.js';
import { addStatus, emit, gainBlock, loseHp, runEffects, targetsOf } from '../effects.js';
import { addGauge, gaugeOf } from '../gauges.js';
import { alive, has, isOurs, stacks, val } from '../values.js';
import { canHold, markHeld } from './hold.js';

const CAP = 8;
/** 雪到这么厚，踩上去才挨冻。 */
const DEEP = 3;
const NEED = { normal: 3, elite: 4, boss: 5 };
const FROZEN_BOOST = 1.5;
const QUIET_BLOCK = 3;
const THAW = { rate: 0.12, boss: 25 };

const stateOf = (battle) => battle.ops.sbell;
export const snowOf = (battle) => gaugeOf(battle, 'snow');
export const isFrozen = (foe) => Boolean(foe) && stacks(foe, 'frozen') > 0;
/** 静默：这回合至多打 1 张攻击牌。 */
export const isQuiet = (battle) => battle.attacks <= 1;
const needOf = (foe) => NEED[ENEMIES.get(foe.id).kind] + (foe.thaws || 0);

/** 积雪加几层；有无垠的雪景时每多一层全场掉血。 */
export function addSnow(ctx, n) {
  const { battle } = ctx;
  const room = has(battle, 'deepSnow') ? n : Math.min(n, CAP - snowOf(battle));
  const gained = room > 0 ? addGauge(ctx, 'snow', room) : 0;
  const { flurry = 0 } = battle.rules;
  if (!flurry) return;
  for (let i = 0; i < gained; i += 1) {
    for (const foe of alive(battle)) loseHp(ctx, foe, flurry > 1 && isFrozen(foe) ? 4 : 2, 'snow');
  }
}

/** 冻住。刚动弹不得过的敌人冻不住，寒冷停在差 1 层。 */
function freeze(ctx, foe, force = false) {
  if (isFrozen(foe) || foe.hp <= 0) return;
  if (!force && !canHold(ctx.battle, foe)) {
    addStatus(ctx, foe, 'cold', needOf(foe) - 1 - stacks(foe, 'cold'));
    return;
  }
  if (stacks(foe, 'cold') && !has(ctx.battle, 'winter')) addStatus(ctx, foe, 'cold', -stacks(foe, 'cold'));
  addStatus(ctx, foe, 'frozen', 1);
}

export function addCold(ctx, foe, n) {
  if (foe.hp <= 0 || n <= 0 || isFrozen(foe)) return;
  addStatus(ctx, foe, 'cold', n);
  if (stacks(foe, 'cold') >= needOf(foe)) freeze(ctx, foe);
}

/** 踩一次雪。 */
function trample(ctx, foe, cold = 1) {
  const n = snowOf(ctx.battle);
  if (!n || foe.hp <= 0) return;
  emit(ctx, { type: 'trample', who: foe.uid, n });
  loseHp(ctx, foe, n, 'snow');
  if (n >= DEEP) addCold(ctx, foe, cold);
}

/** 解冻：下次要多冻一层；冰里的礼物这时候炸。 */
function thaw(ctx, foe) {
  const { battle } = ctx;
  addStatus(ctx, foe, 'frozen', -stacks(foe, 'frozen'));
  foe.thaws = (foe.thaws || 0) + 1;
  if (foe.gift) {
    foe.gift = false;
    runEffects({ ...ctx, target: foe }, [{ op: 'detonate', rate: 2 }]);
  }
  const { thawing = 0 } = battle.rules;
  if (!thawing) return;
  const n = foe.boss ? Math.min(THAW.boss, Math.round(foe.maxHp * THAW.rate)) : Math.round(foe.maxHp * THAW.rate);
  loseHp(ctx, foe, n, 'snow');
  if (thawing > 1) for (const other of alive(battle)) if (other !== foe) loseHp(ctx, other, Math.floor(n / 2), 'snow');
}

export const SBELL_MECH = {
  code: 'sbell',
  gauges: { snow: { name: '积雪', text: '敌人每次行动前踩雪，失去等同层数的生命；3 层起还会挨冻。平时最多 8 层。' } },
  statuses: {
    cold: { name: '寒冷', debuff: true, text: '叠满就冻结：一般敌人 3 层，强敌 4 层，首领 5 层，每冻过一次多要 1 层。' },
    frozen: { name: '冻结', debuff: true, text: '跳过下一次行动，期间受到的攻击伤害增加 50%。' },
  },
  aimed: ['ring', 'cold', 'freeze', 'gift'],

  ops: {
    snow: (ctx, fx) => addSnow(ctx, val(fx.n, ctx.up) + (ctx.card?.waited || 0) * (fx.waited || 0)),
    /** 摇铃：雪够厚就打所有敌人。 */
    ring: (ctx, fx) => runEffects(ctx, [{ op: 'hit', n: fx.n, to: snowOf(ctx.battle) >= val(fx.need, ctx.up) ? 'foes' : 'foe' }]),
    cold(ctx, fx) {
      const list = fx.to === 'weakest' ? alive(ctx.battle).sort((a, b) => a.hp - b.hp).slice(0, 1) : targetsOf(ctx, fx.to);
      for (const foe of list) addCold(ctx, foe, val(fx.n, ctx.up));
    },
    /** 圣女的注视：首领只挨冻。 */
    freeze(ctx, fx) {
      for (const foe of targetsOf(ctx, fx.to)) {
        if (foe.boss) addCold(ctx, foe, fx.n);
        else freeze(ctx, foe, true);
      }
    },
    /** 花积雪，花掉几层记在 melted。n 是最多花几层，keep 是留下几层，都不写就花光。 */
    melt(ctx, fx) {
      const most = Math.max(0, snowOf(ctx.battle) - (val(fx.keep, ctx.up) || 0));
      const n = Math.min(most, val(fx.n, ctx.up) ?? most);
      addGauge(ctx, 'snow', -n);
      ctx.melted = n;
    },
    refreeze: (ctx) => addSnow(ctx, ctx.melted || 0),
    trample(ctx, fx) {
      const times = isQuiet(ctx.battle) ? 2 : 1;
      for (let i = 0; i < times; i += 1) alive(ctx.battle).forEach((foe) => trample(ctx, foe, val(fx.n, ctx.up)));
    },
    /** 这回合敌人踩雪算两次。 */
    slippery: ({ battle }) => { stateOf(battle).slippery = true; },
    /** 静候：之后再打攻击牌会踩掉雪。 */
    hush: ({ battle }) => { stateOf(battle).hush = true; },
    /** 铃音吹雪：下回合敌人踩过雪，从弃牌堆回到牌堆顶。 */
    /** 冰里的礼物：埋一颗炸弹，目标解冻时立刻炸，伤害翻倍。 */
    gift(ctx, fx) {
      runEffects(ctx, [{ op: 'plant', n: fx.n, left: fx.left }]);
      if (ctx.target?.hp > 0) ctx.target.gift = true;
    },
    echoBell: ({ battle, card }) => { stateOf(battle).bells = [...new Set([...stateOf(battle).bells, card.uid])]; },
    moreSnow: (ctx, fx) => { stateOf(ctx.battle).daily += val(fx.n, ctx.up); },
  },

  says: {
    snow: (env, fx) => ['积雪 +', env.number(val(fx.n, env.up) + (env.card?.waited || 0) * (fx.waited || 0)), ...(fx.waited ? ['，每在手里留过一回合再多 ', env.number(fx.waited)] : [])],
    ring: (env, fx) => ['造成 ', env.number(env.damage(fx.n)), ' 点伤害；积雪不低于 ', env.number(val(fx.need, env.up)), ' 层就打所有敌人'],
    cold: (env, fx) => [fx.to === 'weakest' ? '生命最低的敌人' : env.whom(fx.to), '寒冷 +', env.number(val(fx.n, env.up))],
    freeze: (env, fx) => ['目标立刻冻结；首领改为寒冷 +', env.number(fx.n)],
    melt(env, fx) {
      const [n, keep] = [val(fx.n, env.up), val(fx.keep, env.up)];
      if (n) return ['花掉最多 ', env.number(n), ' 层积雪'];
      return keep ? ['花掉积雪，留下 ', env.number(keep), ' 层'] : ['花光积雪'];
    },
    refreeze: () => ['花掉的积雪还回来'],
    trample: (env, fx) => ['所有敌人立刻踩一次雪，这回合至多打过 1 张攻击牌就踩两次', ...(val(fx.n, env.up) > 1 ? ['，寒冷翻倍'] : [])],
    slippery: () => ['这回合敌人踩雪算两次'],
    hush: () => ['这回合再打攻击牌，每张失去 2 层积雪'],
    gift: (env, fx) => ['给目标埋 1 颗伤害 ', env.number(fx.n), ` 的炸弹，${fx.left} 回合后爆炸；它解冻时立刻爆炸，伤害翻倍`],
    echoBell: () => ['敌人踩雪后，这张牌回到抽牌堆顶'],
    moreSnow: (env, fx) => ['之后每回合多积 ', env.number(val(fx.n, env.up)), ' 层雪'],
  },
  briefs: {
    snow: (env, fx) => ({ id: 'snow', label: '积雪', n: val(fx.n, env.up) + (env.card?.waited || 0) * (fx.waited || 0), plus: Boolean(fx.waited) }),
    ring: (env, fx) => ({ id: 'hit', label: '伤害', n: env.damage(fx.n), plus: true }),
    cold: (env, fx) => ({ id: 'cold', label: '寒冷', n: val(fx.n, env.up), scope: fx.to === 'foes' ? '全体' : '' }),
    freeze: () => ({ id: 'frozen', label: '冻结', n: null }),
    melt: (env, fx) => ({ id: 'snow', label: '花积雪', n: val(fx.n, env.up) ?? null, cost: true }),
    refreeze: () => ({ id: 'snow', label: '返还', n: null }),
    trample: () => ({ id: 'snow', label: '踩雪', n: null, scope: '全体' }),
    slippery: () => ({ id: 'snow', label: '踩雪', n: null, times: 2 }),
    hush: () => ({ id: 'snow', label: '攻击掉雪', n: 2, cost: true }),
    gift: (env, fx) => ({ id: 'bomb', label: '炸弹', n: fx.n, plus: true }),
    echoBell: () => ({ id: 'recover', label: '回堆顶', n: null }),
    moreSnow: (env, fx) => ({ id: 'snow', label: '积雪', n: val(fx.n, env.up), lead: '每回合' }),
  },

  counts: {
    melted: { text: '每花掉一层', count: (ctx) => ctx.melted || 0 },
    snow: { text: '每有一层积雪', count: ({ battle }) => snowOf(battle) },
  },
  conditions: {
    quiet: { text: '若这回合至多打过 1 张攻击牌', test: ({ battle }) => isQuiet(battle) },
    foeFrozen: { text: '若目标冻结', test: ({ target }) => isFrozen(target) },
    foeWarm: { text: '若目标没有冻结', test: ({ target }) => Boolean(target) && !isFrozen(target) },
    snowDeep: { text: '若积雪超过 8 层', test: ({ battle }) => snowOf(battle) > CAP },
  },

  hooks: {
    start: ({ battle }) => { battle.ops.sbell = { slippery: false, hush: false, quiet: false, daily: 0, bells: [], saved: false }; },
    wake(ctx) {
      const state = stateOf(ctx.battle);
      Object.assign(state, { slippery: false, hush: false });
      addSnow(ctx, 1 + state.daily);
    },
    playAttack(ctx) { if (stateOf(ctx.battle).hush) addGauge(ctx, 'snow', -2); },
    /** 压枝打出去以后，等过的回合清零。 */
    play({ battle, played }) {
      if (played?.waited) battle.discard = battle.discard.map((card) => (card.uid === played.uid ? { ...card, waited: 0 } : card));
    },
    turnEnd(ctx) {
      const state = stateOf(ctx.battle);
      state.quiet = isQuiet(ctx.battle);
      if (!state.quiet) return;
      gainBlock(ctx, ctx.battle.me, QUIET_BLOCK);
      addSnow(ctx, 1);
    },
    /** 留在手里的牌记下等了几回合。 */
    lateEnd({ battle }) { battle.hand = battle.hand.map((card) => (card.id === 'sbell_bough' ? { ...card, waited: (card.waited || 0) + 1 } : card)); },
    keepBlock: ({ battle }) => (has(battle, 'mount') && stateOf(battle).quiet ? 1 : null),
    skipAct(ctx, foe) {
      const { battle } = ctx;
      const state = stateOf(battle);
      const frozen = isFrozen(foe);
      if (!frozen || has(battle, 'winter')) for (let i = state.slippery ? 2 : 1; i > 0; i -= 1) trample(ctx, foe);
      const bell = battle.discard.find((card) => state.bells.includes(card.uid));
      if (bell && snowOf(battle)) {
        battle.discard = battle.discard.filter((card) => card !== bell);
        battle.draw.push(bell);
        state.bells = state.bells.filter((uid) => uid !== bell.uid);
        ctx.events.push({ type: 'to_top', uid: bell.uid });
      }
      // 踩雪时才冻上的，拦的是下一次行动。
      if (!frozen || foe.hp <= 0) return null;
      markHeld(battle, foe);
      thaw(ctx, foe);
      return '冻结';
    },
    damage: ({ battle }, src, target) => (isFrozen(target) && target !== battle.me && (isOurs(battle, src) || src.uid === 'bomb') ? { mul: FROZEN_BOOST } : null),
    /** 圣山的祝福：每场一次，留 1 点生命，全场冻住。 */
    fatal(ctx) {
      const state = stateOf(ctx.battle);
      if (state.saved) return null;
      state.saved = true;
      ctx.battle.me.hp = 1;
      emit(ctx, { type: 'blessing' });
      alive(ctx.battle).forEach((foe) => freeze(ctx, foe, true));
      return true;
    },
  },

  view: ({ battle }) => [{
    id: 'snow', name: '积雪', n: snowOf(battle), max: has(battle, 'deepSnow') ? null : CAP, quiet: isQuiet(battle), text: '敌人行动前踩雪，失去这么多生命。',
  }],
  rate({ battle }) {
    const chill = alive(battle).reduce((sum, foe) => sum + stacks(foe, 'cold') * 3 + (isFrozen(foe) ? 6 : 0), 0);
    const steps = stateOf(battle).slippery ? snowOf(battle) * alive(battle).length * 0.9 : 0;
    return steps + snowOf(battle) * (2.2 + alive(battle).length * 1.6) + chill + (isQuiet(battle) ? 10 : 0) + stateOf(battle).daily * 14 + (stateOf(battle).saved ? 0 : 8);
  },
};
