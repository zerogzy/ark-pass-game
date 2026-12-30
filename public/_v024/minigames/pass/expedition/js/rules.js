// 规则：几幅小图加短句；键盘操作只在用鼠标的电脑上显示，见 play/parts.css。
import { openSheet } from '../../play/shell.js?v=20261230-88';
import { icon } from './icons.js?v=20261230-88';

const STEPS = [
  ['route', '走完三层', '每层选一条路，尽头是首领。'],
  ['cards', '每回合三点费用', '点牌抬起，点敌人打出；往上滑也行。'],
  ['hit', '头顶是下一步', '敌人要做什么、打多少，都写在上面。'],
  ['block', '护盾只管一回合', '先挡住，再还手。'],
  ['hammer', '越走越强', '拿牌、精修、收集收藏品。'],
  ['heart', '生命不会自己回来', '倒下就到此为止，到哪里结算到哪里。'],
];

export function showRules() {
  openSheet({
    title: '规则',
    body: `<ol class="ex-rules">${STEPS.map(([name, title, text]) => (
      `<li><i>${icon(name)}</i><b>${title}</b><span>${text}</span></li>`
    )).join('')}</ol>
    <div class="pl-keys"><h3>键盘</h3>
      <p><kbd>1</kbd>–<kbd>0</kbd> 选牌，再按一次打出，<kbd>←</kbd><kbd>→</kbd> 换目标，<kbd>回车</kbd> 打出<br>
      <kbd>E</kbd> 结束回合，<kbd>Esc</kbd> 放下</p></div>`,
  });
}
