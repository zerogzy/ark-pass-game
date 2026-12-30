/**
 * 模拟用的电脑玩家：每一步把能打的牌都试一遍，挑局面评分最高的；路线、拿牌、买东西用简单的规矩。
 * 只给 tools/expedition-sim.mjs 和测试用，正式服务端不会引用。
 */
import { CARDS, CARD_IDS } from '../app/expedition/content/cards.js';
import { blockedReason, forecast, needsTarget, pickCount, playCard } from '../app/expedition/engine/battle.js';
import { priceOf, removePrice } from '../app/expedition/engine/loot.js';
import { nextNodes } from '../app/expedition/engine/map.js';
import { forkBattle } from '../app/expedition/engine/fork.js';
import { chipFits } from '../app/expedition/engine/install.js';
import { roomOptions } from '../app/expedition/engine/rooms.js';
import { refinable } from '../app/expedition/engine/run-effects.js';
import { alive, stacks } from '../app/expedition/engine/values.js';

function threat(intent) {
  return intent.parts.reduce((sum, part) => sum + (part.type === 'attack' ? part.n * part.times : 0), 0);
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
    incoming += threat(plan.get(enemy.uid));
  }
  const long = Math.min(1.5, left / 50);
  const lost = Math.max(0, incoming - me.block);
  if (lost >= me.hp) value -= 4000;
  value += me.hp * 1.6 - lost * (me.hp * 2 < me.maxHp ? 2.2 : 1.6) + Math.min(incoming, me.block) * 0.02;
  value += (stacks(me, 'strength') * 9 + stacks(me, 'thorns') * 4 + battle.auras.length * 13) * long;
  value += stacks(me, 'regen') * 2.2 - (stacks(me, 'vulnerable') + stacks(me, 'weak')) * 2 - stacks(me, 'burn') * 2;
  const playable = battle.hand.filter((card) => !blockedReason(run, card)).length;
  return value + playable * 1.5 + battle.energy * 0.6;
}

/** 要选手牌时，丢掉最没用的。 */
function choosePicks(battle, card, count) {
  if (!count) return [];
  const cost = (item) => (item.id === 'noise' ? -1 : [CARDS.get(item.id).cost].flat()[0] === 0 ? 5 : 3 - [CARDS.get(item.id).cost].flat()[0]);
  return battle.hand.filter((item) => item !== card).sort((a, b) => cost(a) - cost(b)).slice(0, count).map((item) => item.uid);
}

function fightAction(run) {
  let best = { type: 'end_turn' };
  let bestScore = rate({ ...run, battle: { ...run.battle, hand: [], energy: 0 } });
  const tried = new Set();
  for (const card of run.battle.hand) {
    const mark = `${card.id}${card.up}${card.power}`;
    if (tried.has(mark) || blockedReason(run, card)) continue;
    tried.add(mark);
    const def = CARDS.get(card.id);
    const picks = choosePicks(run.battle, card, pickCount(run.battle, def));
    for (const target of needsTarget(def) ? alive(run.battle).map((enemy) => enemy.uid) : [null]) {
      const next = forkBattle(run);
      playCard(next, { uid: card.uid, target, picks }, []);
      const score = rate(next);
      if (score > bestScore) {
        bestScore = score;
        best = { type: 'play', uid: card.uid, target, picks };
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
    boss: 0,
  };
  const options = nextNodes(run.map).map((id) => run.map.nodes.find((node) => node.id === id));
  const score = (node) => worth[node.kind] + random() * 2;
  return { type: 'move', node: options.map((node) => [score(node), node.id]).sort((a, b) => b[0] - a[0])[0][1] };
}

const rare = (id) => id.startsWith('sig_') || CARDS.get(id).slot === 'r';
const defends = (id) => CARDS.get(id).fx.some((fx) => fx.op === 'block');

/** 牌的好坏：稀有的优先，防守牌少了就补，太多就不要。 */
function cardWorth(run, card) {
  const guards = run.deck.filter((item) => defends(item.id)).length / run.deck.length;
  return (rare(card.id) ? 5 : 1) + (card.up ? 2 : 0) + (defends(card.id) ? (0.42 - guards) * 12 : 0.5) + (run.deck.length > 20 ? -4 : 0);
}

function rewardAction(run, random) {
  if (run.reward.relics) return { type: 'take_relic', index: Math.floor(random() * run.reward.relics.length) };
  const ranked = run.reward.cards.map((card, index) => ({ index, worth: cardWorth(run, card) + random() * 4 })).sort((a, b) => b.worth - a.worth);
  return ranked[0]?.worth > 1 ? { type: 'take_card', index: ranked[0].index } : { type: 'skip_card' };
}

function shopAction(run) {
  const { relics, cards, removed } = run.shop;
  const relic = relics.findIndex((item) => !item.sold && priceOf(run, item.price) <= run.supply);
  if (relic >= 0) return { type: 'buy_relic', index: relic };
  const card = cards.findIndex((item) => !item.sold && rare(item.id) && priceOf(run, item.price) <= run.supply);
  if (card >= 0) return { type: 'buy_card', index: card };
  const worst = run.deck.find((item) => item.id === 'noise');
  if (worst && !removed && removePrice(run) <= run.supply) return { type: 'buy_remove', uid: worst.uid };
  return { type: 'leave' };
}

function bestToRefine(run) {
  const list = run.deck.filter(refinable);
  return list.sort((a, b) => Number(rare(b.id)) - Number(rare(a.id)) || CARD_IDS.indexOf(a.id) - CARD_IDS.indexOf(b.id))[0];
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

export function nextAction(run, random) {
  const install = run.screen === 'map' ? installAction(run) : null;
  if (install) return install;
  if (run.screen === 'map') return moveAction(run, random);
  if (run.screen === 'battle') return fightAction(run);
  if (run.screen === 'reward') return rewardAction(run, random);
  if (run.screen === 'shop') return shopAction(run);
  if (run.screen === 'event') return roomAction(run, random);
  const card = bestToRefine(run);
  return run.hp < run.maxHp * 0.65 || !card ? { type: 'rest' } : { type: 'refine', uid: card.uid };
}
