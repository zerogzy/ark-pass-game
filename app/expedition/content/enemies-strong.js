/**
 * 强敌和首领，写法同 enemies-normal.js。
 * phases 是阶段：生命降到 below 以下时进入，enter 是换阶段时立刻生效的效果；passive 是这个阶段一直生效的机制。
 */
const hit = (n, times = 1) => ({ op: 'hit', n, times });
const block = (n, to = 'self') => ({ op: 'block', n, to });
const gain = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const inflict = (id, n) => ({ op: 'status', id, n });
const noise = (n) => ({ op: 'add', card: 'noise', n });
const call = (id) => ({ op: 'call', id });

export const STRONG_ENEMIES = [
  // 第一层
  { id: 'defender', act: 1, model: '1006_shield', name: '重装防御者', kind: 'elite', hp: [68, 74], status: { plate: 2 },
    moves: { bash: ['盾撞', hit(9)], wall: ['举盾', hit(5), block(12)], crush: ['重压', hit(15)] },
    phases: [{ loop: ['bash', 'wall', 'crush'] }] },
  { id: 'bob', act: 1, model: '1001_bigbo', name: '大鲍勃', kind: 'elite', hp: [84, 90],
    moves: { swing: ['抡砸', hit(11)], roar: ['发怒', gain('strength', 3)], combo: ['连砸', hit(6, 2)] },
    phases: [{ loop: ['swing', 'roar', 'combo'] }] },
  { id: 'avenger', act: 1, model: '1025_reveng', name: '寻仇者', kind: 'elite', hp: [68, 74],
    moves: { cut: ['双刀', hit(5, 2)], stare: ['怒视', hit(6), inflict('vulnerable', 1)], frenzy: ['狂斩', hit(6, 3)] },
    phases: [
      { loop: ['cut', 'stare'] },
      { below: 0.5, name: '仇恨', line: '……还给你！', enter: [gain('strength', 1)], loop: ['frenzy', 'cut'] },
    ] },

  // 第二层
  { id: 'ragehost', act: 2, model: '1062_rager_2', name: '狂暴宿主组长', kind: 'elite', hp: [138, 146],
    moves: { claw: ['撕裂', hit(13)], combo: ['乱抓', hit(5, 3)], scream: ['嘶吼', hit(8), inflict('weak', 2)] },
    phases: [{
      loop: ['claw', 'combo', 'scream'],
      passive: { name: '狂暴', on: 'roundEnd', fx: [{ op: 'lose', n: 5, to: 'self' }, gain('strength', 2)] },
    }] },
  { id: 'shieldguard', act: 2, model: '1081_sotisd_2', name: '游击队盾卫组长', kind: 'elite', hp: [118, 126], status: { plate: 4 },
    moves: { bash: ['盾击', hit(13)], line: ['铁壁', block(18), gain('thorns', 1)], march: ['推进', hit(18)] },
    phases: [{ loop: ['bash', 'line', 'march'] }] },
  { id: 'mephisto', act: 2, model: '1507_mephi', name: '梅菲斯特', kind: 'elite', hp: [84, 90],
    moves: {
      sing: ['指挥宿主', call('hostrun'), block(8)],
      heal: ['治疗', { op: 'heal', n: 10, to: 'allies' }, hit(6)],
      spark: ['源石技艺', hit(11), inflict('burn', 2)],
    },
    phases: [{ loop: ['sing', 'spark', 'heal', 'spark'] }] },

  // 第三层
  { id: 'centurion', act: 3, model: '1501_demonk', name: '萨卡兹百夫长', kind: 'elite', hp: [200, 212],
    moves: { cut: ['斩首', hit(19)], storm: ['剑刃风暴', hit(7, 3)], wound: ['重创', hit(12), inflict('vulnerable', 2)], rally: ['号令', gain('strength', 3), block(16)] },
    phases: [{ loop: ['wound', 'cut', 'rally', 'storm'] }] },
  { id: 'golem', act: 3, model: '1092_mdgint', name: '泥岩巨像', kind: 'elite', hp: [220, 232], status: { plate: 2 },
    moves: { stone: ['凝土', block(24)], slam: ['砸落', hit(22)], quake: ['震地', hit(14), inflict('bind', 1)] },
    phases: [{
      loop: ['stone', 'slam', 'quake'],
      passive: { name: '岩壳', on: 'turnEnd', when: 'hasBlock', fx: [gain('strength', 2)] },
    }] },
  { id: 'faust', act: 3, model: '1508_faust', name: '浮士德', kind: 'elite', hp: [150, 160], status: { veil: 2 },
    moves: { aim: ['架弩', gain('veil', 2), inflict('vulnerable', 2)], bolt: ['特制弩箭', hit(26)], rain: ['弩炮齐射', hit(8, 3)] },
    phases: [{ loop: ['bolt', 'aim', 'rain'] }] },
];

