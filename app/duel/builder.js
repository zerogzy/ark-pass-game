/** 按费用上限凑一套牌：今日对局的对手和擂台陪练用。 */
import { allDuelCards, duelCard } from './points.js';
import { shuffled } from './seed.js';
import { BUDGET, HAND_SIZE } from './values.js';

const TRIES = 30;
const CHEAPEST = 2;
/** 大隐藏很少见，电脑的牌组里不放。 */
const pool = allDuelCards().filter((card) => card.stage <= 2);

/** 从 lead 开始随机补满五张，干员不重复，尽量把 budget 用完。like 是优先选的牌，比如同阵营。 */
export function buildDeck(rand, { lead, budget = BUDGET, like = () => false } = {}) {
  let best = null;
  for (let attempt = 0; attempt < TRIES; attempt += 1) {
    const deck = lead ? [duelCard(lead)] : [];
    let left = budget - deck.reduce((sum, card) => sum + card.cost, 0);
    const queue = shuffled(pool, rand).sort((a, b) => Number(like(b)) - Number(like(a)));
    for (const card of queue) {
      const after = HAND_SIZE - deck.length - 1;
      if (after < 0) break;
      if (card.cost + after * CHEAPEST > left || deck.some((one) => one.id === card.id)) continue;
      // 最后一张要尽量把费用花完。
      if (after === 0 && card.cost < Math.min(left, 8) - 1) continue;
      deck.push(card);
      left -= card.cost;
    }
    if (deck.length === HAND_SIZE && (!best || left < best.left)) best = { deck, left };
    if (best && best.left <= 1) break;
  }
  return best.deck.map((card) => card.key);
}
