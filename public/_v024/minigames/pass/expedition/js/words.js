// 牌的效果缩成一两个词：手牌小，只写「伤害 6」「护盾 7」；整句留给放大的牌。
import { esc } from '../../play/shell.js?v=20261230-86';

/** 状态的中文名和颜色归类，图标用同一个代号。 */
export const STATUS_NAMES = {
  vulnerable: '易伤', weak: '虚弱', burn: '灼燃', bind: '束缚', strength: '攻势', regen: '再生', thorns: '反击',
};
const STATUS_IDS = Object.fromEntries(Object.entries(STATUS_NAMES).map(([id, name]) => [name, id]));

const NUMBER = '(\\d+)([↑↓]?)';
const RULES = [
  [`造成 ${NUMBER} 点伤害`, 'hit', '伤害'],
  [`所有敌人失去 ${NUMBER} 点生命`, 'hit', '失血'],
  [`一名敌人失去 ${NUMBER} 点生命`, 'hit', '失血'],
  [`获得 ${NUMBER} 点护盾`, 'block', '护盾'],
  [`回复 ${NUMBER} 点生命`, 'heal', '回复'],
  [`抽 ${NUMBER} 张牌`, 'draw', '抽牌'],
  [`获得 ${NUMBER} 点费用`, 'energy', '费用'],
].map(([pattern, id, label]) => [new RegExp(pattern), id, label]);
const TIMES = new RegExp(`共 ${NUMBER} 次`);
const STATUS = new RegExp(`${NUMBER} 层(..)`);

const mark = (part) => {
  if (typeof part === 'string') return part;
  if (part.n === part.base) return String(part.n);
  return `${part.n}${part.n > part.base ? '↑' : '↓'}`;
};
const toneOf = (arrow) => ({ '↑': 'is-up', '↓': 'is-down' }[arrow] || '');

/** 从说明里读出主要效果，每条 { id, label, n, tone, times, all }。带条件的句子不读，放大后再看整句。 */
export function briefOf(card) {
  const out = [];
  for (const sentence of (card.live || card.parts).map(mark).join('').split('。')) {
    if (!sentence || /^若/.test(sentence)) continue;
    for (const clause of sentence.split('，')) {
      const times = clause.match(TIMES);
      if (times && out.length) {
        out.at(-1).times = Number(times[1]);
        continue;
      }
      const all = clause.includes('所有敌人');
      const rule = RULES.find(([pattern]) => pattern.test(clause));
      const status = clause.match(STATUS);
      if (rule) {
        const [, n, arrow] = clause.match(rule[0]);
        out.push({ id: rule[1], label: all && rule[1] === 'hit' ? '全体' : rule[2], n: Number(n), tone: toneOf(arrow), all });
      } else if (status && STATUS_IDS[status[3]] && /获得|施加/.test(clause)) {
        out.push({ id: STATUS_IDS[status[3]], label: status[3], n: Number(status[1]), tone: toneOf(status[2]), all });
      }
    }
  }
  return out;
}

/** 整句说明，变过的数字带颜色。 */
export const sentence = (parts) => parts.map((part) => (
  typeof part === 'string' ? esc(part) : `<b class="${toneOf(mark(part).slice(-1))}">${part.n}</b>`
)).join('');

/** 打几下的写法：3×6。 */
export const amount = ({ n, times = 1 }) => (times > 1 ? `${n}×${times}` : String(n));
