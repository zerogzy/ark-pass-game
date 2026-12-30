/** 一场战斗的流程：开场、玩家回合、出牌、敌人行动、胜负。具体效果在 effects.js。 */
import { ACT_ATTACK, ACT_HP, BIND_CAP, ENERGY, HAND_SIZE, RAGE } from '../content/balance.js';
import { CARDS } from '../content/cards.js';
import { depthMods } from '../content/depths.js';
import { ENEMIES } from '../content/enemies.js';
import { HttpError } from '../../errors.js';
import { addStatus, drawCards, exhaustCard, healUnit, loseHp, runEffects } from './effects.js';
import { forkBattle } from './fork.js';
import { intentOf } from './intent.js';
import { pickOne, randomInt, shuffle } from './rng.js';
import { ruleBlocked } from './fates.js';
import { commonHook } from './ops/common.js';
import { fire } from './triggers.js';
import { alive, modOf, stacks, val } from './values.js';

const unitOf = (uid, hp, maxHp) => ({ uid, hp, maxHp, block: 0, status: {}, fresh: {} });

function spawn(run, id, index) {
  const def = ENEMIES.get(id);
  const mods = depthMods(run.depth);
  const hp = Math.round(randomInt(run, def.hp[0], def.hp[1]) * ACT_HP[run.act - 1] * (1 + mods.hp + (def.kind === 'elite' ? mods.eliteHp : 0)));
  const enemy = {
    ...unitOf(`e${index + 1}`, hp, hp),
    id,
    attack: ACT_ATTACK[run.act - 1] * (1 + mods.attack),
    phase: 0,
    step: pickOne(run, def.starts),
    cap: BIND_CAP[def.kind],
    held: false,
    passive: { n: 0 },
  };
  if (def.kind !== 'normal' && mods.strongStrength) enemy.status.strength = mods.strongStrength;
  return enemy;
}

const contextOf = (run, events, more = {}) => ({
  run, battle: run.battle, events, src: run.battle.me, target: null, up: false, power: 1, picked: [], ...more,
});

/** 开战：kind 是 battle、elite 或 boss，ids 是敌人代号。rules 是附加规则，turns 是最多打几回合，label 是哪个房间开的。 */
export function startBattle(run, kind, ids, events, { rules = {}, turns = 0, label = '' } = {}) {
  // 每回合限次的收藏品记着上次生效的回合，换一场要重新记，不然上一场的第三回合会挡住这一场的第三回合。
  for (const relic of run.relics) delete relic.turn;
  run.battle = {
    kind,
    turn: 0,
    energy: 0,
    played: 0,
    attacks: 0,
    acting: false,
    over: '',
    rules,
    turns,
    label,
    me: unitOf('me', run.hp, run.maxHp),
    enemies: ids.map((id, index) => spawn(run, id, index)),
    draw: shuffle(run, run.deck.map((card) => ({ ...card }))),
    hand: [],
    discard: [],
    exhaust: [],
    auras: [],
    intents: {},
  };
  events.push({ type: 'battle_start', kind, enemies: run.battle.enemies.map((enemy) => enemy.uid) });
  commonHook(contextOf(run, events), 'start');
  startTurn(run, events);
}

/**
 * 玩家现在就结束回合的话，每名敌人会做什么：在副本里把敌人的回合真走一遍，轮到谁就记下谁的意图。
 * 所以前面的敌人挂的易伤、给同伴加的攻势、灼燃引起的换阶段都已经算进数字里。
 * 副本里玩家倒不下，这样前面的攻击已经致命时，后面的也照样有数。没轮到行动就会倒下的敌人，按现在的局面算。
 */