export const BOSSES = [
  { id: 'skullshatterer', act: 1, model: '1500_skulsr', name: '碎骨', kind: 'boss', hp: [150, 156],
    moves: {
      grenade: ['榴弹', hit(12)], smoke: ['爆破掩护', hit(7), block(10)], barrage: ['连射', hit(5, 3)], heavy: ['重型榴弹', hit(19)], load: ['装填', gain('strength', 2)],
    },
    phases: [
      { loop: ['grenade', 'smoke', 'barrage'] },
      { below: 0.5, name: '不退', line: '我不会停下的……绝不！', enter: [gain('strength', 2)], loop: ['heavy', 'barrage', 'load'] },
    ] },
  { id: 'crownslayer', act: 1, model: '1502_crowns', name: '弑君者', kind: 'boss', hp: [136, 142],
    moves: {
      stab: ['突刺', hit(5, 2)], mist: ['烟尘蔽目', gain('veil', 2), inflict('weak', 1)], back: ['背刺', hit(17)], dance: ['穿行斩', hit(5, 4)],
    },
    phases: [
      { loop: ['stab', 'mist', 'back'] },
      { below: 0.5, name: '烽烟', line: '你们，挡不住我。', enter: [gain('veil', 1)], loop: ['dance', 'back', 'mist'] },
    ] },

  { id: 'frostnova', act: 2, model: '1505_frstar', name: '霜星', kind: 'boss', hp: [228, 238],
    moves: {
      ice: ['冰刺', hit(14)], bloom: ['寒冰绽放', hit(8), inflict('bind', 1)], ring: ['冰环', hit(6, 3)],
      winter: ['冬痕', hit(22), inflict('bind', 1)], breath: ['呵出白气', block(18), gain('strength', 2)],
    },
    phases: [
      { loop: ['ice', 'bloom', 'ring'] },
      { below: 0.45, name: '冬痕', line: '……我还能，再站一会儿。', enter: [{ op: 'heal', n: 24 }, inflict('weak', 1)], loop: ['winter', 'breath', 'ring'] },
    ] },
  { id: 'patriot', act: 2, model: '1506_patrt', name: '爱国者', kind: 'boss', hp: [214, 224], status: { plate: 5 },
    moves: {
      march: ['行军', hit(13)], shield: ['竖盾', block(20)], spear: ['投戟', hit(20)], doom: ['处决', hit(11, 2)], drum: ['战鼓', hit(9), gain('strength', 3)],
    },
    phases: [
      { loop: ['march', 'shield', 'spear'], passive: { name: '铠甲剥落', on: 'roundEnd', fx: [gain('plate', -1)], when: 'hasPlate' } },
      { below: 0.5, name: '毁灭', line: '向前。不必，回头。', enter: [gain('strength', 3)], loop: ['drum', 'doom', 'spear'] },
    ] },

  { id: 'talulah', act: 3, model: '1503_talula', name: '塔露拉', kind: 'boss', hp: [360, 374],
    moves: {
      flame: ['烈焰', hit(14), inflict('burn', 3)], cut: ['斩击', hit(24)], wave: ['火海', hit(8, 3)],
      // 火墙接焚城：把火墙打破，焚城就只剩第一段。
      dragon: ['龙焰', hit(10), inflict('burn', 4)], guard: ['火墙', block(26), gain('strength', 2)],
      judge: ['焚城', hit(16), { ...hit(16), when: 'hasBlock' }],
    },
    phases: [
      { loop: ['flame', 'cut', 'wave'] },
      { below: 0.5, name: '燃尽', line: '这座城市，会记住今天。', enter: [inflict('burn', 3), gain('strength', 2)], loop: ['dragon', 'guard', 'judge'] },
    ] },
  { id: 'blacksnake', act: 3, model: '1515_bsnake', name: '“不死的黑蛇”', kind: 'boss', hp: [340, 352],
    moves: {
      fang: ['黑焰', hit(17)], whisper: ['低语', noise(2), inflict('weak', 2), block(18)], coil: ['缠绕', hit(7, 3)],
      shed: ['蜕皮', { op: 'cleanse' }, block(24), gain('strength', 2)], end: ['终局', hit(28)],
    },
    phases: [
      { loop: ['fang', 'whisper', 'coil'] },
      { below: 0.55, name: '蜕皮', line: '你们以为，自己赢过谁？', enter: [{ op: 'cleanse' }, gain('strength', 1)], loop: ['shed', 'coil', 'end'],
        passive: { name: '不死', on: 'roundEnd', every: 2, fx: [gain('strength', 1)] } },
    ] },
];

const idsOf = (list, act) => list.filter((enemy) => enemy.act === act).map((enemy) => enemy.id);
export const ELITES_BY_ACT = [1, 2, 3].map((act) => idsOf(STRONG_ENEMIES, act));
export const BOSSES_BY_ACT = [1, 2, 3].map((act) => idsOf(BOSSES, act));
