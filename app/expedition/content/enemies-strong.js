/**
 * 强敌和首领，写法同 enemies-normal.js。
 * phases 是阶段：生命降到 below 以下时进入，enter 是换阶段时立刻生效的效果；passive 是这个阶段一直生效的机制。
 */
const hit = (n, times = 1) => ({ op: 'hit', n, times });
const block = (n, to = 'self') => ({ op: 'block', n, to });
const gain = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const inflict = (id, n) => ({ op: 'status', id, n });
const noise = (n) => ({ op: 'add', card: 'noise', n });

export const STRONG_ENEMIES = [
  // 第一层强敌
  { id: 'hellagur', op: 'char_188_helage:1', kind: 'elite', hp: [68, 72],
    moves: {
      moon: ['新月', hit(11)],
      stance: ['沉肩', hit(6), block(8)],
      full: ['满月', hit(7, 2)],
      fall: ['落月', hit(16)],
    },
    phases: [
      { loop: ['moon', 'stance', 'full'] },
      { below: 0.5, name: '将军', line: '这一刀，不会再收了。', enter: [gain('strength', 2)], loop: ['fall', 'full'] },
    ] },
  { id: 'schwarz', op: 'char_340_shwaz:1', kind: 'elite', hp: [60, 64],
    moves: {
      aim: ['校准', gain('strength', 2), block(8)],
      bolt: ['弩箭', hit(10)],
      final: ['终结射击', hit(18), inflict('vulnerable', 1)],
    },
    phases: [{ loop: ['bolt', 'aim', 'final'] }] },

  // 第二层强敌
  { id: 'phantom', op: 'char_250_phatom:1', kind: 'elite', hp: [112, 118],
    moves: {
      overture: ['序曲', hit(5, 3), noise(1)],
      mirror: ['镜中人', block(16), noise(2)],
      aria: ['咏叹', hit(18)],
      finale: ['终幕', hit(6, 4)],
    },
    phases: [
      { loop: ['overture', 'mirror', 'aria'] },
      { below: 0.4, name: '谢幕', line: '灯光，该熄了。', enter: [block(18)], loop: ['finale', 'aria'] },
    ] },
  { id: 'ifrit', op: 'char_134_ifrit:1', kind: 'elite', hp: [106, 112],
    moves: {
      breath: ['喷吐', hit(9), inflict('burn', 4)],
      scorch: ['灼地', hit(6, 2), inflict('burn', 2)],
      roar: ['暴走', hit(16), gain('strength', 2)],
    },
    phases: [{ loop: ['breath', 'scorch', 'roar'], passive: { name: '余温', on: 'roundEnd', every: 2, fx: [inflict('burn', 1)] } }] },

  // 第三层强敌
  { id: 'typhon', op: 'char_2012_typhon:1', kind: 'elite', hp: [150, 158],
    moves: {
      snare: ['冰原陷阱', hit(9), inflict('bind', 2)],
      twin: ['连珠箭', hit(8, 3)],
      hunt: ['永恒狩猎', hit(30)],
      hide: ['伏低', block(20), gain('strength', 2)],
    },
    phases: [{ loop: ['snare', 'twin', 'hide', 'hunt'] }] },
  { id: 'hoederer', op: 'char_4088_hodrer:1', kind: 'elite', hp: [164, 172],
    moves: {
      sweep: ['横斩', hit(20)],
      ember: ['余火', hit(12), inflict('burn', 4)],
      brace: ['支剑', block(18), gain('regen', 4)],
      sever: ['断首', hit(14, 2)],
    },
    phases: [
      { loop: ['sweep', 'ember', 'brace'] },
      { below: 0.5, name: '佣兵的觉悟', line: '合同还没结束。', enter: [gain('strength', 3), { op: 'cleanse' }], loop: ['sever', 'ember', 'sweep'] },
    ] },
];

export const BOSSES = [
  { id: 'surtr', op: 'char_350_surtr:2', kind: 'boss', hp: [138, 138],
    moves: {
      cut: ['熔剑', hit(11), inflict('burn', 2)],
      guard: ['回忆', block(12), gain('strength', 1)],
      chop: ['裂焰', hit(7, 2)],
      dusk: ['黄昏', hit(9, 2)],
      afterglow: ['残照', hit(17)],
    },
    phases: [
      { loop: ['cut', 'chop', 'guard'] },
      { below: 0.5, name: '黄昏', line: '那就烧到最后。', enter: [{ op: 'cleanse' }, gain('strength', 1)], loop: ['dusk', 'afterglow'],
        passive: { name: '燃尽', on: 'roundEnd', fx: [gain('strength', 1), { op: 'lose', n: 6, to: 'self' }] } },
    ] },
  { id: 'skadi2', op: 'char_1012_skadi2:2', kind: 'boss', hp: [230, 230],
    moves: {
      tide: ['潮声', hit(13), inflict('weak', 1)],
      gather: ['聚潮', block(24)],
      surge: ['倾覆', hit(12), { ...hit(12), when: 'hasBlock' }],
      hymn: ['深海颂歌', hit(6, 3), inflict('vulnerable', 1)],
      drown: ['沉溺', hit(16), inflict('bind', 2)],
    },
    phases: [
      { loop: ['tide', 'hymn', 'gather', 'surge'], passive: { name: '潮汐', on: 'turnEnd', when: 'hasBlock', fx: [{ op: 'heal', n: 8 }] } },
      { below: 0.5, name: '涨潮', line: '听见了吗？海在唱歌。', enter: [block(20), gain('strength', 2)], loop: ['drown', 'gather', 'surge', 'hymn'],
        passive: { name: '潮汐', on: 'turnEnd', when: 'hasBlock', fx: [{ op: 'heal', n: 8 }] } },
    ] },
  { id: 'civilight', op: 'char_4134_cetsyr:2', kind: 'boss', hp: [330, 330],
    moves: {
      word: ['低语', hit(18), noise(1)],
      weave: ['织忆', block(20), inflict('vulnerable', 2)],
      thread: ['丝线', hit(7, 3)],
      crown: ['黑冠', hit(26)],
      requiem: ['安魂', hit(10, 3)],
      mercy: ['垂怜', block(26), gain('strength', 2), inflict('weak', 2)],
    },
    phases: [
      { loop: ['word', 'thread', 'weave', 'crown'], passive: { name: '回响', on: 'play', every: 12, fx: [gain('strength', 1), noise(1)] } },
      { below: 0.6, name: '记忆', line: '你们走过的路，我都记得。', enter: [{ op: 'cleanse' }, noise(2)], loop: ['thread', 'crown', 'mercy'],
        passive: { name: '回响', on: 'play', every: 10, fx: [gain('strength', 1), noise(1)] } },
      { below: 0.3, name: '告别', line: '那么，请越过我。', enter: [gain('strength', 2)], loop: ['requiem', 'crown'],
        passive: { name: '回响', on: 'play', every: 8, fx: [gain('strength', 1)] } },
    ] },
];

/** 每层的强敌和首领。 */
export const ELITES_BY_ACT = [['hellagur', 'schwarz'], ['phantom', 'ifrit'], ['typhon', 'hoederer']];
export const BOSS_BY_ACT = ['surtr', 'skadi2', 'civilight'];
