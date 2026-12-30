/**
 * 分队：出发后的第一步，整局有效。mods、triggers、pickup 的写法和收藏品一样。
 * task 是做得到就有奖的事：on 是局内通知的时机，count 说这一次推进多少，steps 是一档一档的目标和奖品；
 * loop 表示最后一档可以反复做；mode 为 best 时进度取最好的一次，为 kinds 时数不同的种类。
 * unlock 是解锁条件，不写就是一开始就能选。progress 里有 depth、wins、runs 和累计的 stats。
 */
const status = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const total = (key) => (progress) => progress.stats?.[key] || 0;

export const BAND_LIST = [
  {
    id: 'command', name: '指挥分队', line: '多看一张，再下决定。',
    mods: { choices: 1 }, pickup: [{ op: 'maxHp', n: 6 }],
  },
  {
    id: 'logistics', name: '后勤分队', line: '仓库钥匙在我这里。',
    pickup: [{ op: 'supply', n: 70 }, { op: 'relic' }],
  },
  {
    id: 'mind', name: '心胜于物分队', line: '打不到我的，只会让我更完整。',
    task: {
      text: '没失去生命就赢下作战', on: 'battle_won', count: (run, { harmed }) => (harmed ? 0 : 1),
      steps: [{ need: 1, reward: 'relic' }, { need: 2, reward: 'relic' }, { need: 3, reward: 'relic' }], loop: true,
    },
  },
  {
    id: 'spearhead', name: '矛头分队', line: '先到的人先赢。',
    triggers: [{ on: 'battleStart', fx: [status('strength', 2)] }], pickup: [{ op: 'maxHpPct', n: -25 }, { op: 'relic' }],
  },
  {
    id: 'assault', name: '突击战术分队', line: '别停，停下来才危险。', suits: ['warrior', 'pioneer'],
    triggers: [{ on: 'playAttack', every: 5, fx: [{ op: 'energy', n: 1 }] }], pickup: [{ op: 'refineOwn', jobs: ['warrior', 'pioneer'], n: 2 }],
  },
  {
    id: 'fortress', name: '堡垒战术分队', line: '墙在，人就在。', suits: ['tank', 'support'],
    mods: { keepBlock: 0.25 }, triggers: [{ on: 'battleStart', fx: [{ op: 'block', n: 6 }] }],
    pickup: [{ op: 'refineOwn', jobs: ['tank', 'support'], n: 2 }],
  },
  {
    id: 'ranged', name: '远程战术分队', line: '看得远的先开枪。', suits: ['sniper', 'caster'],
    triggers: [{ on: 'battleStart', fx: [{ op: 'draw', n: 1 }, status('vulnerable', 1, 'foes')] }],
    pickup: [{ op: 'refineOwn', jobs: ['sniper', 'caster'], n: 2 }],
  },
  {
    id: 'ruin', name: '破坏战术分队', line: '用完就扔，扔也要扔到人。', suits: ['special', 'medic'],
    triggers: [
      { on: 'discard', limit: 1, fx: [{ op: 'lose', n: 3, to: 'foes' }] },
      { on: 'exhaust', limit: 1, fx: [{ op: 'lose', n: 3, to: 'foes' }] },
    ],
    pickup: [{ op: 'refineOwn', jobs: ['special', 'medic'], n: 2 }],
  },

  {
    id: 'research', name: '研究分队', line: '每一种路都要有人走过。',
    unlock: { text: '出发过 3 次', test: ({ runs }) => runs >= 3 },
    task: { text: '走过不同种类的节点', on: 'node', mode: 'kinds', count: (run, { kind }) => kind, steps: [{ need: 5, reward: 'relic' }, { need: 6, reward: 'relic' }], loop: true },
  },
  {
    id: 'swarm', name: '集群分队', line: '一个人打不过，就打七下。',
    unlock: { text: '累计赢下 20 场作战', test: (progress) => total('battles')(progress) >= 20 },
    task: {
      text: '一回合打出的牌', on: 'turn_done', mode: 'best', count: (run, { played }) => played,
      steps: [{ need: 6, reward: 'chip' }, { need: 8, reward: 'relic' }, { need: 11, reward: 'relic' }, { need: 14, reward: 'bossRelic' }],
    },
  },
  {
    id: 'summit', name: '高规格分队', line: '只接最难的单子。',
    unlock: { text: '累计击败 5 名强敌', test: (progress) => total('elites')(progress) >= 5 },
    task: {
      text: '6 回合内击败强敌或首领', on: 'battle_won', count: (run, { kind, turns }) => (kind !== 'battle' && turns <= 6 ? 1 : 0),
      steps: [{ need: 1, reward: 'relic' }], loop: true,
    },
    acts: [{ op: 'refineRandom', n: 1 }],
  },
  {
    id: 'salvage', name: '物尽其用分队', line: '没有废品，只有还没谈拢的价钱。',
    unlock: { text: '打到深度 2', test: ({ depth }) => depth >= 2 },
    mods: { sell: 3, refresh: 1 }, pickup: [{ op: 'supply', n: 40 }],
  },
  {
    id: 'people', name: '以人为本分队', line: '行李越少，走得越远。',
    unlock: { text: '通关一次', test: ({ wins }) => wins >= 1 },
    mods: { removeCost: -0.5 },
    task: {
      text: '进新一层时牌组不超过 15 张', on: 'act', count: (run) => (run.deck.length <= 15 ? 1 : 0),
      steps: [{ need: 1, reward: 'bossRelic' }], loop: true,
    },
  },
  {
    id: 'whim', name: '异想天开分队', line: '两扇门？那就都看看。',
    unlock: { text: '累计走过 60 个节点', test: (progress) => total('nodes')(progress) >= 60 },
    mods: { twinChest: 1, unknownSupply: 10 }, pickup: [{ op: 'chip' }],
  },
  {
    id: 'hunt', name: '永恒狩猎分队', line: '名单很长，慢慢划。',
    unlock: { text: '累计击败 3 名首领', test: (progress) => total('bosses')(progress) >= 3 },
    task: {
      text: '击倒敌人', on: 'battle_won', count: (run, { kills }) => kills,
      steps: [{ need: 8, reward: 'chip' }, { need: 12, reward: 'relic' }, { need: 15, reward: 'relic' }], loop: true,
    },
  },
];

export const BANDS = new Map(BAND_LIST.map((band) => [band.id, band]));
