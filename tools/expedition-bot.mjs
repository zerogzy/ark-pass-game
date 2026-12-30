/**
 * 模拟用的电脑玩家：每一步把能打的牌都试一遍，挑局面评分最高的；路线、拿牌、买东西用简单的规矩。
 * 只给 tools/expedition-sim.mjs 和测试用，正式服务端不会引用。
 */
import { ACE, CARDS } from '../app/expedition/content/cards.js';
import { askRange } from '../app/expedition/engine/ask.js';
import { blockedReason, forecast, needsTarget, pickCards, playCard } from '../app/expedition/engine/battle.js';
import { chipFits } from '../app/expedition/engine/install.js';
import { nextNodes } from '../app/expedition/engine/map.js';
import { mechsOf } from '../app/expedition/engine/mechs.js';
import { forkBattle } from '../app/expedition/engine/fork.js';
import { roomOptions } from '../app/expedition/engine/rooms.js';
import { priceOf, refreshes, removePrice, sellable } from '../app/expedition/engine/shop.js';
import { face, isNimble, refinable } from '../app/expedition/engine/traits.js';
import { alive, stacks } from '../app/expedition/engine/values.js';

function threat(intent) {
  return intent.parts.reduce((sum, part) => sum + (part.type === 'attack' ? part.n * part.times : 0), 0);
}

/** 炸弹折成伤害：越快爆越算数，超过剩余生命的打折。 */
function bombWorth(enemy) {
  const total = (enemy.bombs || []).reduce((sum, bomb) => sum + bomb.n * (bomb.left <= 1 ? 0.95 : 0.8), 0);
  return Math.min(total, enemy.hp) + Math.max(0, total - enemy.hp) * 0.2;
}

/** 把敌人打进下一阶段值多少。 */
const PHASE_WORTH = 45;

/** 持续效果值几份：改规则的同名牌叠着没用，只算一份。 */
function aurasWorth(battle) {
  const rules = new Set(battle.auras.filter((item) => !item.fx).map((item) => item.card));
  return rules.size + battle.auras.filter((item) => item.fx).length;
}

/** 局面有多好：敌人剩多少血、这回合会挨多少打、状态和持续效果值多少。 */
function rate(run) {
  const { battle } = run;
  const { me } = battle;
  if (battle.over) return battle.over === 'win' ? 10000 + me.hp * 3 : -10000;
  let value = 0;
  let incoming = 0;
  let left = 0;
  const plan = forecast(run);
  for (const enemy of alive(battle)) {
    const burn = stacks(enemy, 'burn');
    value -= 14 + enemy.hp + enemy.block * 0.5;
    value += Math.min(enemy.hp, (burn * (burn + 1)) / 2) * 0.75;
    value += Math.min(4, stacks(enemy, 'vulnerable')) * 2.5 + Math.min(4, stacks(enemy, 'weak')) * 1.5;
    value += stacks(enemy, 'bind') * 4 - stacks(enemy, 'strength') * 4;
    left += enemy.hp;
    // 换阶段后敌人更凶，只看眼前会觉得不如不打，结果一直拖着；把跨过血线本身算成进展。
    value += enemy.phase * PHASE_WORTH;
    incoming += threat(plan.get(enemy.uid));
  }
  const long = Math.min(1.5, left / 50);
  const lost = Math.max(0, incoming - me.block);
  if (lost >= me.hp) value -= 4000;
  value += me.hp * 1.6 - lost * (me.hp * 2 < me.maxHp ? 2.2 : 1.6) + Math.min(incoming, me.block) * 0.02;
  value += (stacks(me, 'strength') * 9 + stacks(me, 'thorns') * 4 + aurasWorth(battle) * 13) * long;
  value += stacks(me, 'regen') * 2.2 - (stacks(me, 'vulnerable') + stacks(me, 'weak')) * 2 - stacks(me, 'burn') * 2;
  value += mechsOf(run).reduce((sum, mech) => sum + (mech.rate?.(run) || 0), 0);
  value += battle.allies.length * 9 * long + battle.later.length * 4;
  value += alive(battle).reduce((sum, enemy) => sum + bombWorth(enemy), 0);
  const playable = battle.hand.filter((card) => !blockedReason(run, card)).length;
  return value + playable * 1.5 + battle.energy * 0.6;
}

