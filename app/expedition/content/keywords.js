/** 状态、职业、阵营、节点的代号和中文名，引擎、说明文字和接口都从这里取。 */

/** 通用状态，干员机制自己的写在 engine/ops/ 里。debuff 是减益，净化时会清掉。 */
export const BASE_STATUSES = {
  block: { name: '护盾', text: '抵挡攻击伤害，轮到自己行动时清空。' },
  vulnerable: { name: '易伤', debuff: true, text: '受到的攻击伤害增加 50%，每回合减 1 层。' },
  weak: { name: '虚弱', debuff: true, text: '造成的攻击伤害减少 25%，每回合减 1 层。' },
  burn: { name: '灼燃', debuff: true, text: '行动前失去等同层数的生命，然后减 1 层。' },
  bind: { name: '束缚', debuff: true, text: '叠满后清空：敌人跳过一次行动，我方少 1 点费用。' },
  strength: { name: '攻势', text: '每段攻击伤害增加等同层数的点数。' },
  regen: { name: '再生', text: '行动后回复等同层数的生命，然后减 1 层。' },
  thorns: { name: '反击', text: '每受到一段攻击，攻击者失去等同层数的生命。' },
  surge: { name: '势头', text: '本回合每段攻击伤害增加等同层数的点数。' },
  plate: { name: '装甲', text: '每受到一段攻击，伤害减少等同层数的点数。' },
  veil: { name: '隐匿', text: '受到的攻击伤害减半，自己行动后减 1 层。' },
  dodge: { name: '闪避', text: '抵消受到的下一段攻击，每次用掉 1 层。' },
};

export const PROFESSIONS = {
  pioneer: { name: '先锋', text: '回费和抽牌' },
  warrior: { name: '近卫', text: '连击和高伤' },
  tank: { name: '重装', text: '护盾和反击' },
  sniper: { name: '狙击', text: '点名和破甲' },
  caster: { name: '术师', text: '群攻和灼燃' },
  medic: { name: '医疗', text: '回复和净化' },
  support: { name: '辅助', text: '减益和控制' },
  special: { name: '特种', text: '弃牌和奇招' },
};

export const TEAMS = {
  rhodes: '罗德岛',
  babel: '巴别塔',
  siracusa: '叙拉古',
  minos: '米诺斯',
  blacksteel: '黑钢国际',
  laterano: '拉特兰',
  victoria: '维多利亚',
  ursus: '乌萨斯',
  kazimierz: '卡西米尔',
  leithanien: '莱塔尼亚',
  sargon: '萨尔贡',
  siesta: '汐斯塔',
  columbia: '哥伦比亚',
  elite: '精英干员',
  iberia: '伊比利亚',
  rim: '雷姆必拓',
  karlan: '喀兰贸易',
  kjerag: '谢拉格',
  glasgow: '格拉斯哥帮',
  yan: '炎',
  followers: '使徒',
  higashi: '东',
  penguin: '企鹅物流',
  lungmen: '龙门',
  abyssal: '深海猎人',
  egir: '阿戈尔',
  bolivar: '玻利瓦尔',
  rhine: '莱茵生命',
  sami: '萨米',
  tara: '塔拉',
  sui: '岁',
  lgd: '龙门近卫局',
  pinus: '红松骑士团',
  sweep: 'S.W.E.E.P.',
};

export const NODES = {
  battle: '作战',
  elite: '强敌',
  event: '际遇',
  shop: '行商',
  rest: '休整',
  chest: '宝箱',
  boss: '首领',
};

export const CARD_KINDS = { attack: '攻击', skill: '技巧', power: '持续', junk: '杂音' };
