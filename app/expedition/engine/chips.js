/**
 * 芯片怎么改变一张牌：留不留手、灵不灵动、便宜几点、数值多少。traits.js 的判断都来问这里。
 * 打出时和抽到时做的事在 engine/ops/chips.js。
 */
import { CHIPS } from '../content/chips.js';

export const hasChip = (card, id) => card.chip === id;

/** 牌面数值的倍率。battle 不给就不算手里的共振。 */
export function chipRate(card, battle = null) {
  const chip = CHIPS.get(card.chip);
  let rate = 1 + (card.notch || 0) + (chip?.bump || 0);
  if (chip?.each && battle) rate += chip.each * battle.hand.filter((item) => item.chip && item.uid !== card.uid).length;
  return rate;
}
