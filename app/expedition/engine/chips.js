/**
 * 芯片在战斗里的结算。战斗的各个环节来问这里：费用、数值、留不留手、打出后还要做什么。
 * 每场或每回合一次的记在 battle.chipUsed 里；牌和这个数组都不原地改，预演用的副本才不会影响真正的局面。
 */
import { CHIPS } from '../content/chips.js';
import { CARDS } from '../content/cards.js';
import { drawCards, loseHp } from './effects.js';

const has = (card, id) => card.chip === id;
export const isKept = (card) => has(card, 'hold');
export const isNimble = (card) => has(card, 'nimble');

/** 同一枚芯片在这段时间里第一次用到时返回 true 并记下来。 */
function once(battle, key) {
  const used = battle.chipUsed || [];
  if (used.includes(key)) return false;
  battle.chipUsed = [...used, key];
  return true;
}

/** 芯片让这张牌便宜几点。 */
export function chipDiscount(battle, card) {
  const relayed = battle?.relay && CARDS.get(card.id).kind !== battle.relay ? 1 : 0;
  return (CHIPS.get(card.chip)?.cheap || 0) + relayed;
}

/** 牌面数值的倍率：干员强度乘上芯片的加成。battle 不给就不算手里的共振。 */
export function chipPower(card, battle = null) {
  const chip = CHIPS.get(card.chip);
  let rate = 1 + (card.notch || 0) + (chip?.bump || 0);
  if (chip?.each && battle) rate += chip.each * battle.hand.filter((item) => item.chip && item.uid !== card.uid).length;
  return card.power * rate;
}

/** 开场洗好牌之后，把「起手」的牌放到最上面。 */
export function primeDraw(battle) {
  const first = battle.draw.filter((card) => has(card, 'prime'));
  if (first.length) battle.draw = [...battle.draw.filter((card) => !has(card, 'prime')), ...first];
}

/** 抽到一张牌。 */
export function chipDrawn(ctx, card) {
  const { battle, events } = ctx;
  if (!has(card, 'charge') || !once(battle, `charge:${card.uid}:${battle.turn}`)) return;
  battle.energy += 1;
  events.push({ type: 'chip', uid: card.uid, id: 'charge' }, { type: 'energy', n: 1, value: battle.energy });
}

/** 这次打出要结算几遍。 */
export function chipTimes(ctx, card) {
  if (!has(card, 'echo') || !once(ctx.battle, `echo:${card.uid}`)) return 1;
  ctx.events.push({ type: 'chip', uid: card.uid, id: 'echo' });
  return 2;
}

/** 刻痕记在整局的牌组上，下一场开始生效。预演的副本不记。 */
function carve(run, card) {
  const { step, most } = CHIPS.get('notch');
  const own = run.deck.find((item) => item.uid === card.uid);
  if (own) own.notch = Math.min(most, Math.round(((own.notch || 0) + step) * 100) / 100);
}

/** 牌的效果结算完之后。kills 是这张牌击倒了几名敌人，cost 是花掉的费用。 */
export function chipPlayed(ctx, card, { cost, kills }) {
  const { run, battle, events } = ctx;
  const { kind } = CARDS.get(card.id);
  if (battle.relay && kind !== battle.relay) battle.relay = '';
  const flash = () => events.push({ type: 'chip', uid: card.uid, id: card.chip });
  if (battle.over || !card.chip) return;
  if (has(card, 'circuit')) {
    flash();
    drawCards(ctx, 1);
  }
  if (has(card, 'relay')) {
    flash();
    battle.relay = kind;
  }
  if (has(card, 'reap') && kills) {
    flash();
    battle.energy += cost;
    if (cost) events.push({ type: 'energy', n: cost, value: battle.energy });
    drawCards(ctx, 1);
  }
  if (has(card, 'notch') && once(battle, `notch:${card.uid}`) && !battle.copied) {
    flash();
    carve(run, card);
  }
  if (has(card, 'over')) {
    flash();
    loseHp(ctx, battle.me, CHIPS.get('over').pain, 'effect');
  }
}

/** 打出后该不该回到手里，代替进弃牌堆或消耗。 */
export function chipReturns(battle, card) {
  return has(card, 'recall') && once(battle, `recall:${card.uid}`);
}
