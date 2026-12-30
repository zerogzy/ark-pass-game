// 能上场的干员和上次的队伍。十二位人人能用，抽到的有加成；带一到三位。
import { api } from '../../play/shell.js?v=20261230-89';
import { game } from './store.js?v=20261230-89';

const KEY = 'ark-expedition-squad';
export const SIZE = 3;
let cache = null;

/** 回大厅时重新取，抽到新卡马上有加成。 */
export async function getRoster({ fresh = false } = {}) {
  if (!cache || fresh) cache = (await api('expedition/roster')).operators;
  return cache;
}

function remembered() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export const keepSquad = (members) => localStorage.setItem(KEY, JSON.stringify(members.map((member) => member.key)));

/** 上次的队伍，按干员认。一位都没有就先放上第一位，新玩家点出发就能走。 */
export function savedSquad(roster) {
  const keys = remembered().length ? remembered() : game.progress.last_squad || [];
  const found = keys.map((key) => roster.find((member) => member.id === key.split(':')[0])).filter(Boolean);
  return found.length ? [...new Set(found)].slice(0, SIZE) : roster.slice(0, 1);
}
