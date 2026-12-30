/**
 * 缪尔赛思：流形。水做的分身照着一个人站在场上，每回合这个人打出的第一张牌，它用一半的数值再演一遍。
 * 照着近战的替玩家挡伤害，照着远程的重演攻击时多打一段；照着敌人时把那名敌人的攻击还给它。
 */
import { HAND_MAX } from '../../content/balance.js';
import { askChoice } from '../ask.js';
import { emit, loseHp, runEffects } from '../effects.js';
import { drawCards } from '../hand.js';
import { nextMove } from '../intent.js';
import { pickOne } from '../rng.js';
import { alliesOf, changeAllyHp, summon } from '../summons.js';
import { face, willAttack } from '../traits.js';
import { alive, baseHit, finalHit, has, val } from '../values.js';

const FLOW = 'flow';
export const FLOW_HP = 14;
const NEAR = new Set(['pioneer', 'warrior', 'tank', 'special']);
/** 重演只算伤害、护盾、回复、层数，以及各位机制里同类的效果；抽牌、回费、选牌、消耗都不算。 */
const ECHO = new Set([
  'hit', 'block', 'heal', 'status', 'lose', 'burst', 'shoot', 'plant', 'unsheathe', 'sword', 'taunt', 'venom', 'onset', 'numb',
  'snow', 'cold', 'raise', 'plume', 'pass', 'ring', 'cull', 'mow', 'contagion', 'trample',
]);

const stateOf = (battle) => battle.ops.mlyss;
export const flowOf = (battle) => alliesOf(battle, FLOW)[0] || null;
const meKey = (run) => run.squad.find((member) => member.code === 'mlyss').key;
const foeOf = (battle) => alive(battle).find((foe) => foe.uid === stateOf(battle).form) || null;

function isNear(run) {
  const { battle } = run;
  if (has(battle, 'faces') || foeOf(battle)) return true;
  const member = run.squad.find((item) => item.key === stateOf(battle).form);
  return Boolean(member) && member.code !== 'mlyss' && NEAR.has(member.profession);
}
const isFar = (run) => has(run.battle, 'faces') || !isNear(run);

function setForm(ctx, form) {
  const state = stateOf(ctx.battle);
  if (state.form === form) return;
  state.form = form;
  emit(ctx, { type: 'flow_form', form });
}

function condense(ctx, talent = true) {
  const { battle } = ctx;
  if (flowOf(battle)) return;
  stateOf(battle).back = 0;
  summon(ctx, FLOW, { hp: FLOW_HP });
  if (talent) drawCards(ctx, 1);
}

function mend(ctx, n) {
  const flow = flowOf(ctx.battle);
  if (flow) changeAllyHp(ctx, flow, Math.min(n, flow.maxHp - flow.hp));
}

const halve = (n) => {
  if (Array.isArray(n)) return n.map(halve);
  return typeof n === 'number' ? Math.ceil(n / 2) : n;
};
const halfPer = (per) => ({ ...per, n: [per.n].flat().map((n) => n / 2) });
const thin = (fx) => ({
  ...fx, ...(fx.n === undefined ? {} : { n: halve(fx.n) }), ...(fx.per ? { per: halfPer(fx.per) } : {}),
});

/** 流形把一张牌演一遍：数值减半，不算打出牌，也不会再引出重演。 */
export function replayCard(ctx, card, { whole = false, target = null } = {}) {
  const { run, battle, events } = ctx;
  const flow = flowOf(battle);
  const foes = alive(battle);
  const def = face(card);
  if (!flow || !foes.length || battle.over || def.kind === 'power' || def.unplayable) return;
  const list = def.fx.filter((fx) => ECHO.has(fx.op) && !(fx.op === 'lose' && fx.to === 'self'));
  if (!list.length) return;
  const full = whole || has(battle, 'twin');
  const foe = target?.hp > 0 ? target : pickOne(run, foes);
  events.push({
    type: 'play', uid: card.uid, id: card.id, by: flow.uid, with: null, act: def.kind === 'attack' ? 'attack' : 'skill',
    target: foe.uid, cost: 0, energy: battle.energy, again: 1,
  });
  const mine = {
    run, battle, events, src: battle.me, target: foe, up: card.up, power: card.power, card, key: card.key, by: flow.uid, act: 'attack', spent: 0, tossed: 0,
    depth: (ctx.depth || 0) + 1, again: 1, moreTimes: def.kind === 'attack' && isFar(run) ? 1 : 0,
  };
  runEffects(mine, full ? list : list.map((fx) => thinFor(fx, card.up)));
  const { endless = 0 } = battle.rules;
  if (!endless || battle.over || !flowOf(battle)) return;
  if (flow.hp >= flow.maxHp) drawCards(ctx, 1);
  else mend(ctx, 3);
}

