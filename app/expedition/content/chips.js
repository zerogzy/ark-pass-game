/**
 * 芯片：装在一张牌上的永久附加效果，一张牌一枚。效果在 engine/chips.js 里结算。
 * bump 是数值倍率，cheap 是便宜几点费用，其余是开关，名字就是它做的事。
 */
export const CHIP_LIST = [
  { id: 'nimble', name: '灵动芯片', text: '因效果被弃掉时，免费打出。' },
  { id: 'hold', name: '磁扣', text: '回合结束时留在手里。' },
  { id: 'circuit', name: '回路', text: '打出时抽 1 张牌。' },
  { id: 'echo', name: '双响', text: '每场第一次打出时，效果结算两次。' },
  { id: 'recall', name: '回收夹', text: '每场第一次打出后回到手里，会消耗的牌也一样。' },
  { id: 'light', name: '减重', text: '费用 −1。', cheap: 1 },
  { id: 'over', name: '超频', text: '数值 +50%，打出时失去 2 点生命。', bump: 0.5, pain: 2 },
  { id: 'prime', name: '起手', text: '开场一定在手里。' },
  { id: 'relay', name: '接力', text: '打出后，这回合下一张不同种类的牌费用 −1。' },
  { id: 'reap', name: '收割', text: '打出时击倒了敌人，就返还费用并抽 1 张牌。' },
  { id: 'notch', name: '刻痕', text: '每场第一次打出后，数值永久 +6%，最多 +60%。', step: 0.06, most: 0.6 },
  { id: 'charge', name: '充能', text: '抽到时获得 1 点费用，每回合一次。' },
  { id: 'resonate', name: '共振', text: '手里每有另一张装了芯片的牌，数值 +15%。', each: 0.15 },
];

export const CHIPS = new Map(CHIP_LIST.map((chip) => [chip.id, chip]));
export const CHIP_IDS = CHIP_LIST.map((chip) => chip.id);
