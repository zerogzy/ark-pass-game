// 仓库的筛选、排序、同款归组和重复卡整理。只算数据，不碰页面，测试直接引用。
import { starCount } from './pass-traits.js?v=20261230-86';

/** 按星级分的几类，从高到低；大隐藏单独一类，不算进它的官方星级里。 */
export const GROUPS = ['hidden', 6, 5, 4, 3, 2, 1];
export const SORTS = {
  rank: '星级从高到低',
  fresh: '最近获得',
  wear: '磨损从低到高',
  serial: '钢印号从小到大',
  many: '重复最多',
};
export const DEFAULTS = { star: 'all', stage: 'all', finish: 'all', sort: 'rank', stack: true };

export const groupOf = (card) => (card?.hidden ? 'hidden' : starCount(card));
const wearOf = (item) => Number(item.wear_float) || 0;
const idOf = (item) => Number(item.instance_id) || 0;
const serialOf = (item) => Number(item.serial_number) || 0;
/** 磨损低的在前；一样时钢印号小的在前，再一样时先抽到的在前。 */
const byWear = (a, b) => wearOf(a) - wearOf(b) || serialOf(a) - serialOf(b) || idOf(a) - idOf(b);

/**
 * 给仓库里的每张卡配上图鉴资料。返回 { item, card, finish, group, kind }：kind 相同就是同款，
 * 同一位干员、同一阶段、同一种款式才算。finishOf(card, item) 给出款式编号，0 是默认款式。
 */
export function readShelf(instances, cardMap, finishOf) {
  return instances.map((item) => {
    const card = cardMap.get(item.key);
    const finish = card ? finishOf(card, item) : 0;
    return { item, card, finish, group: groupOf(card), kind: `${item.key}|${finish}` };
  });
}

/** 按星级之外的条件筛选。 */
const fits = ({ card, finish }, { stage, finish: style }) => (stage === 'all' || (Number(card?.stage) > 1 ? 2 : 1) === Number(stage))
  && (style === 'all' || (style === 'plain') === (!finish && !card?.hidden));

export function filterShelf(shelf, options) {
  return shelf.filter((entry) => fits(entry, options) && (options.star === 'all' || String(entry.group) === String(options.star)));
}

/** 每一类星级各有多少张，别的条件照样算上。 */
export function countGroups(shelf, options) {
  const counts = Object.fromEntries(GROUPS.map((group) => [group, 0]));
  for (const entry of shelf) if (fits(entry, options)) counts[entry.group] += 1;
  return counts;
}

/** 归成一摞一摞：每摞是同款的卡，磨损最低的在最前。不归组时每张自成一摞。 */
export function stackShelf(entries, together = true) {
  if (!together) return entries.map((entry) => [entry]);
  const stacks = new Map();
  for (const entry of entries) {
    if (!stacks.has(entry.kind)) stacks.set(entry.kind, []);
    stacks.get(entry.kind).push(entry);
  }
  return [...stacks.values()].map((stack) => stack.sort((a, b) => byWear(a.item, b.item)));
}

const newest = (stack) => Math.max(...stack.map(({ item }) => idOf(item)));
/** 大隐藏在最前，然后按星级，同星级里精二在前。 */
const rankOf = ([{ card, group }]) => (group === 'hidden' ? 100 : group * 10) + (Number(card?.stage) || 0);
const ORDER = {
  rank: (a, b) => rankOf(b) - rankOf(a),
  fresh: () => 0,
  wear: (a, b) => wearOf(a[0].item) - wearOf(b[0].item),
  serial: (a, b) => Math.min(...a.map(({ item }) => serialOf(item))) - Math.min(...b.map(({ item }) => serialOf(item))),
  many: (a, b) => b.length - a.length || rankOf(b) - rankOf(a),
};

/** 排好先后，分不出时最近获得的在前。 */
export const sortStacks = (stacks, sort) => [...stacks].sort((a, b) => (ORDER[sort] || ORDER.rank)(a, b) || newest(b) - newest(a));

/**
 * 重复卡里哪些可以回收：每款留下磨损最低的一张，锁定、置顶和正在展示（shown）的也留着。
 * special 为假时特殊款式和大隐藏一张都不动。返回要回收的卡，规则和 app/recycle.js 的一致。
 */
export function spareOf(entries, { shown = null, special = false } = {}) {
  const spare = [];
  for (const stack of stackShelf(entries)) {
    const [{ card, finish }] = stack;
    if (!special && (finish || card?.hidden)) continue;
    spare.push(...stack.slice(1).filter(({ item }) => !item.locked && !item.pinned && idOf(item) !== Number(shown ?? -1)));
  }
  return spare;
}

export const priceOf = (entries) => entries.reduce((sum, { item }) => sum + Math.max(0, Math.floor(Number(item.resale) || 0)), 0);
