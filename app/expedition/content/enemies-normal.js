/**
 * 一般敌人，名字和小人编号（model）都是官方的。moves 是会做的动作，loop 是固定的行动顺序，starts 是可能的起手位置；
 * status 是登场就有的状态，last 是倒下时的遗招。
 * 效果写法和牌一样，只是站在敌人这边：foe 是玩家，allies 是全体敌人。攻击写在前面，减益和增益写在后面，意图的数字才和实际一致。
 */
const hit = (n, times = 1) => ({ op: 'hit', n, times });
const block = (n, to = 'self') => ({ op: 'block', n, to });
const gain = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const inflict = (id, n) => ({ op: 'status', id, n });
const noise = (n) => ({ op: 'add', card: 'noise', n });

export const NORMAL_ENEMIES = [
  // 第一层：整合运动
  { id: 'slime', act: 1, model: '1007_slime', name: '源石虫', hp: [13, 16], loop: ['ram', 'ram', 'swell'], starts: [0, 1],
    moves: { ram: ['冲撞', hit(5)], swell: ['蠕动', hit(3), gain('strength', 1)] } },
  { id: 'bslime', act: 1, model: '1021_bslime', name: '高能源石虫', hp: [15, 18], loop: ['ram', 'charge'], starts: [0, 1],
    last: [hit(6)], moves: { ram: ['冲撞', hit(6)], charge: ['充能', gain('strength', 2)] } },
  { id: 'hound', act: 1, model: '1000_gopro', name: '猎狗', hp: [18, 21], loop: ['bite', 'chain', 'bite'], starts: [0, 1],
    moves: { bite: ['扑咬', hit(6)], chain: ['连咬', hit(3, 3)] } },
  { id: 'soldier', act: 1, model: '1002_nsabr', name: '士兵', hp: [28, 32], loop: ['slash', 'guard', 'slash'], starts: [0, 1],
    moves: { slash: ['劈砍', hit(8)], guard: ['戒备', hit(5), block(6)] } },
  { id: 'bow', act: 1, model: '1003_ncbow', name: '弩手', hp: [20, 24], loop: ['shot', 'aim', 'pierce'], starts: [0, 1],
    moves: { shot: ['射击', hit(7)], aim: ['瞄准', inflict('vulnerable', 1)], pierce: ['重矢', hit(10)] } },
  { id: 'wizard', act: 1, model: '1011_wizard', name: '术师', hp: [22, 25], loop: ['spark', 'curse', 'spark'], starts: [0, 1],
    moves: { spark: ['源石技艺', hit(7)], curse: ['烧灼', hit(4), inflict('burn', 2)] } },
  { id: 'litamr', act: 1, model: '1015_litamr', name: '轻甲卫兵', hp: [30, 34], loop: ['strike', 'cover', 'strike'], starts: [0, 1],
    moves: { strike: ['挥击', hit(8)], cover: ['掩护', block(6, 'allies')] } },
  { id: 'mob', act: 1, model: '1027_mob', name: '暴徒', hp: [24, 28], loop: ['club', 'club', 'yell'], starts: [0, 2],
    moves: { club: ['棍棒', hit(7)], yell: ['起哄', gain('strength', 1, 'allies')] } },
  { id: 'crab', act: 1, model: '1016_diaman', name: '磐蟹', hp: [16, 19], status: { plate: 2 }, loop: ['pinch', 'shell'], starts: [0, 1],
    moves: { pinch: ['钳击', hit(7)], shell: ['缩壳', hit(4), block(6)] } },
  { id: 'hidden', act: 1, model: '1019_jshoot', name: '隐形弩手', hp: [22, 25], status: { veil: 2 }, loop: ['shot', 'fade', 'burst'], starts: [0],
    moves: { shot: ['暗箭', hit(7)], fade: ['隐入阴影', gain('veil', 2)], burst: ['连弩', hit(4, 2)] } },

  // 第二层：雪原和游击队
  { id: 'yeti', act: 2, model: '1064_snsbr', name: '雪怪小队', hp: [44, 49], loop: ['chop', 'frost', 'chop'], starts: [0, 1],
    moves: { chop: ['劈砍', hit(11)], frost: ['寒气', hit(6), inflict('bind', 1)] } },
  { id: 'yetibow', act: 2, model: '1066_snbow', name: '雪怪狙击手', hp: [34, 38], loop: ['shot', 'shot', 'aim'], starts: [0, 2],
    moves: { shot: ['冷箭', hit(10)], aim: ['锁定', hit(6), inflict('vulnerable', 2)] } },
  { id: 'yetimage', act: 2, model: '1068_snmage', name: '雪怪术师', hp: [36, 40], loop: ['ice', 'snow'], starts: [0, 1],
    moves: { ice: ['冰锥', hit(12)], snow: ['飞雪', hit(5), inflict('weak', 1), inflict('bind', 1)] } },
  { id: 'icebreaker', act: 2, model: '1069_icebrk', name: '雪怪小队凿冰人', hp: [56, 62], loop: ['lift', 'smash', 'swing'], starts: [0, 2],
    moves: { lift: ['举锤', gain('strength', 2), block(8)], smash: ['凿冰', hit(17)], swing: ['横扫', hit(10)] } },
  { id: 'iceslime', act: 2, model: '1067_snslime', name: '冰爆源石虫', hp: [22, 26], loop: ['ram', 'ram'], starts: [0],
    last: [hit(5), inflict('bind', 1)], moves: { ram: ['冲撞', hit(8)] } },
  { id: 'host', act: 2, model: '1043_zomsbr', name: '宿主士兵', hp: [48, 54], status: { regen: 3 }, loop: ['claw', 'mend', 'claw'], starts: [0, 1],
    moves: { claw: ['抓挠', hit(10)], mend: ['再生', hit(6), gain('regen', 3)] } },
  { id: 'hostrun', act: 2, model: '1044_zomstr_2', name: '宿主流浪者', hp: [30, 34], loop: ['rush', 'rush', 'rend'], starts: [0, 1],
    moves: { rush: ['狂奔', hit(4, 2)], rend: ['撕扯', hit(11)] } },
  { id: 'thrower', act: 2, model: '1063_rageth', name: '狂暴宿主投掷手', hp: [40, 45], loop: ['toss', 'toss', 'rage'], starts: [0, 1],
    moves: { toss: ['投骨', hit(9), noise(1)], rage: ['狂暴', { op: 'lose', n: 4, to: 'self' }, gain('strength', 3)] } },
  { id: 'guerrilla', act: 2, model: '1078_sotisc', name: '游击队战士', hp: [50, 55], status: { plate: 2 }, loop: ['stab', 'line', 'stab'], starts: [0, 1],
    moves: { stab: ['突刺', hit(12)], line: ['结阵', hit(6), block(10)] } },
  { id: 'herald', act: 2, model: '1080_sotidp', name: '游击队传令兵', hp: [34, 38], loop: ['order', 'shot', 'shield'], starts: [0, 2],
    moves: { order: ['传令', gain('strength', 2, 'allies')], shot: ['射击', hit(8)], shield: ['掩护撤退', block(9, 'allies')] } },

  // 第三层：核心城
  { id: 'greatsword', act: 3, model: '1010_demon', name: '萨卡兹大剑手', hp: [86, 94], loop: ['cut', 'cut', 'cleave'], starts: [0, 1],
    moves: { cut: ['重斩', hit(15)], cleave: ['蓄力斩', hit(24)] } },
  { id: 'sarkazbow', act: 3, model: '1012_dcross', name: '萨卡兹狙击手', hp: [54, 60], loop: ['bolt', 'pin', 'bolt'], starts: [0, 1],
    moves: { bolt: ['劲弩', hit(15)], pin: ['钉射', hit(8), inflict('bind', 1), inflict('vulnerable', 1)] } },
  { id: 'sarkazmage', act: 3, model: '1022_dmage', name: '萨卡兹术师', hp: [58, 64], loop: ['flare', 'brand'], starts: [0, 1],
    moves: { flare: ['邪焰', hit(14)], brand: ['烙印', hit(7), inflict('burn', 4)] } },
  { id: 'lancer', act: 3, model: '1072_dlancer', name: '萨卡兹穿刺手', hp: [70, 76], loop: ['thrust', 'run', 'thrust'], starts: [0, 1],
    moves: { thrust: ['穿刺', hit(8, 2)], run: ['冲锋', gain('strength', 2), block(10)] } },
  { id: 'hexer', act: 3, model: '1074_dbskar_2', name: '萨卡兹恶咒者', hp: [60, 66], loop: ['hex', 'burst', 'hex'], starts: [0, 1],
    moves: { hex: ['恶咒', hit(8), noise(1), inflict('weak', 1)], burst: ['咒爆', hit(16)] } },
  { id: 'spellblade', act: 3, model: '1075_dmgswd', name: '萨卡兹魔剑士', hp: [74, 80], loop: ['slash', 'enchant', 'dance'], starts: [0, 1],
    moves: { slash: ['魔剑', hit(14)], enchant: ['附魔', gain('strength', 3)], dance: ['剑舞', hit(5, 3)] } },
  { id: 'laser', act: 3, model: '1041_lazerd', name: '法术大师A1', hp: [50, 55], status: { plate: 2 }, loop: ['charge', 'beam', 'scan'], starts: [0, 2],
    moves: { charge: ['充能', gain('strength', 4)], beam: ['聚能光束', hit(20)], scan: ['扫描', hit(7), inflict('vulnerable', 1)] } },
  { id: 'mudthrower', act: 3, model: '1090_mdsnpr', name: '泥岩小队掷能者', hp: [60, 66], loop: ['throw', 'wall', 'throw'], starts: [0, 1],
    moves: { throw: ['投掷', hit(13)], wall: ['垒土', block(14, 'allies')] } },
  { id: 'mudhammer', act: 3, model: '1091_mdhmmr', name: '泥岩小队践行者', hp: [84, 92], loop: ['wall', 'hammer', 'hammer'], starts: [0, 1],
    moves: { wall: ['岩甲', block(20)], hammer: ['重锤', hit(17)] } },
  { id: 'assault', act: 3, model: '1111_ucommd', name: '乌萨斯突击者', hp: [66, 72], loop: ['rush', 'cut', 'smoke'], starts: [0, 2],
    moves: { rush: ['突击', hit(6, 3)], cut: ['割喉', hit(15), inflict('vulnerable', 1)], smoke: ['烟幕', gain('veil', 1), block(8)] } },
];

