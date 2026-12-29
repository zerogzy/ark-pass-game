/**
 * 一般残响。op 是用谁的立绘；moves 是会做的动作，loop 是固定的行动顺序，starts 是可能的起手位置。
 * 效果写法和牌一样，只是站在敌人这边：foe 是玩家，allies 是全体敌人。攻击写在前面，减益和增益写在后面，意图的数字才和实际一致。
 */
const hit = (n, times = 1) => ({ op: 'hit', n, times });
const block = (n, to = 'self') => ({ op: 'block', n, to });
const gain = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const inflict = (id, n) => ({ op: 'status', id, n });
const noise = (n) => ({ op: 'add', card: 'noise', n });

export const NORMAL_ENEMIES = [
  // 第一层
  { id: 'texas', op: 'char_102_texas:1', hp: [30, 34], loop: ['slash', 'rush', 'guard'], starts: [0, 1],
    moves: { slash: ['斩击', hit(9)], rush: ['快剑', hit(3, 3)], guard: ['收势', hit(5), block(6)] } },
  { id: 'lappland', op: 'char_140_whitew:1', hp: [32, 36], loop: ['bite', 'howl', 'fang'], starts: [0, 2],
    moves: { bite: ['撕咬', hit(8)], howl: ['冷笑', hit(5), inflict('weak', 1)], fang: ['双牙', hit(5, 2)] } },
  { id: 'red', op: 'char_144_red:1', hp: [20, 23], loop: ['stab', 'stab', 'hide'], starts: [0, 1],
    moves: { stab: ['突刺', hit(3, 2)], hide: ['隐入阴影', block(6), gain('strength', 1)] } },
  { id: 'nearl', op: 'char_148_nearl:1', hp: [27, 30], loop: ['shine', 'strike', 'strike'], starts: [0, 1],
    moves: { shine: ['庇护', block(6, 'allies')], strike: ['锤击', hit(6)] } },
  { id: 'susuro', op: 'char_298_susuro:1', hp: [19, 22], loop: ['jab', 'mend'], starts: [0],
    moves: { jab: ['针剂', hit(5)], mend: ['急救', { op: 'heal', n: 5, to: 'allies' }] } },
  { id: 'meteo', op: 'char_219_meteo:1', hp: [22, 25], loop: ['shell', 'crack', 'shell'], starts: [0, 1],
    moves: { shell: ['榴弹', hit(7)], crack: ['碎甲弹', hit(4), inflict('vulnerable', 1)] } },

  // 第二层
  { id: 'specter', op: 'char_143_ghost:1', hp: [56, 62], loop: ['saw', 'pray', 'frenzy'], starts: [0, 1],
    moves: { saw: ['圆锯', hit(13)], pray: ['低语', gain('strength', 2), block(8)], frenzy: ['乱锯', hit(6, 2)] } },
  { id: 'vulcan', op: 'char_163_hpsts:1', hp: [50, 55], loop: ['forge', 'hammer', 'hammer'], starts: [0],
    moves: { forge: ['淬火', gain('thorns', 2), block(9)], hammer: ['锻打', hit(11)] } },
  { id: 'skyfire', op: 'char_166_skfire:1', hp: [36, 40], loop: ['flame', 'meteor'], starts: [0, 1],
    moves: { flame: ['点火', hit(6), inflict('burn', 3)], meteor: ['坠火', hit(12)] } },
  { id: 'pramanix', op: 'char_174_slbell:1', hp: [34, 38], loop: ['bell', 'snow', 'snow'], starts: [0, 1],
    moves: { bell: ['摇铃', inflict('vulnerable', 2), inflict('bind', 1)], snow: ['落雪', hit(9)] } },
  { id: 'ptilopsis', op: 'char_128_plosis:1', hp: [32, 36], loop: ['scan', 'repair'], starts: [0],
    moves: { scan: ['扫描', hit(8)], repair: ['修复程序', { op: 'heal', n: 8, to: 'allies' }, gain('strength', 1, 'allies')] } },

  // 第三层
  { id: 'executor', op: 'char_279_excu:1', hp: [72, 78], loop: ['burst', 'reload', 'verdict'], starts: [0, 2],
    moves: { burst: ['连射', hit(5, 4)], reload: ['装填', block(12), gain('strength', 2)], verdict: ['执行', hit(19)] } },
  { id: 'lava2', op: 'char_1011_lava2:1', hp: [58, 64], loop: ['blaze', 'curse', 'inferno'], starts: [0, 1],
    moves: { blaze: ['炎刃', hit(8), inflict('burn', 4)], curse: ['杂念', hit(9), noise(2)], inferno: ['炎狱', hit(8, 2)] } },
  { id: 'shamare', op: 'char_254_vodfox:1', hp: [50, 55], loop: ['doll', 'hex', 'claw'], starts: [0, 1],
    moves: { doll: ['诅咒人偶', inflict('vulnerable', 2), inflict('weak', 2)], hex: ['缠缚', hit(8), inflict('bind', 1)], claw: ['夜爪', hit(14)] } },
  { id: 'mudfall', op: 'char_4025_aprot2:1', hp: [74, 80], loop: ['wall', 'crush', 'crush'], starts: [0, 1],
    moves: { wall: ['筑垒', block(14, 'allies'), gain('strength', 1, 'allies')], crush: ['碾压', hit(15)] } },
  { id: 'poison', op: 'char_129_bluep:1', hp: [52, 57], loop: ['venom', 'twin'], starts: [0, 1],
    moves: { venom: ['毒矢', hit(7), inflict('burn', 3)], twin: ['连矢', hit(7, 2)] } },
];

/** 每层的遭遇：easy 是第一场，hard 是后面的。 */
export const ENCOUNTERS = [
  {
    easy: [['texas'], ['lappland'], ['red', 'susuro'], ['meteo']],
    hard: [['red', 'meteo'], ['nearl', 'meteo'], ['texas', 'susuro'], ['lappland', 'red'], ['nearl', 'susuro', 'red']],
  },
  {
    easy: [['specter'], ['skyfire'], ['vulcan'], ['pramanix']],
    hard: [['specter', 'ptilopsis'], ['skyfire', 'pramanix'], ['vulcan', 'skyfire'], ['ptilopsis', 'pramanix']],
  },
  {
    easy: [['executor'], ['mudfall'], ['lava2']],
    hard: [['executor', 'shamare'], ['mudfall', 'poison'], ['lava2', 'poison'], ['shamare', 'lava2']],
  },
];
