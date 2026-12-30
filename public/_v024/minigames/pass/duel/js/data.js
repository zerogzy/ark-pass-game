// 对弈的数据：牌表、干员资料、大厅内容。各页都从 store 里取，取数据和刷新也在这里。
import { api, setBalance } from '../../play/shell.js?v=20261230-87';

const V = 'v=20261230-87';
export const JOBS = {
  pioneer: '先锋', warrior: '近卫', tank: '重装', sniper: '狙击', caster: '术师', medic: '医疗', support: '辅助', special: '特种',
};
export const STAGES = ['', '精一', '精二', '大隐藏', '大隐藏'];

/** table 是牌表（费用上限、规约说明、奖励），home 是大厅，owned 是拥有的卡。 */
export const store = { table: null, home: null, owned: new Set() };
const cards = new Map();

/** 一张牌的全部资料：名字、星级、职业、阵营、四边点数和费用。不认识的牌返回 null。 */
export const info = (key) => cards.get(key) || null;
export const nameOf = (key) => info(key)?.name || '';

/** 半身像。大隐藏的画面和精二一样；stage 可以指定用哪个阶段的，海报上要透明底的精一。 */
export function bust(key, stage) {
  const [id, own] = key.split(':');
  return `../media/bust/${id}_${Math.min(2, stage || Number(own))}.webp?${V}`;
}

/** 自己有的加上借用的，都能带。 */
export const usable = () => [...new Set([...store.owned, ...store.table.loans])].filter(info);
export const isLoan = (key) => !store.owned.has(key) && store.table.loans.includes(key);
export const canBring = (key) => store.owned.has(key) || store.table.loans.includes(key);
export const costOf = (keys) => keys.reduce((sum, key) => sum + (info(key)?.cost || 0), 0);

async function read(path) {
  const response = await fetch(`../api/${path}`, { credentials: 'same-origin' });
  if (!response.ok) throw Object.assign(new Error('服务器忙不过来，稍后再试。'), { status: response.status });
  return response.json();
}

/** 牌表和图鉴启动后不变，取一次就够。 */
async function loadTables() {
  if (store.table) return;
  const offline = () => {
    throw Object.assign(new Error('网络断了，连上再试。'), { status: 0 });
  };
  const [table, catalog] = await Promise.all([read('duel/cards'), read('catalog')]).catch((error) => {
    if (error.status) throw error;
    return offline();
  });
  for (const { key, id, name, stars, stage, profession, team } of catalog.cards) {
    const row = table.cards[key];
    if (row) cards.set(key, { key, id, name, stars, stage, profession, team, edges: row.slice(0, 4), cost: row[4] });
  }
  store.table = table;
}

export async function loadHome() {
  const [home] = await Promise.all([api('duel/home', {}, { retry: true }), loadTables()]);
  store.home = home;
  store.owned = new Set(home.owned);
  setBalance(home.balance);
  return home;
}

/** 第一章没打完时，接下来该打的那位守擂人；打完了是 undefined。 */
export const starterKeeper = () => store.home.chapters[0].keepers.find(({ open, cleared }) => open && !cleared);

/** 牌组改过之后只更新这两项，不用重取大厅。 */
export function keepDecks({ decks, defense }) {
  if (decks) store.home.decks = decks;
  store.home.defense = defense;
}

/** 记在本机的小事：看没看过引导、上次用哪套牌、没组完的牌。 */
export function recall(name, fallback) {
  try {
    return JSON.parse(localStorage.getItem(`ark-duel-${name}`)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function remember(name, value) {
  try {
    localStorage.setItem(`ark-duel-${name}`, JSON.stringify(value));
  } catch { /* 存不了就算了 */ }
}