const thinFor = (fx, up) => {
  const out = thin(fx);
  if (out.per) out.per.n = out.per.n[up ? out.per.n.length - 1 : 0];
  return out;
};

/** 用流形的手打这名敌人：没有自己的攻势，只看目标。 */
function flowHit(ctx, foe, n, times = 1) {
  const flow = flowOf(ctx.battle);
  if (!flow || n <= 0) return;
  runEffects({ ...ctx, src: flow, target: foe, by: flow.uid, act: 'attack', card: null, up: false, power: 1 }, [{ op: 'hit', n, times }]);
}

/** 把敌人正要用的攻击照样打给它自己。 */
function giveBack(ctx, foe, rate) {
  const { run, battle } = ctx;
  for (const fx of nextMove(foe).fx.filter((item) => item.op === 'hit')) {
    const n = finalHit(run, foe, null, baseHit({ ...ctx, src: foe, target: battle.me, up: false, power: 1, card: null, key: '' }, fx));
    flowHit(ctx, foe, Math.ceil(n * rate), val(fx.times, false) || 1);
  }
}

const formOptions = (run) => [
  ...run.squad.map(({ key, name, profession }) => (
    { id: key, name, text: key === meKey(run) || !NEAR.has(profession) ? '重演攻击时多打一段' : '替你挡伤害' }
  )),
  ...alive(run.battle).map((foe) => ({ id: foe.uid, name: '', text: '把它的攻击打还给它，也替你挡伤害' })),
];

