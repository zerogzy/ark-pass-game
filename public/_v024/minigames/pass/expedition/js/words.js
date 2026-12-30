// 牌面上的字：整句说明、变过的数字怎么上色。小牌面的要点由服务器给（card.brief），这里只管写法。
import { esc } from '../../play/shell.js?v=20261230-89';

/** 状态的中文名和颜色归类，图标用同一个代号。 */
export const STATUS_NAMES = {
  vulnerable: '易伤', weak: '虚弱', burn: '灼燃', bind: '束缚', strength: '攻势', regen: '再生', thorns: '反击',
  venom: '毒素', afloat: '浮空', cold: '寒冷', frozen: '冻结', dusk: '黄昏', ember: '余烬', surge: '势头', plate: '装甲', veil: '隐匿',
};

const mark = (part) => {
  if (typeof part === 'string') return part;
  if (part.n === part.base) return String(part.n);
  return `${part.n}${part.n > part.base ? '↑' : '↓'}`;
};
const toneOf = (arrow) => ({ '↑': 'is-up', '↓': 'is-down' }[arrow] || '');

/** 整句说明，变过的数字带颜色。 */
export const sentence = (parts) => parts.map((part) => (
  typeof part === 'string' ? esc(part) : `<b class="${toneOf(mark(part).slice(-1))}">${part.n}</b>`
)).join('');

/** 数字的写法：打几下写 3×6，还会随局面增加的后面带加号。 */
export const amount = ({ n, times = 1, plus = false, percent = false }) => (n === null ? '' : `${n}${percent ? '%' : ''}${times > 1 ? `×${times}` : ''}${plus ? '+' : ''}`);

/** 数字比牌面印的高还是低。 */
export const toneFor = ({ n, base }) => (n === base ? '' : toneOf(n > base ? '↑' : '↓'));
