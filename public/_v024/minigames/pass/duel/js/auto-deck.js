// 自动组牌：在费用内挑点数最高、四个方向都有硬边的五张。只算数据，测试直接引用。
const SIZE = 5;
/** 分别偏重某个方向各挑一套，再比哪套最均衡。 */
const LEANS = [
  [1, 1, 1, 1], [1.3, 1, 1, 1], [1, 1.3, 1, 1], [1, 1, 1.3, 1], [1, 1, 1, 1.3],
  [1.2, 1.2, 1, 1], [1, 1.2, 1.2, 1], [1, 1, 1.2, 1.2], [1.2, 1, 1, 1.2], [1.2, 1, 1.2, 1], [1, 1.2, 1, 1.2],
];

/** 一条硬边比几条平均的边有用，大数多算一些。 */
const worth = (edges, lean = LEANS[0]) => edges.reduce((sum, edge, at) => sum + edge ** 1.35 * lean[at], 0);

/** 每位干员最多挑一张，费用不超的前提下总价值最高的五张。 */
function pack(people, budget, lean) {
  // best[张数][费用]
  const best = Array.from({ length: SIZE + 1 }, () => Array(budget + 1).fill(null));
  best[0][0] = { value: 0, keys: [] };
  for (const versions of people) {
    for (let count = SIZE - 1; count >= 0; count -= 1) {
      for (let spent = budget; spent >= 0; spent -= 1) {
        const from = best[count][spent];
        if (!from) continue;
        for (const { key, edges, cost } of versions) {
          const total = spent + cost;
          if (total > budget) continue;
          const value = from.value + worth(edges, lean);
          if (!best[count + 1][total] || best[count + 1][total].value < value) best[count + 1][total] = { value, keys: [...from.keys, key] };
        }
      }
    }
  }
  return best[SIZE].filter(Boolean).sort((a, b) => b.value - a.value)[0]?.keys || null;
}

/** 每种费用只留最有价值的这些人，几百位干员也能马上算完。 */
const SHORTLIST = 14;

/** cards 是能带的牌 { key, id, edges, cost }，返回五张牌的键，凑不出来返回 null。 */
export function autoDeck(cards, budget) {
  const byKey = new Map(cards.map((card) => [card.key, card]));
  const perCost = new Map();
  for (const card of [...cards].sort((a, b) => worth(b.edges) - worth(a.edges))) {
    const list = perCost.get(card.cost) || [];
    perCost.set(card.cost, list);
    if (list.length < SHORTLIST) list.push(card);
  }
  const people = new Map();
  for (const card of [...perCost.values()].flat()) people.set(card.id, [...(people.get(card.id) || []), card]);

  const score = (keys) => {
    const deck = keys.map((key) => byKey.get(key).edges);
    // 每个方向看最大的两条，只有一张能打的方向很容易被针对
    const sides = [0, 1, 2, 3].map((at) => deck.map((edges) => edges[at]).sort((a, b) => b - a));
    const pairs = sides.map(([top, second]) => top + second);
    return deck.reduce((sum, edges) => sum + worth(edges), 0) + Math.min(...pairs) * 4 + pairs.reduce((sum, pair) => sum + pair, 0);
  };
  const decks = LEANS.map((lean) => pack([...people.values()], budget, lean)).filter(Boolean);
  const winner = decks.sort((a, b) => score(b) - score(a))[0];
  return winner ? winner.sort((a, b) => byKey.get(b).cost - byKey.get(a).cost) : null;
}
