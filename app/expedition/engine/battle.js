/** 一场战斗的流程：开场、玩家回合、出牌、选牌、敌人行动、胜负。具体效果在 effects.js。 */
import './ops/load.js';
import { BIND_CAP, ENERGY, HAND_SIZE, RAGE } from '../content/balance.js';
import { ENEMIES } from '../content/enemies.js';
import { HttpError } from '../../errors.js';
import { answerAsk, clearAsks } from './ask.js';
import { addStatus, drawCards, healUnit, loseHp, runEffects } from './effects.js';
import { forkBattle } from './fork.js';
import { settled } from './hand.js';
import { intentOf, nextMove, willSkip } from './intent.js';
import { hook } from './mechs.js';
import { markHeld } from './ops/hold.js';
import { needsTarget, payAndPlay } from './play.js';
import { shuffle } from './rng.js';
import { spawn, unitOf } from './spawn.js';
import { alliesAct } from './summons.js';
import { blockedReason, costOf, discountFor, face, isKept } from './traits.js';
import { fire } from './triggers.js';
import { alive, modOf, stacks } from './values.js';

export { blockedReason, needsTarget };

const contextOf = (run, events, more = {}) => ({
  run, battle: run.battle, events, src: run.battle.me, target: null, up: false, power: 1, key: '', by: null, act: 'skill', card: null, ...more,
});

/** 开战：kind 是 battle、elite 或 boss，ids 是敌人代号。extra：rules 一开始就生效的规则，turns 最多打几回合（打完算撤出），label 给前端看的名字。 */
export function startBattle(run, kind, ids, events, extra = {}) {
  // 每回合限次的收藏品记着上次生效的回合，换一场要重新记，不然上一场的第三回合会挡住这一场的第三回合。
  for (const relic of run.relics) delete relic.turn;
  run.battle = {
    kind,
    turns: extra.turns || null,
    label: extra.label || '',
    turn: 0,
    energy: 0,
    played: 0,
    shuffles: 0,
    attacks: 0,
    discards: 0,
    wounds: 0,
    struck: 0,
    last: '',
    acting: false,
    over: '',
    me: unitOf('me', run.hp, run.maxHp),
    enemies: ids.map((id, index) => spawn(run, id, index)),
    allies: [],
    draw: shuffle(run, run.deck.map((card) => ({ ...card }))),
    hand: [],
    discard: [],
    exhaust: [],
    auras: [],
    talents: run.squad.map(() => ({ n: 0 })),
    band: { n: 0 },
    gauge: {},
    rules: { ...extra.rules },
    brief: {},
    discounts: [],
    later: [],
    asks: [],
    ops: {},
    auraCount: 0,
    allyCount: 0,
    intents: {},
  };
  events.push({ type: 'battle_start', kind, enemies: run.battle.enemies.map((enemy) => enemy.uid) });
  hook(contextOf(run, events), 'start');
  startTurn(run, events);
}

/**
 * 玩家现在就结束回合的话，每名敌人会做什么：在副本里把敌人的回合真走一遍，轮到谁就记下谁的意图。
 * 所以前面的敌人挂的易伤、给同伴加的攻势、灼燃引起的换阶段都已经算进数字里。
 * 副本里玩家倒不下，这样前面的攻击已经致命时，后面的也照样有数。没轮到行动就会倒下的敌人，按现在的局面算。
 */
export function forecast(run) {
  const copy = forkBattle(run);
  copy.battle.asks = [];
  Object.assign(copy.battle.me, { hp: 1e9, maxHp: 1e9 });
  const plan = new Map();
  enemyPhase(copy, [], plan);
  return new Map(alive(run.battle).map((enemy) => [enemy.uid, plan.get(enemy.uid) || intentOf(run, enemy)]));
}

/** 意图和上次告诉前端的不一样时，补一条事件。 */
function refreshIntents(run, events) {
  const { battle } = run;
  if (battle.copied) return;
  const plan = forecast(run);
  for (const enemy of alive(battle)) {
    const intent = plan.get(enemy.uid);
    const text = JSON.stringify(intent);
    if (battle.intents[enemy.uid] === text) continue;
    battle.intents[enemy.uid] = text;
    events.push({ type: 'intent', who: enemy.uid, intent });
  }
}

/** 行动前：灼燃扣血。返回还能不能行动。 */
function burnTick(ctx, unit) {
  const n = stacks(unit, 'burn');
  if (!n) return true;
  loseHp(ctx, unit, n, 'burn');
  addStatus(ctx, unit, 'burn', -1);
  return unit.hp > 0 && !ctx.battle.over;
}

function regenTick(ctx, unit) {
  const n = stacks(unit, 'regen');
  if (!n || unit.hp <= 0) return;
  healUnit(ctx, unit, n);
  addStatus(ctx, unit, 'regen', -1);
}

