// 能带的干员和上次的队伍；自动编队在这里算。
import { api } from '../../play/shell.js?v=20261229-85';
import { game } from './store.js?v=20261229-85';

const KEY = 'ark-expedition-squad';
export const SIZE = 4;
let cache = null;

/** 自己的在前、借用的在后，每位一条。回大厅时重新取，抽到新卡马上能带。 */
export async function getRoster({ fresh = false } = {}) {
  if (!cache || fresh) {
    const { owned, borrowed } = await api('expedition/roster');
    cache = [...owned, ...borrowed];
  }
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

/** 上次的队伍，已经不在仓库里的去掉。编了一半的也留着。 */
export function savedSquad(roster) {
  const keys = remembered().length ? remembered() : game.progress.last_squad;
  const found = keys.map((key) => roster.find((member) => member.keys.includes(key))).filter(Boolean);
  return [...new Set(found)].slice(0, SIZE);
}

/** 自动编队：先看星级和阶段，再照顾有人扛、有人打、有人治，能凑上同阵营更好。 */
export function autoSquad(roster) {
  const squad = [];
  const strength = (member) => member.stars * 2 + member.stage * 2 + (member.cards.some((card) => card.signature) ? 2 : 0);
  const fit = (member) => {
    const same = squad.filter((other) => other.profession === member.profession).length;
    const team = squad.some((other) => other.team === member.team) ? 1 : 0;
    const need = ['tank', 'medic'].includes(member.profession) && !same ? 2 : 0;
    return strength(member) + need + team - same * 3;
  };
  while (squad.length < SIZE) {
    const rest = roster.filter((member) => !squad.includes(member));
    if (!rest.length) break;
    squad.push(rest.reduce((best, member) => (fit(member) > fit(best) ? member : best)));
  }
  return squad;
}