export const MLYSS_MECH = {
  code: 'mlyss',
  aimed: ['sample', 'standIn', 'pressure'],

  ops: {
    shape: (ctx, fx, rest) => askChoice(ctx, {
      zone: 'option', mode: 'shape', text: '流形照着谁', options: formOptions(ctx.run), min: 1, max: 1, data: { again: Boolean(val(fx.again, ctx.up)) },
    }, rest),
    sample: (ctx) => { if (ctx.target?.hp > 0) setForm(ctx, ctx.target.uid); },
    mend(ctx, fx) {
      if (val(fx.wake, ctx.up) && !flowOf(ctx.battle)) condense(ctx);
      else mend(ctx, val(fx.n, ctx.up));
    },
    /** 流形失去生命。 */
    sip(ctx, fx) {
      const flow = flowOf(ctx.battle);
      if (flow) changeAllyHp(ctx, flow, -val(fx.n, ctx.up));
    },
    moreReplay: (ctx, fx) => { stateOf(ctx.battle).left += val(fx.n, ctx.up); },
    resetReplay: (ctx) => { stateOf(ctx.battle).left = Math.max(1, stateOf(ctx.battle).left); },
    /** 这回合每张牌都重演。 */
    confluence: (ctx) => { stateOf(ctx.battle).every = true; },
    /** 水压：伤害等于流形现在的生命。 */
    pressure(ctx) {
      const flow = flowOf(ctx.battle);
      if (flow) runEffects(ctx, [{ op: 'hit', n: 0, per: { what: 'flowHp', n: 1 } }]);
    },
    /** 接下来几回合开始时各多 1 点费用。 */
    moist: (ctx, fx) => { stateOf(ctx.battle).moist = [...stateOf(ctx.battle).moist, val(fx.n, ctx.up)]; },
    /** 水镜拔刀：流形照着刚才那一刀再来一次。 */
    flowCut: (ctx, fx) => flowHit(ctx, ctx.target, Math.ceil(((fx.n + (ctx.drawn || 0) * fx.more) * val(fx.rate, ctx.up)) / 100)),
    /** 双倍快乐：这回合每颗子弹都重演。 */
    flowBullets: (ctx) => { stateOf(ctx.battle).bullets = true; },
    mirror(ctx, fx, rest) {
      const cards = ctx.battle.hand.filter((card) => face(card).kind !== 'power');
      if (!cards.length || !flowOf(ctx.battle)) return null;
      return askChoice(ctx, { zone: 'look', mode: 'mirror', text: '选一张让流形演一遍', cards, min: 1, max: 1 }, rest);
    },
    aftertaste(ctx) {
      const { battle } = ctx;
      const card = battle.discard.find((item) => item.uid === stateOf(battle).last);
      if (!card || battle.hand.length >= HAND_MAX) return;
      battle.discard = battle.discard.filter((item) => item !== card);
      battle.hand.push(card);
      ctx.events.push({ type: 'recover', uid: card.uid });
    },
    /** 替你赴约：目标的攻击全额打给它自己，不是首领就不能行动。 */
    standIn(ctx) {
      const foe = ctx.target;
      condense(ctx, false);
      giveBack(ctx, foe, 1);
      if (foe.hp > 0) runEffects(ctx, [{ op: 'stun' }]);
    },
    /** 冰封的溪流：流形散开，有几点生命就给全体几点伤害。 */
    burstFlow(ctx) {
      const flow = flowOf(ctx.battle);
      if (!flow) return;
      const n = flow.hp;
      changeAllyHp(ctx, flow, -n);
      for (const foe of alive(ctx.battle)) loseHp(ctx, foe, n, 'effect');
    },
    flowHits: (ctx, fx) => {
      for (let i = 0; i < val(fx.times, ctx.up); i += 1) if (alive(ctx.battle).length) flowHit(ctx, pickOne(ctx.run, alive(ctx.battle)), fx.n);
    },
  },

  picks: {
    shape(ctx, [chosen], ask) {
      if (chosen) setForm(ctx, chosen.id);
      if (ask.data.again) stateOf(ctx.battle).left = Math.max(1, stateOf(ctx.battle).left);
    },
    mirror(ctx, [chosen]) { if (chosen) replayCard(ctx, chosen); },
  },

  says: {
    shape: (env, fx) => ['选流形照着谁', ...(val(fx.again, env.up) ? ['，这回合可以再重演一次'] : [])],
    sample: () => ['流形改为照着目标'],
    mend: (env, fx) => ['流形恢复 ', env.number(val(fx.n, env.up)), ' 点生命', ...(val(fx.wake, env.up) ? ['，散着就立刻凝出来'] : [])],
    sip: (env, fx) => ['流形失去 ', env.number(val(fx.n, env.up)), ' 点生命'],
    moreReplay: (env, fx) => ['这回合流形多重演 ', env.number(val(fx.n, env.up)), ' 张牌'],
    resetReplay: () => ['这回合流形可以再重演一次'],
    confluence: () => ['这回合打出的每张牌，流形都重演'],
    pressure: () => ['造成等同于流形当前生命的伤害'],
    moist: (env, fx) => ['接下来 ', env.number(val(fx.n, env.up)), ' 回合开始时，各得 1 点费用'],
    flowCut: (env, fx) => ['流形照样再来一刀', ...(val(fx.rate, env.up) < 100 ? ['，伤害减半'] : [])],
    flowBullets: () => ['这回合流形重演每一颗子弹'],
    mirror: () => ['选一张手牌让流形演一遍，牌留在手里'],
    aftertaste: () => ['拿回弃牌堆里最近被重演过的牌'],
    standIn: () => ['目标正要用的攻击由流形抢先打给它自己，目标跳过下一次行动，首领除外'],
    burstFlow: () => ['流形散开，它有几点生命，所有敌人就失去几点'],
    flowHits: (env, fx) => ['流形随机打 ', env.number(val(fx.times, env.up)), ' 次，每次 ', env.number(fx.n), ' 点伤害'],
  },
  briefs: {
    shape: () => ({ id: 'flow', label: '换流形照着谁', n: null }),
    sample: () => ({ id: 'flow', label: '流形照着它', n: null }),
    mend: (env, fx) => ({ id: 'flow', label: '流形恢复', n: val(fx.n, env.up) }),
    sip: (env, fx) => ({ id: 'flow', label: '流形失血', n: val(fx.n, env.up), cost: true }),
    moreReplay: (env, fx) => ({ id: 'flow', label: '重演', n: val(fx.n, env.up), plus: true }),
    resetReplay: () => ({ id: 'flow', label: '再重演', n: null }),
    confluence: () => ({ id: 'flow', label: '每张牌都重演', n: null }),
    pressure: () => ({ id: 'hit', label: '按流形血量打', n: null }),
    moist: (env, fx) => ({ id: 'energy', label: '每回合', n: 1, times: val(fx.n, env.up) }),
    flowCut: () => ({ id: 'flow', label: '流形再一刀', n: null }),
    flowBullets: () => ({ id: 'flow', label: '重演子弹', n: null }),
    mirror: () => ({ id: 'flow', label: '重演手牌', n: 1 }),
    aftertaste: () => ({ id: 'recover', label: '拿回', n: 1 }),
    standIn: () => ({ id: 'flow', label: '攻击还给它', n: null }),
    burstFlow: () => ({ id: 'flow', label: '失去流形血量', n: null, scope: '全体' }),
    flowHits: (env, fx) => ({ id: 'hit', label: '', scope: '随机', n: fx.n, times: val(fx.times, env.up) }),
  },

  counts: {
    flowHp: { text: '流形每有 1 点生命', count: ({ battle }) => flowOf(battle)?.hp || 0 },
  },
  conditions: {
    hasFlow: { text: '若流形在场', test: ({ battle }) => Boolean(flowOf(battle)) },
    noFlow: { text: '若流形散着', test: ({ battle }) => !flowOf(battle) },
    fresh: { text: '若流形这回合还没重演过', test: ({ battle }) => Boolean(flowOf(battle)) && stateOf(battle).done === 0 },
    near: { text: '若流形是近战形', test: ({ run }) => Boolean(flowOf(run.battle)) && isNear(run) },
    far: { text: '若流形是远程形', test: ({ run }) => Boolean(flowOf(run.battle)) && isFar(run) },
  },

  hooks: {
    start({ battle, run }) {
      const mate = run.squad.find((member) => member.code !== 'mlyss');
      battle.ops.mlyss = { form: (mate || run.squad[0]).key, left: 0, done: 0, played: 0, every: false, back: 0, last: null, bullets: false, moist: [] };
    },
    battleStart: (ctx) => condense(ctx),
    turnStart(ctx) {
      const state = stateOf(ctx.battle);
      Object.assign(state, { left: 1, done: 0, played: 0, every: false, bullets: false });
      const { battle } = ctx;
      if (state.moist.length) {
        battle.energy += state.moist.length;
        ctx.events.push({ type: 'energy', n: state.moist.length, value: battle.energy, by: ctx.by, act: ctx.act });
        state.moist = state.moist.map((left) => left - 1).filter((left) => left > 0);
      }
      if (state.back && state.back <= ctx.battle.turn) condense(ctx);
    },
    /** 开源节流：流形照着的人，每回合头几张牌便宜 1。 */
    cost({ battle }, card) {
      const { form, played } = stateOf(battle);
      return card.key && card.key === form && played < (battle.rules.thrift || 0) ? -1 : null;
    },
    play(ctx) {
      const { battle, played, target } = ctx;
      const state = stateOf(battle);
      if (!played) return;
      const always = state.every || (state.bullets && played.id === 'bullet');
      if (played.key !== state.form) {
        if (always) echo(ctx, played, target);
        return;
      }
      state.played += 1;
      if (always) echo(ctx, played, target);
      else if (state.left > 0 && flowOf(battle) && face(played).kind !== 'power') {
        state.left -= 1;
        echo(ctx, played, target);
      }
    },
    turnEnd(ctx) {
      const foe = foeOf(ctx.battle);
      if (foe && flowOf(ctx.battle) && willAttack(foe)) giveBack(ctx, foe, has(ctx.battle, 'twin') ? 1 : 0.5);
    },
    absorb(ctx, unit, n) {
      const flow = flowOf(ctx.battle);
      if (!flow || !isNear(ctx.run)) return null;
      const taken = Math.min(flow.hp, n);
      changeAllyHp(ctx, flow, -taken, 'guard');
      return taken;
    },
    /** 照着的敌人倒下，变回照着自己。 */
    kill(ctx) {
      if (stateOf(ctx.battle).form === ctx.target?.uid) setForm(ctx, meKey(ctx.run));
    },
    allyDown(ctx) {
      const { battle } = ctx;
      if (ctx.ally?.id !== FLOW) return;
      const { spring = 0 } = battle.rules;
      // 敌人回合里散的，隔一个完整的我方回合再回来。
      stateOf(battle).back = battle.turn + (spring > 1 ? 1 : 2);
      if (!spring) return;
      for (const foe of alive(battle)) loseHp(ctx, foe, 9, 'effect');
      if (battle.acting || battle.ending) return;
      battle.energy += 1;
      ctx.events.push({ type: 'energy', n: 1, value: battle.energy, by: ctx.by, act: ctx.act });
    },
  },

  view({ battle }) {
    const flow = flowOf(battle);
    const { form, left, back, every } = stateOf(battle);
    return [{
      id: 'flow', name: '流形', n: flow?.hp || 0, max: flow?.maxHp || FLOW_HP, form, left: every ? 99 : left, back: flow ? 0 : Math.max(0, back - battle.turn),
      text: '它会把照着的人每回合第一张牌再演一遍。',
    }];
  },
  rate(run) {
    const { battle } = run;
    const flow = flowOf(battle);
    return flow ? 6 + flow.hp * (isNear(run) ? 0.9 : 0.35) + (stateOf(battle).left > 0 ? 1 : 0) : 0;
  },
  /** 电脑玩家：队友优先；单人时有重手的敌人就照着它，不然照着自己。 */
  answer(run, ask) {
    if (ask.mode === 'mirror') {
      const cost = (card) => [face(card).cost].flat()[0];
      return { uids: [[...ask.cards].sort((a, b) => (Number(cost(b)) || 0) - (Number(cost(a)) || 0))[0].uid] };
    }
    const heavy = alive(run.battle).find((foe) => willAttack(foe) && run.squad.length === 1);
    return { ids: [heavy?.uid || (run.squad.find((member) => member.code !== 'mlyss') || run.squad[0]).key] };
  },
};

function echo(ctx, card, target) {
  const state = stateOf(ctx.battle);
  if (!flowOf(ctx.battle)) return;
  state.done += 1;
  state.last = card.uid;
  replayCard(ctx, card, { target });
}

