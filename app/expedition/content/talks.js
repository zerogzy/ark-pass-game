/** 休整时和队里的干员聊两句，TA 会帮忙准备下一场作战。fx 的写法同牌的效果，只在下一场开始时执行一次。 */
const status = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const draw = (n) => ({ op: 'draw', n });
const energy = (n) => ({ op: 'energy', n });
const block = (n) => ({ op: 'block', n });

export const TALKS = {
  texas: { line: '“车我来开。你睡。”她把备用钥匙推了过来。', name: '抄近路', fx: [draw(2), energy(1)] },
  exusiai: { line: '“苹果派！最后一块！给你！”弹匣也顺手塞满了。', name: '派对预热', fx: [{ op: 'load', n: 4 }] },
  w: { line: '“前面那条路，我替你‘布置’过了哦？”', name: '布置过了', fx: [{ op: 'plant', n: 10, left: 1, to: 'foes' }] },
  chen: { line: '她擦着刀，没抬头：“明天第一刀，我来。”', name: '先手', fx: [{ op: 'sword', n: 5 }] },
  hoshiguma: { line: '“睡吧，盾立在门口呢。”她把酒瓶也立在了门口。', name: '守门', fx: [block(10), status('thorns', 2)] },
  surtr: { line: '“这支冰淇淋的味道……我好像吃过。算了，走吧。”', name: '想起一点', fx: [status('strength', 2)] },
  mlyss: { line: '“水往低处流，我往你这边流。”杯子里的水晃了晃。', name: '满杯', fx: [energy(2)] },
  heyak: { line: '“我翻到了他们的弱点，在第三百页的脚注里。”', name: '脚注', fx: [status('vulnerable', 3, 'foes')] },
  sbell: { line: '铃响了一声，雪下大了一点。她说这是好兆头。', name: '好兆头', fx: [status('weak', 2, 'foes'), block(6)] },
  crow: { line: '她在账本上划掉一行：“明天要收的，先记上。”', name: '先记上', fx: [{ op: 'lose', n: 9, to: 'foes' }] },
  necras: { line: '“他们答应帮忙。”“谁？”她指了指空椅子。', name: '空椅子', fx: [draw(1), { op: 'lose', n: 7, to: 'foes' }] },
  bluep: { line: '“别碰那支箭。其他的……可以碰。”她脸红了。', name: '淬过的箭', fx: [status('weak', 1, 'foes'), { op: 'lose', n: 6, to: 'foes' }] },
};