/** 一张手牌留着有多值。 */
function handWorth(run, card) {
  if (card.id === 'noise') return -5;
  const def = face(card);
  return def.tier * 1.5 + (blockedReason(run, card) ? 0 : 2) + (card.up ? 1 : 0) + (card.token ? 1 : 0);
}

/** 不细想时怎么选：弃牌先弃灵动的，消耗先挑最没用的，其余挑最好的。 */
export function quickPick(run) {
  const { battle } = run;
  const [ask] = battle.asks;
  const mech = mechsOf(run).find((item) => item.picks?.[ask.mode]);
  if (mech) return mech.answer(run, ask);
  const { min, max } = askRange(battle);
  const worth = (card) => handWorth(run, card);
  const list = [...battle.hand];
  if (ask.mode === 'discard') {
    list.sort((a, b) => Number(isNimble(b)) - Number(isNimble(a)) || worth(a) - worth(b));
    const want = list.filter((card) => isNimble(card) || worth(card) < 2).length;
    return { uids: list.slice(0, Math.max(min, Math.min(max, want))).map((card) => card.uid) };
  }
  list.sort((a, b) => (ask.mode === 'exhaust' ? worth(a) - worth(b) : worth(b) - worth(a)));
  return { uids: list.slice(0, max).map((card) => card.uid) };
}

/** 把等着选的都按上面的办法选完，再看局面值多少。 */
function settled(run) {
  for (let i = 0; run.battle.asks.length && i < 20; i += 1) pickCards(run, quickPick(run), []);
  return rate(run);
}

/** 只选一张时每张都试一遍。 */
function askAction(run) {
  const [ask] = run.battle.asks;
  const quick = quickPick(run);
  if (ask.zone !== 'hand' || askRange(run.battle).max !== 1) return { type: 'pick', ...quick };
  const options = run.battle.hand.map((card) => {
    const next = forkBattle(run);
    pickCards(next, { uids: [card.uid] }, []);
    return { uids: [card.uid], score: settled(next) - handWorth(run, card) };
  });
  return { type: 'pick', uids: options.sort((a, b) => b.score - a.score)[0].uids };
}

function fightAction(run) {
  if (run.battle.asks.length) return askAction(run);
  let best = { type: 'end_turn' };
  let bestScore = rate({ ...run, battle: { ...run.battle, hand: [], energy: 0 } });
  const tried = new Set();
  for (const card of run.battle.hand) {
    const mark = `${card.id}${card.up}${card.power}${card.cut || 0}${card.waited || 0}${card.grown || 0}`;
    if (tried.has(mark) || blockedReason(run, card)) continue;
    tried.add(mark);
    for (const target of needsTarget(face(card)) ? alive(run.battle).map((enemy) => enemy.uid) : [null]) {
      const next = forkBattle(run);
      playCard(next, { uid: card.uid, target }, []);
      const score = settled(next);
      if (score > bestScore) {
        bestScore = score;
        best = { type: 'play', uid: card.uid, target };
      }
    }
  }
  return best;
}

function moveAction(run, random) {
  const health = run.hp / run.maxHp;
  const worth = {
    battle: 3,
    elite: health > 0.75 && run.deck.length > 13 ? 6 : -4,
    event: 4,
    shop: run.supply > 120 ? 6 : 2,
    rest: health < 0.6 ? 8 : 3,
    chest: 5,
    boss: 0,
  };
  const options = nextNodes(run.map).map((id) => run.map.nodes.find((node) => node.id === id));
  const score = (node) => worth[node.kind] + random() * 2;
  return { type: 'move', node: options.map((node) => [score(node), node.id]).sort((a, b) => b[0] - a[0])[0][1] };
}

const tierOf = (id) => CARDS.get(id).tier;
const rare = (id) => tierOf(id) >= 2;
const defends = (id) => CARDS.get(id).fx.some((fx) => fx.op === 'block');

/** 牌的好坏：王牌和联动牌优先，防守牌少了就补，太多就不要。 */
function cardWorth(run, card) {
  const guards = run.deck.filter((item) => defends(item.id)).length / run.deck.length;
  return (tierOf(card.id) === ACE ? 7 : tierOf(card.id) * 2.2 - 1) + (CARDS.get(card.id).link ? 2 : 0) + (card.up ? 2 : 0) + (defends(card.id) ? (0.42 - guards) * 12 : 0.5) + (run.deck.length > 22 ? -4 : 0);
}

