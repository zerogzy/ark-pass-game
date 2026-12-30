// 第一场战斗的几句引导：指着东西说一句，点一下看下一句，随时能跳过；看过就不再出现。
import { pushBack } from '../../play/shell.js?v=20261230-89';
import { boxOf, field } from './field.js?v=20261230-89';

const KEY = 'ark-expedition-coached';
const STEPS = [
  ['.ex-intent', '头顶写着它下一步做什么'],
  ['.ex-hand', '点牌抬起，再点敌人打出'],
  ['.ex-energy', '每回合三点费用'],
  ['.ex-end', '打完就结束回合'],
];

export function coach(root) {
  if (localStorage.getItem(KEY)) return;
  localStorage.setItem(KEY, '1');
  const el = document.createElement('div');
  el.className = 'ex-coach';
  el.innerHTML = '<i></i><p><b></b><button class="btn small" type="button">跳过</button><button class="btn small primary" type="button">下一句</button></p>';
  const [ring, box] = el.children;
  let index = 0;
  const done = () => {
    release();
    el.remove();
  };
  const release = pushBack(done);
  function show() {
    const target = root.isConnected && root.querySelector(STEPS[index]?.[0]);
    if (!target) {
      done();
      return;
    }
    const at = boxOf(target);
    const pad = 6;
    ring.style.cssText = `left:${at.left - pad}px;top:${at.top - pad}px;width:${at.width + pad * 2}px;height:${at.height + pad * 2}px`;
    box.querySelector('b').textContent = STEPS[index][1];
    box.lastElementChild.textContent = index === STEPS.length - 1 ? '开打' : '下一句';
    const low = at.top > field.height / 2;
    box.style.top = low ? '' : `${at.bottom + 18}px`;
    box.style.bottom = low ? `${field.height - at.top + 18}px` : '';
  }
  el.addEventListener('click', (event) => {
    index = event.target === box.children[1] ? STEPS.length : index + 1;
    show();
  });
  document.body.append(el);
  show();
}