/** 每层会遇到的组合：easy 是这层第一场，hard 是之后的。 */
export const ENCOUNTERS = [
  {
    easy: [['slime', 'slime'], ['hound', 'slime'], ['soldier'], ['crab', 'slime']],
    hard: [
      ['soldier', 'bow'], ['hound', 'hound'], ['wizard', 'crab'], ['mob', 'mob'], ['litamr', 'wizard'], ['hidden', 'slime'],
      ['bslime', 'bslime', 'slime'], ['soldier', 'mob'], ['slime', 'slime', 'slime'], ['litamr', 'bow'],
    ],
  },
  {
    easy: [['yeti'], ['hostrun', 'hostrun'], ['yetibow', 'iceslime'], ['thrower']],
    hard: [
      ['yeti', 'yetibow'], ['icebreaker', 'iceslime'], ['host', 'hostrun'], ['guerrilla', 'herald'], ['yetimage', 'yeti'],
      ['host', 'thrower'], ['iceslime', 'iceslime', 'yetibow'], ['guerrilla', 'yetimage'], ['hostrun', 'hostrun', 'herald'],
    ],
  },
  {
    easy: [['greatsword'], ['sarkazmage', 'laser'], ['assault'], ['mudhammer']],
    hard: [
      ['greatsword', 'sarkazbow'], ['lancer', 'hexer'], ['mudthrower', 'mudhammer'], ['spellblade', 'sarkazmage'], ['laser', 'laser', 'assault'],
      ['greatsword', 'sarkazmage'], ['sarkazbow', 'sarkazbow'], ['spellblade', 'laser'], ['lancer', 'assault'],
    ],
  },
];
