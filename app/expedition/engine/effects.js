/**
 * 效果结算。牌、敌人动作、收藏品和持续效果都是一串 { op, ... }，在这里逐条执行，边执行边记事件。
 *
 * 一条效果的字段：n 数值，times 段数，to 对谁（foe 目标、foes 全体对手、random 随机一名、self 自己、allies 全体敌人），
 * per 随局面增加，when 条件不满足就跳过，pierce 无视护盾。
 * ctx：run、battle、events、src 出手的单位、target 选中的目标、up 是否精修、power 干员强度、card 打出的牌、picked 选中的牌、pickMode 怎么处理它们。
 */
import { STATUSES } from '../content/keywords.js';
import { HAND_MAX, PLAY_CAP } from '../content/balance.js';
import { shuffle, pickOne } from './rng.js';
import { fire } from './triggers.js';
import { alive, baseHit, CONDITIONS, finalHit, modOf, perBonus, scaled, stacks, val } from './values.js';

function targetsOf(ctx, to = 'foe') {
  const { battle, src, target } = ctx;
  if (to === 'self') return [src];
  if (to === 'allies') return alive(battle);
  if (src !== battle.me) return battle.me.hp > 0 ? [battle.me] : [];
  if (to === 'foe') return target && target.hp > 0 ? [target] : [];
  const foes = alive(battle);
  if (to === 'random') return foes.length ? [pickOne(ctx.run, foes)] : [];
  return foes;
}

/** 生命归零：玩家先看有没有保命的收藏品；敌人倒下触发 kill。 */
function fall(ctx, unit) {
  const { run, battle, events } = ctx;
  if (unit !== battle.me) {
    unit.block = 0;
    events.push({ type: 'death', who: unit.uid });
    run.stats.kills += 1;
    fire(ctx, 'kill');
    return;
  }
  const needle = run.relics.find((relic) => relic.id === 'needle' && !relic.used);
  if (!needle) {
    battle.over = 'lose';
    events.push({ type: 'death', who: 'me' });
    return;
  }
  needle.used = true;
  unit.hp = Math.max(1, Math.round(unit.maxHp * modOf(run, 'revive')));
  events.push({ type: 'relic', id: 'needle' }, { type: 'heal', who: 'me', n: unit.hp, hp: unit.hp });
}

/** 直接失去生命，不看护盾。why：burn 灼燃、thorns 反击、effect 牌或收藏品。 */
export function loseHp(ctx, unit, n, why) {
  if (unit.hp <= 0 || n <= 0) return;
  unit.hp = Math.max(0, unit.hp - n);
  ctx.events.push({ type: 'lose', who: unit.uid, n, hp: unit.hp, why });
  if (unit.hp <= 0) fall(ctx, unit);
  else if (unit === ctx.battle.me) fire(ctx, 'hurt');
}

/** 打出一段攻击：先扣护盾再扣生命，然后结算反击。 */
function strike(ctx, unit, fx, index, count) {
  const { run, battle, src, events } = ctx;
  const n = finalHit(run, src, unit, baseHit({ ...ctx, target: unit }, fx));
  const blocked = fx.pierce ? 0 : Math.min(unit.block, n);
  unit.block -= blocked;
  const lost = Math.min(unit.hp, n - blocked);
  unit.hp -= lost;
  events.push({ type: 'hit', from: src.uid, to: unit.uid, n, blocked, lost, hp: unit.hp, block: unit.block, index, count });
  if (src === battle.me) run.stats.damage += lost;

  if (unit.hp <= 0) fall(ctx, unit);
  else if (lost && unit === battle.me) fire(ctx, 'hurt');
  if (stacks(unit, 'thorns') > 0 && !battle.over) loseHp(ctx, src, stacks(unit, 'thorns'), 'thorns');
}

/** 加减一种状态。敌人回合里刚给玩家挂上的易伤、虚弱当回合不减。 */
export function addStatus(ctx, unit, id, n) {
  if (!n || unit.hp <= 0) return;
  const before = stacks(unit, id);
  const value = before + n;
  if (value === 0) delete unit.status[id];
  else unit.status[id] = value;
  if (!before && ctx.battle.acting && unit === ctx.battle.me) unit.fresh[id] = true;
  ctx.events.push({ type: 'status', who: unit.uid, id, n, value });
}

export function gainBlock(ctx, unit, n) {
  if (n <= 0 || unit.hp <= 0) return;
  unit.block += n;
  ctx.events.push({ type: 'block', who: unit.uid, n, value: unit.block });
}

export function healUnit(ctx, unit, n) {
  if (n <= 0 || unit.hp <= 0) return;
  const gained = Math.min(n, unit.maxHp - unit.hp);
  unit.hp += gained;
  ctx.events.push({ type: 'heal', who: unit.uid, n: gained, hp: unit.hp });
  if (unit === ctx.battle.me) fire(ctx, 'heal');
}