function rewardAction(run, random) {
  if (run.reward.relics) return { type: 'take_relic', index: Math.floor(random() * run.reward.relics.length) };
  const ranked = run.reward.cards.map((card, index) => ({ index, worth: cardWorth(run, card) + random() * 4 })).sort((a, b) => b.worth - a.worth);
  return ranked[0]?.worth > 1 ? { type: 'take_card', index: ranked[0].index } : { type: 'skip_card' };
}

function shopAction(run) {
  const { relics, cards, chips, removed } = run.shop;
  // 能卖牌的先把起始牌和杂音之外最不值钱的卖掉，换钱买别的。
  const spare = run.deck.length > 9 && run.deck.find((item) => sellable(run, item) && tierOf(item.id) === 0 && !item.up && !item.chip);
  if (spare) return { type: 'sell', uid: spare.uid };
  const relic = relics.findIndex((item) => !item.sold && priceOf(run, item) <= run.supply);
  if (relic >= 0) return { type: 'buy_relic', index: relic };
  const card = cards.findIndex((item) => !item.sold && rare(item.id) && priceOf(run, item) <= run.supply);
  if (card >= 0) return { type: 'buy_card', index: card };
  const chip = chips.findIndex((item) => !item.sold && priceOf(run, item) <= run.supply);
  if (chip >= 0) return { type: 'buy_chip', index: chip };
  if (refreshes(run) && run.supply >= 60) return { type: 'refresh' };
  const worst = run.deck.find((item) => item.id === 'noise' || (run.band === 'people' && tierOf(item.id) === 0));
  if (worst && !removed && removePrice(run) <= run.supply) return { type: 'buy_remove', uid: worst.uid };
  return { type: 'leave' };
}

/** 持续牌和王牌先精修，起始牌最后。 */
function bestToRefine(run) {
  const worth = (card) => tierOf(card.id) * 3 + (CARDS.get(card.id).kind === 'power' ? 1 : 0);
  return run.deck.filter(refinable).sort((a, b) => worth(b) - worth(a))[0];
}

const some = (list, count, random) => [...list].sort(() => random() - 0.5).slice(0, count);

/** 房间里随便选一个能做的动作；格子和牌也随便挑，两张不同类的焊不上就多试几次。 */
export function roomAction(run, random) {
  if (run.event.done) return { type: 'leave' };
  const able = roomOptions(run).filter((option) => !option.locked);
  for (let tries = 0; tries < 30; tries += 1) {
    const { id, slots, pick, check } = able[Math.floor(random() * able.length)];
    const count = pick ? pick.min + Math.floor(random() * (pick.max - pick.min + 1)) : 0;
    const uids = pick ? some(pick.uids, count, random) : undefined;
    const cards = (uids || []).map((uid) => run.deck.find((card) => card.uid === uid));
    if (!check?.(cards)) return { type: 'choose', id, ...(slots ? { index: slots[Math.floor(random() * slots.length)] } : {}), ...(uids ? { uids } : {}) };
  }
  throw new Error(`房间 ${run.event.id} 没有能走的选项`);
}

/** 行囊里有芯片就装到最好的、还没装过的牌上。 */
function installAction(run) {
  if (!run.chips.length) return null;
  const card = run.deck.filter((item) => chipFits(item) && !item.chip).sort((a, b) => Number(rare(b.id)) - Number(rare(a.id)))[0];
  return card ? { type: 'install', index: 0, uid: card.uid } : null;
}

/** 休整：伤重就回复，其余时候多半精修，偶尔拿芯片或者聊两句。 */
function restAction(run, random) {
  const card = bestToRefine(run);
  if (run.hp < run.maxHp * 0.65 || !card) return { type: 'rest' };
  const roll = random();
  if (roll < 0.25) return { type: 'chip', index: 0 };
  if (roll < 0.35) return { type: 'talk', code: run.squad[0].code };
  return { type: 'refine', uid: card.uid };
}

export function nextAction(run, random) {
  if (run.screen === 'band') return { type: 'choose_band', id: run.bands[Math.floor(random() * run.bands.length)] };
  const install = run.screen === 'map' ? installAction(run) : null;
  if (install) return install;
  if (run.screen === 'map') return moveAction(run, random);
  if (run.screen === 'battle') return fightAction(run);
  if (run.screen === 'reward') return rewardAction(run, random);
  if (run.screen === 'shop') return shopAction(run);
  if (run.screen === 'event') return roomAction(run, random);
  return restAction(run, random);
}
