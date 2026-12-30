// 首批十二位干员：规则里的代号对应哪位、用什么颜色、好不好上手（1 到 3）。牌的边、计数的底色都按人分，一眼看出是谁的。
const OPS = {
  texas: { id: 'char_1028_texas2', tone: '#5b6f8f', ease: 2 },
  exusiai: { id: 'char_103_angel', tone: '#c8452f', ease: 1 },
  w: { id: 'char_113_cqbw', tone: '#8e1f2c', ease: 3 },
  chen: { id: 'char_010_chen', tone: '#2c5fa8', ease: 1 },
  hoshiguma: { id: 'char_136_hsguma', tone: '#2f7d5b', ease: 1 },
  surtr: { id: 'char_350_surtr', tone: '#d0521b', ease: 3 },
  mlyss: { id: 'char_249_mlyss', tone: '#1f93a6', ease: 2 },
  heyak: { id: 'char_4027_heyak', tone: '#6a7d2c', ease: 3 },
  sbell: { id: 'char_1046_sbell2', tone: '#5a86c4', ease: 2 },
  crow: { id: 'char_421_crow', tone: '#8a3a63', ease: 1 },
  necras: { id: 'char_450_necras', tone: '#5b4a8c', ease: 2 },
  bluep: { id: 'char_129_bluep', tone: '#2646a0', ease: 1 },
};

export const opOf = (code) => OPS[code] || null;
export const toneOf = (code) => OPS[code]?.tone || '#6b7078';
/** 头像底下写不下全名的，写平时叫的那个。 */
export const shortOf = ({ id, name }) => (id === 'char_1028_texas2' ? '德克萨斯' : name);
export const easeOf = (code) => OPS[code]?.ease || 1;
/** 局面里认人用的 key 带阶段，小人和立绘只认编号。 */
export const idOf = (key) => (key ? key.split(':')[0] : '');

/** 不是主角的人也要有个固定的颜色：按名字挑一个。 */
const TONES = ['#3f7f8f', '#8a5a9c', '#8c7440', '#5d8f4a', '#a85a34', '#4b5f86', '#96485f', '#5f7a70'];
export function idTone(who) {
  const own = Object.values(OPS).find(({ id }) => id === who);
  return own ? own.tone : TONES[[...who].reduce((sum, letter) => sum + letter.codePointAt(0), 0) % TONES.length];
}