/** 回合开始时护盾留多少：平时清空，天赋和收藏品能留下一部分。 */
function keepBlock(run, events) {
  const { me } = run.battle;
  if (!me.block) return;
  const rate = Math.min(1, modOf(run, 'keepBlock') + hook(contextOf(run, events), 'keepBlock').reduce((sum, n) => sum + n, 0));
  const kept = Math.floor(me.block * rate);
  if (kept === me.block) return;
  me.block = kept;
  events.push({ type: 'block', who: 'me', n: 0, value: kept, by: null, act: null });
}

function startTurn(run, events) {
  const { battle } = run;
  const { me } = battle;
  const ctx = contextOf(run, events);
  Object.assign(battle, { turn: battle.turn + 1, played: 0, shuffles: 0, attacks: 0, discards: 0, wounds: 0, last: '', drawStopped: false });
  battle.auras = battle.auras.filter((aura) => aura.fx?.until !== 'next');
  run.stats.turns += 1;
  events.push({ type: 'turn', n: battle.turn });

  keepBlock(run, events);
  if (stacks(me, 'veil')) addStatus(ctx, me, 'veil', -1);
  const ready = burnTick(ctx, me);
  if (ready) hook(ctx, 'wake');
  changePhases(ctx);
  if (settle(run, events) || !ready) return;

  let energy = ENERGY + modOf(run, 'energy');
  if (stacks(me, 'bind') >= BIND_CAP.me) {
    addStatus(ctx, me, 'bind', -stacks(me, 'bind'));
    events.push({ type: 'bound', who: 'me' });
    energy -= 1;
  }
  battle.energy = energy;
  events.push({ type: 'energy', n: energy, value: energy });
  drawCards(ctx, HAND_SIZE + modOf(run, 'draw'));
  if (battle.turn === 1) fire(ctx, 'battleStart');
  fire(ctx, 'turnStart');
  const { later } = battle;
  battle.later = [];
  for (const item of later) runEffects(contextOf(run, events, { up: item.up, power: item.power, key: item.key, by: item.key || null }), item.fx);
  wrapUp(run, events);
}

/** 生命降到线下就换阶段：清掉旧的行动顺序，立刻执行 enter。一次掉过两条线就连着换。 */
function changePhases(ctx) {
  for (const enemy of ctx.battle.enemies) {
    const { phases } = ENEMIES.get(enemy.id);
    let next = phases[enemy.phase + 1];
    while (next && enemy.hp > 0 && enemy.hp <= enemy.maxHp * next.below) {
      enemy.phase += 1;
      enemy.step = 0;
      enemy.passive = { n: 0 };
      ctx.events.push({ type: 'phase', who: enemy.uid, phase: enemy.phase + 1, name: next.name, line: next.line });
      runEffects({ ...ctx, src: enemy, target: ctx.battle.me, by: enemy.uid, act: 'skill', card: null, up: false, power: 1 }, next.enter || []);
      next = phases[enemy.phase + 1];
    }
  }
}

/** 看有没有分出胜负；分出来了就收尾，返回 true。 */
function settle(run, events) {
  const { battle } = run;
  if (!battle.over && !alive(battle).length) {
    fire(contextOf(run, events), 'battleEnd');
    battle.over = 'win';
  }
  run.hp = Math.max(0, battle.me.hp);
  if (!battle.over) return false;
  battle.asks = [];
  events.push({ type: 'battle_end', win: battle.over === 'win', ...(battle.over === 'draw' ? { draw: true } : {}) });
  return true;
}

/** 玩家回合里每件事做完后的收尾：换阶段、看胜负、更新意图，要选牌的告诉前端。 */
function wrapUp(run, events) {
  clearAsks(run, events);
  changePhases(contextOf(run, events));
  if (settle(run, events)) return;
  if (run.battle.asks.length) events.push({ type: 'ask', mode: run.battle.asks[0].mode });
  refreshIntents(run, events);
}

const mustPick = (battle) => {
  if (battle.asks.length) throw new HttpError(400, '请先选好要处理的手牌。');
};

export function playCard(run, { uid, target }, events) {
  const { battle } = run;
  mustPick(battle);
  const card = battle.hand.find((item) => item.uid === Number(uid));
  if (!card) throw new HttpError(400, '这张牌不在手里。');
  const reason = blockedReason(run, card);
  if (reason) throw new HttpError(400, reason);

  const def = face(card);
  const foes = alive(battle);
  const foe = needsTarget(def) ? foes.find((enemy) => enemy.uid === target) || (foes.length === 1 ? foes[0] : null) : null;
  if (needsTarget(def) && !foe) throw new HttpError(400, '请选择一名敌人。');

  const cost = costOf(run, card);
  const discount = discountFor(battle, def);
  battle.discounts = battle.discounts.filter((item) => item !== discount);
  battle.hand = battle.hand.filter((item) => item !== card);
  const { cut, kept, ...plain } = card;
  payAndPlay(run, plain, foe, cost, events);
  wrapUp(run, events);
}

/** 选好了，接着执行那张牌剩下的效果。 */
export function pickCards(run, action, events) {
  answerAsk(run, action, events);
  wrapUp(run, events);
}

