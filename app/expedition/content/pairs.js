/** 编队时的一句话：这两位在一起怎么打。键是两位的代号，谁在前都行。 */
const NOTES = [
  ['chen', 'surtr', '黄昏抬高每一段，拔刀收尾。'],
  ['chen', 'hoshiguma', '护盾换剑势，归鞘的护盾又能拿去盾击。'],
  ['chen', 'exusiai', '每颗子弹都攒剑势，打光就拔刀。'],
  ['chen', 'w', '炸弹的束缚也算减益，断念多打几段。'],
  ['chen', 'texas', '自动打出的灵动攻击照样攒剑势。'],
  ['surtr', 'hoshiguma', '强撑靠掉血堆护盾，再用盾击砸出去。'],
  ['surtr', 'w', '炸弹束缚住敌人，黄昏多撑一回合。'],
  ['surtr', 'texas', '残阳抽上来的灵动牌，想不起来就弃掉打出。'],
  ['surtr', 'exusiai', '黄昏里每颗子弹都更疼。'],
  ['hoshiguma', 'exusiai', '守护铳攒护盾，投盾一次砸出去。'],
  ['hoshiguma', 'w', '嘲讽拖住敌人，挡到炸弹倒数结束。'],
  ['hoshiguma', 'texas', '断后和侧身攒护盾，盾击更疼。'],
  ['exusiai', 'w', '子弹不停触发遥控器，游戏时间能埋满场。'],
  ['exusiai', 'texas', '换弹弃掉灵动牌，子弹和剑一起飞。'],
  ['w', 'texas', '剪线大抽一手，再把灵动牌弃出去。'],
];

const keyOf = (a, b) => [a, b].sort().join('+');
const BY_PAIR = new Map(NOTES.map(([a, b, text]) => [keyOf(a, b), text]));

export const pairNote = (a, b) => BY_PAIR.get(keyOf(a, b)) || '';