export function forecast(run) {
  const copy = forkBattle(run);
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

function startTurn(run, events) {
  const { battle } = run;
  const { me } = battle;
  const ctx = contextOf(run, events);
  battle.turn += 1;
  battle.played = 0;
  battle.attacks = 0;
  battle.drawStopped = false;
  run.stats.turns += 1;
  events.push({ type: 'turn', n: battle.turn });

  if (me.block) {
    me.block = Math.floor(me.block * modOf(run, 'keepBlock'));
    events.push({ type: 'block', who: 'me', n: 0, value: me.block });
  }
  const ready = burnTick(ctx, me);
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
  if (battle.turn === 1) commonHook(ctx, 'battleStart');
  if (battle.turn === 1) fire(ctx, 'battleStart');
  commonHook(ctx, 'turnStart');
  fire(ctx, 'turnStart');
  changePhases(ctx);
  if (!settle(run, events)) refreshIntents(run, events);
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
      runEffects({ ...ctx, src: enemy, target: null, card: null, up: false, power: 1 }, next.enter || []);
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
  events.push({ type: 'battle_end', win: battle.over === 'win' });
  return true;
}

/** 这张牌现在要几点费用。 */
export function costOf(run, card) {
  const def = CARDS.get(card.id);
  const extra = commonHook({ run, battle: run.battle }, 'cost', card, def).reduce((sum, n) => sum + n, 0);
  return Math.max(0, val(def.cost, card.up) + extra);
}

/** 这张牌现在能不能打，不能就返回原因。 */
export function blockedReason(run, card) {
  const def = CARDS.get(card.id);
  if (def.unplayable) return '这张牌打不出去。';
  const barred = ruleBlocked(run.battle, def);
  if (barred) return barred;
  return costOf(run, card) > run.battle.energy ? '费用不够。' : '';
}

/** 需要玩家指定目标的牌：有一条效果是打向单个目标的。 */
export const needsTarget = (def) => def.fx.some((fx) => ['hit', 'status', 'lose', 'burst'].includes(fx.op) && (fx.to || 'foe') === 'foe');

/** 出牌时要选几张手牌；手里不够就有几张选几张。 */
export const pickCount = (battle, def) => (def.pick ? Math.min(def.pick.n, battle.hand.length - 1) : 0);

function pickedCards(battle, card, def, picks) {
  const uids = Array.isArray(picks) ? [...new Set(picks.map(Number))] : [];
  const chosen = uids.map((uid) => battle.hand.find((item) => item.uid === uid && item !== card));
  if (chosen.length !== pickCount(battle, def) || chosen.some((item) => !item)) throw new HttpError(400, '请先选好要处理的手牌。');
  return chosen;
}

export function playCard(run, { uid, target, picks }, events) {
  const { battle } = run;
  const card = battle.hand.find((item) => item.uid === Number(uid));
  if (!card) throw new HttpError(400, '这张牌不在手里。');
  const reason = blockedReason(run, card);
  if (reason) throw new HttpError(400, reason);

  const def = CARDS.get(card.id);
  const foes = alive(battle);
  const foe = needsTarget(def) ? foes.find((enemy) => enemy.uid === target) || (foes.length === 1 ? foes[0] : null) : null;
  if (needsTarget(def) && !foe) throw new HttpError(400, '请选择一名敌人。');
  const picked = pickedCards(battle, card, def, picks);

  const cost = costOf(run, card);
  battle.energy -= cost;
  battle.hand = battle.hand.filter((item) => item !== card && !picked.includes(item));
  events.push({ type: 'play', uid: card.uid, target: foe?.uid || null, cost, energy: battle.energy });
  const ctx = contextOf(run, events, { target: foe, up: card.up, power: card.power, card, picked, pickMode: def.pick?.mode });
  runEffects(ctx, def.fx);

  // 持续牌打出后离场，不进任何一堆。
  if (def.exhaust) exhaustCard(ctx, card);
  else if (def.kind !== 'power') battle.discard.push(card);
  battle.played += 1;
  if (def.kind === 'attack') battle.attacks += 1;
  run.stats.cards += 1;
  commonHook(ctx, 'play');
  fire(ctx, 'play');
  if (def.kind === 'attack') fire(ctx, 'playAttack');
  if (def.kind === 'skill') fire(ctx, 'playSkill');
  changePhases(ctx);
  if (!settle(run, events)) refreshIntents(run, events);
}

/** 敌人行动一次：灼燃、束缚、动作、再生，然后换下一个动作。plan 是预演时用来记意图的。 */
function enemyAct(ctx, enemy) {
  const { events } = ctx;
  if (!burnTick({ ...ctx, src: enemy }, enemy)) return;
  changePhases(ctx);
  ctx.plan?.set(enemy.uid, intentOf(ctx.run, enemy));

  const { phases, moves } = ENEMIES.get(enemy.id);
  if (stacks(enemy, 'bind') >= enemy.cap) {
    addStatus(ctx, enemy, 'bind', -stacks(enemy, 'bind'));
    enemy.cap += 1;
    events.push({ type: 'bound', who: enemy.uid });
    return;
  }
  const { loop } = phases[enemy.phase];
  const move = moves[loop[enemy.step % loop.length]];
  events.push({ type: 'enemy_act', who: enemy.uid, move: move.key, name: move.name });
  // 先换到下一步，这样动作里挨了反击换阶段时，新阶段从头开始。
  enemy.step += 1;
  runEffects({ ...ctx, src: enemy, target: ctx.battle.me }, move.fx);
  regenTick({ ...ctx, src: enemy }, enemy);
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

/** 从玩家结束回合到敌人全部行动完；分出胜负时返回 true。 */
function enemyPhase(run, events, plan = null) {
  const { battle } = run;
  const ctx = contextOf(run, events, { plan });
  events.push({ type: 'turn_end' });
  fire(ctx, 'turnEnd');
  regenTick(ctx, battle.me);
  const left = battle.hand;
  battle.hand = [];
  battle.discard.push(...left);
  for (const card of left) events.push({ type: 'discard', uid: card.uid, why: 'turn' });
  changePhases(ctx);
  if (settle(run, events)) return true;

  battle.acting = true;
  for (const enemy of alive(battle)) {
    enemy.held = enemy.block > 0;
    if (enemy.block) events.push({ type: 'block', who: enemy.uid, n: 0, value: 0 });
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
  if (enemyPhase(run, events)) return;
  const { battle } = run;
  const ctx = contextOf(run, events);
  commonHook(ctx, 'roundEnd');
  fire(ctx, 'roundEnd');
  if (battle.turn >= RAGE.from) {
    events.push({ type: 'rage', n: RAGE.strength });
    for (const enemy of alive(battle)) addStatus({ ...ctx, src: enemy }, enemy, 'strength', RAGE.strength);
  }
  fadeStatuses(ctx);
  changePhases(ctx);
  if (settle(run, events)) return;
  if (battle.turns && battle.turn >= battle.turns) {
    battle.over = 'draw';
    events.push({ type: 'battle_end', win: false, draw: true });
    return;
  }
  startTurn(run, events);
}