/** 抽牌：抽牌堆空了就把弃牌堆洗回去；手牌满了不再抽。这回合打牌太多也不再抽，并提示一次。 */
export function drawCards(ctx, count) {
  const { run, battle, events } = ctx;
  if (battle.played >= PLAY_CAP) {
    if (!battle.drawStopped) events.push({ type: 'draw_stop', n: PLAY_CAP });
    battle.drawStopped = true;
    return;
  }
  for (let i = 0; i < count && battle.hand.length < HAND_MAX; i += 1) {
    if (!battle.draw.length) {
      if (!battle.discard.length) return;
      battle.draw = shuffle(run, battle.discard);
      battle.discard = [];
      events.push({ type: 'shuffle', count: battle.draw.length });
      fire(ctx, 'shuffle');
    }
    const card = battle.draw.pop();
    battle.hand.push(card);
    events.push({ type: 'draw', uid: card.uid });
  }
}

export function exhaustCard(ctx, card) {
  ctx.battle.exhaust.push(card);
  ctx.events.push({ type: 'exhaust', uid: card.uid });
  fire(ctx, 'exhaust');
}

function discardCard(ctx, card) {
  ctx.battle.discard.push(card);
  ctx.events.push({ type: 'discard', uid: card.uid, why: 'effect' });
  fire(ctx, 'discard');
}

/** 施加给对手的层数，算上收藏品的加成。 */
function statusAmount(ctx, fx) {
  const bonus = { burn: 'burnPlus', bind: 'bindPlus' }[fx.id];
  const extra = bonus && ctx.src === ctx.battle.me && fx.to !== 'self' ? modOf(ctx.run, bonus) : 0;
  return val(fx.n, ctx.up) + extra;
}

const amountOf = (ctx, fx) => scaled(fx.n, ctx) + perBonus(ctx, fx.per);

const OPS = {
  hit(ctx, fx) {
    const times = val(fx.times, ctx.up) || 1;
    for (let i = 0; i < times; i += 1) {
      for (const unit of targetsOf(ctx, fx.to)) {
        if (ctx.src.hp <= 0 || ctx.battle.over) return;
        if (unit.hp > 0) strike(ctx, unit, fx, i + 1, times);
      }
    }
  },
  block: (ctx, fx) => targetsOf(ctx, fx.to || 'self').forEach((unit) => gainBlock(ctx, unit, amountOf(ctx, fx))),
  heal: (ctx, fx) => targetsOf(ctx, fx.to || 'self').forEach((unit) => healUnit(ctx, unit, amountOf(ctx, fx))),
  lose: (ctx, fx) => targetsOf(ctx, fx.to).forEach((unit) => loseHp(ctx, unit, val(fx.n, ctx.up), 'effect')),
  status: (ctx, fx) => targetsOf(ctx, fx.to).forEach((unit) => addStatus(ctx, unit, fx.id, statusAmount(ctx, fx))),
  draw: (ctx, fx) => drawCards(ctx, val(fx.n, ctx.up)),
  energy(ctx, fx) {
    const n = val(fx.n, ctx.up);
    ctx.battle.energy += n;
    ctx.events.push({ type: 'energy', n, value: ctx.battle.energy });
  },

  /** 净化：清掉自己的全部减益。 */
  cleanse(ctx) {
    for (const id of Object.keys(ctx.src.status)) {
      if (STATUSES[id].debuff) addStatus(ctx, ctx.src, id, -ctx.src.status[id]);
    }
  },

  /** 立刻按灼燃层数扣一次生命，层数不减。 */
  burst: (ctx, fx) => targetsOf(ctx, fx.to).forEach((unit) => loseHp(ctx, unit, stacks(unit, 'burn'), 'burn')),

  /** 处理出牌时选中的手牌。 */
  toss: (ctx) => ctx.picked.forEach((card) => (ctx.pickMode === 'exhaust' ? exhaustCard(ctx, card) : discardCard(ctx, card))),

  /** 往弃牌堆里塞牌（杂音）。 */
  add(ctx, fx) {
    for (let i = 0; i < fx.n; i += 1) {
      const card = { uid: ctx.run.nextUid, id: fx.card, key: '', up: false, power: 1 };
      ctx.run.nextUid += 1;
      ctx.battle.discard.push(card);
      ctx.events.push({ type: 'add_card', uid: card.uid, id: card.id, to: 'discard' });
    }
  },

  aura(ctx, fx) {
    const { battle, card, up, power } = ctx;
    const aura = { uid: `a${battle.auras.length + 1}`, card: card.id, key: card.key, up, power, fx: ctx.fxIndex, n: 0, turn: 0, used: 0 };
    battle.auras.push(aura);
    ctx.events.push({ type: 'aura', uid: aura.uid, id: card.id });
  },
};

/** 逐条执行。玩家倒下后不再继续；when 按执行到这一条时的局面判断。 */
export function runEffects(ctx, list) {
  list.forEach((fx, index) => {
    if (ctx.battle.over || ctx.src.hp <= 0) return;
    if (fx.when && !CONDITIONS[fx.when].test(ctx)) return;
    ctx.fxIndex = index;
    OPS[fx.op](ctx, fx);
  });
}
