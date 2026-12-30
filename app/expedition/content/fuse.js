/**
 * 双生炉焊出来的牌：代号写成 fuse:甲+乙，谁焊之前已经精修就在后面加 ^，牌面用的时候现拼。
 * 局里只存代号，不用另存一份牌面，内容改了数值也跟着变。
 */
const PREFIX = 'fuse:';

export const isFused = (id) => id.startsWith(PREFIX);

/** 已经精修的那一半：把 [原版, 精修后] 都换成精修后的数。 */
function refined(value) {
  if (Array.isArray(value)) {
    return value.length === 2 && value.every((item) => typeof item === 'number') ? value[1] : value.map(refined);
  }
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, refined(item)]));
  return value;
}

const at = (value, index) => (Array.isArray(value) ? value[index] : value);
/** 精修以后的整张牌面：先换掉 up 里写的，再把数都取成精修后的。 */
const polished = (def) => refined({ ...def, ...def.up, up: undefined });

/** 两半拼起来的费用、效果和词条。 */
function joined(a, b) {
  const flags = {};
  for (const half of [a, b]) {
    for (const [key, value] of Object.entries(half)) if (value === true) flags[key] = true;
  }
  const { grow = b.grow, cheaper = b.cheaper } = a;
  return {
    ...flags,
    ...(grow ? { grow } : {}),
    ...(cheaper ? { cheaper } : {}),
    cost: [0, 1].map((index) => Math.max(at(a.cost, index), at(b.cost, index))),
    fx: [...a.fx, ...b.fx],
  };
}

/** 焊出来的牌算少见，归第一张的主人。 */
function weld(id, a, b) {
  return { id, name: `${a.name}·${b.name}`, kind: a.kind, op: a.op, tier: 2, ...joined(a, b), up: joined(polished(a), polished(b)) };
}

/** 全部牌面的表。查到焊出来的代号时现拼一份并记住；遍历时只有原本的牌。 */
export class CardBook extends Map {
  #welded = new Map();

  get(id) {
    if (typeof id !== 'string' || !isFused(id)) return super.get(id);
    if (!this.#welded.has(id)) {
      const halves = id.slice(PREFIX.length).split('+').map((part) => {
        const def = super.get(part.replace('^', ''));
        return part.endsWith('^') ? polished(def) : def;
      });
      this.#welded.set(id, weld(id, ...halves));
    }
    return this.#welded.get(id);
  }

  has(id) {
    return super.has(id) || (typeof id === 'string' && isFused(id));
  }
}

/** 能不能放进炉子：焊过的、打不出去的、费用不固定的不行。 */
export const weldable = (def) => !isFused(def.id) && !def.unplayable && def.cost !== 'x';

/** 两张牌焊成一张。两张都精修过就算精修；强度取平均，归第一张的主人。 */
export function fuseCards(a, b) {
  const both = a.up && b.up;
  const part = (card) => `${card.id}${card.up && !both ? '^' : ''}`;
  return {
    id: `${PREFIX}${part(a)}+${part(b)}`,
    key: a.key,
    up: both,
    power: Math.round(((a.power + b.power) / 2) * 100) / 100,
    ...(a.chip || b.chip ? { chip: a.chip || b.chip } : {}),
  };
}
