/**
 * 每张卡的四条边点数和费用。只由干员编号、星级、阶段、职业推出，启动时算好，不会变。
 * 边的顺序是上、右、下、左；点数 1–10。
 */
import { getCard, getCatalogPayload } from '../catalog.js';
import { pick, seededRandom } from './seed.js';
import { COSTS, STAGE_BONUS, TOTALS } from './values.js';

const EDGE_MAX = 10;
/** 低星牌至少有一条边特别硬，不然没有上场的理由。 */
const LOW_STARS = 3;

/** 每个职业四条边的比重。rand 决定朝向和小的起伏。 */
const SHAPES = {
  tank: () => [1, 1, 1, 1],
  pioneer: () => [1.5, 0.8, 0.7, 1.4],
  warrior: () => [1.45, 0.75, 1.4, 0.75],
  sniper: (rand) => turned([2.3, 0.75, 1.0, 0.7], rand),
  caster: (rand) => turned([1.9, 1.75, 0.65, 0.6], rand),
  special: (rand) => turned([2.4, 1.05, 0.25, 1.05], rand),
  medic: (rand) => turned([1.2, 0.95, 0.95, 0.95], rand),
  support: (rand) => turned([1.2, 1.15, 0.85, 0.85], rand),
};
const JITTER = { tank: 0.1 };

function turned(shape, rand) {
  const by = Math.floor(rand() * 4);
  return shape.map((_, i) => shape[(i + by) % 4]);
}

function weightsOf(card, rand) {
  const jitter = JITTER[card.profession] || 0.2;
  const weights = SHAPES[card.profession](rand).map((weight) => weight * (1 + (rand() * 2 - 1) * jitter));
  if (card.stars <= LOW_STARS) {
    const top = card.profession === 'tank' ? pick([0, 1, 2, 3], rand) : weights.indexOf(Math.max(...weights));
    weights[top] = Math.max(weights[top], card.profession === 'tank' ? 2.4 : 3);
  }
  return weights;
}

/** 按比重一点一点分，所以总点数变多时每条边只增不减，精二一定不弱于精一。 */
function spread(weights, total) {
  const edges = [1, 1, 1, 1];
  for (let left = total - 4; left > 0; left -= 1) {
    let best = -1;
    let bestNeed = -1;
    for (let i = 0; i < 4; i += 1) {
      const need = edges[i] < EDGE_MAX ? weights[i] / (edges[i] + 0.5) : -1;
      if (need > bestNeed) {
        best = i;
        bestNeed = need;
      }
    }
    edges[best] += 1;
  }
  return edges;
}

function edgesOf(card) {
  const rand = seededRandom(`duel:${card.id}`);
  const weights = weightsOf(card, rand);
  const total = TOTALS[card.stars] + Math.floor(rand() * 2) + STAGE_BONUS[card.stage];
  return spread(weights, total);
}

const table = new Map(getCatalogPayload().cards.map((card) => [card.key, {
  key: card.key,
  id: card.id,
  edges: edgesOf(card),
  cost: COSTS[card.stars][Math.min(card.stage, 3) - 1],
  stars: card.stars,
  stage: card.stage,
  team: card.team,
  profession: card.profession,
}]));

/** 对弈里用的牌：点数、费用、阵营和职业。没有这张卡返回 null。 */
export const duelCard = (key) => table.get(key) || null;
export const allDuelCards = () => [...table.values()];
export const costOf = (keys) => keys.reduce((sum, key) => sum + duelCard(key).cost, 0);
export const nameOf = (key) => getCard(key).name;