/** 敌人行动一次：灼燃、束缚、动作、再生，然后换下一个动作。plan 是预演时用来记意图的。 */
function enemyAct(ctx, enemy) {
  const { battle, events, run } = ctx;
  const mine = { ...ctx, src: enemy, by: enemy.uid };
  if (!burnTick(mine, enemy)) return;
  changePhases(ctx);
  const [skipped] = hook({ ...ctx, target: enemy }, 'skipAct', enemy);
  if (enemy.hp <= 0 || battle.over) return;
  if (skipped) {
    markHeld(battle, enemy);
    ctx.plan?.set(enemy.uid, { move: 'bound', name: skipped, parts: [{ type: 'bound' }] });
    events.push({ type: 'bound', who: enemy.uid, name: skipped });
    return;
  }
  ctx.plan?.set(enemy.uid, intentOf(run, enemy));
  if (willSkip(battle, enemy)) {
    markHeld(battle, enemy);
    if (!enemy.stunned) {
      addStatus(ctx, enemy, 'bind', -stacks(enemy, 'bind'));
      enemy.cap += 1;
    }
    enemy.stunned = false;
    events.push({ type: 'bound', who: enemy.uid });
    return;
  }

  const move = nextMove(enemy);
  events.push({ type: 'enemy_act', who: enemy.uid, move: move.key, name: move.name });
  // 先换到下一步，这样动作里挨了反击换阶段时，新阶段从头开始。被逼着做的动作不占顺序。
  if (enemy.order) enemy.order = null;
  else enemy.step += 1;
  const act = move.fx.length === 1 && move.fx[0].op === 'hit' ? 'attack' : 'skill';
  runEffects({ ...mine, target: battle.me, act }, move.fx);
  hook({ ...ctx, target: enemy }, 'foeActed', enemy);
  regenTick(mine, enemy);
  if (stacks(enemy, 'veil')) addStatus(mine, enemy, 'veil', -1);
}

/** 一整轮结束：易伤、虚弱减 1 层，刚挂上的留到下一轮再减。 */
function fadeStatuses(ctx) {
  for (const unit of [ctx.battle.me, ...alive(ctx.battle)]) {
    for (const id of ['vulnerable', 'weak']) {
      if (stacks(unit, id) > 0 && !unit.fresh[id]) addStatus(ctx, unit, id, -1);
    }
    unit.fresh = {};
  }
}

/** 只管这回合的规则、减费和势头到此为止。 */
function endBrief(ctx) {
  const { battle } = ctx;
  for (const [id, n] of Object.entries(battle.brief)) battle.rules = { ...battle.rules, [id]: battle.rules[id] - n };
  battle.brief = {};
  battle.discounts = [];
  battle.auras = battle.auras.filter((aura) => aura.fx?.until !== 'turn');
  addStatus(ctx, battle.me, 'surge', -stacks(battle.me, 'surge'));
}

/** 回合结束的弃牌：保留的留下，守在手里的牌顺便成长。 */
function dropHand(ctx) {
  const { battle, events } = ctx;
  const left = battle.hand.filter((card) => !isKept(card));
  const stay = battle.hand.filter(isKept);
  battle.hand = stay.map(({ kept, ...card }) => (face(card).grow ? { ...card, waited: (card.waited || 0) + 1 } : card));
  for (const card of left) {
    battle.discard.push(settled(card));
    events.push({ type: 'discard', uid: card.uid, why: 'turn' });
  }
}

/** 从玩家结束回合到敌人全部行动完；分出胜负时返回 true。 */
function enemyPhase(run, events, plan = null) {
  const { battle } = run;
  const ctx = contextOf(run, events, { plan });
  events.push({ type: 'turn_end' });
  battle.ending = true;
  fire(ctx, 'turnEnd');
  alliesAct(ctx);
  hook(ctx, 'lateEnd');
  regenTick(ctx, battle.me);
  dropHand(ctx);
  endBrief(ctx);
  battle.ending = false;
  changePhases(ctx);
  if (settle(run, events)) return true;

  battle.acting = true;
  for (const enemy of alive(battle)) {
    enemy.held = enemy.block > 0;
    if (enemy.block) events.push({ type: 'block', who: enemy.uid, n: 0, value: 0, by: null, act: null });
    enemy.block = 0;
  }
  for (const enemy of [...battle.enemies]) {
    if (enemy.hp > 0 && !battle.over) enemyAct(ctx, enemy);
    changePhases(ctx);
  }
  battle.acting = false;
  return settle(run, events);
}

export function endTurn(run, events) {
  mustPick(run.battle);
  if (enemyPhase(run, events)) return;
  const { battle } = run;
  const ctx = contextOf(run, events);
  fire(ctx, 'roundEnd');
  if (battle.turn >= RAGE.from) {
    events.push({ type: 'rage', n: RAGE.strength });
    for (const enemy of alive(battle)) addStatus({ ...ctx, src: enemy }, enemy, 'strength', RAGE.strength);
  }
  fadeStatuses(ctx);
  changePhases(ctx);
  if (!battle.over && alive(battle).length && battle.turns && battle.turn >= battle.turns) battle.over = 'draw';
  if (!settle(run, events)) startTurn(run, events);
}
