/** 作战舞台的站位：各种尺寸、各种人数都不出画、不叠在一起、不压手牌。 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { planField } from '../public/_v024/minigames/pass/expedition/js/field.js';
import { byFront, planStage, UNIT } from '../public/_v024/minigames/pass/expedition/js/stage-plan.js';

const SCREENS = [[390, 844, true], [360, 740, true], [844, 390, true], [740, 360, true], [1024, 768, false], [768, 1024, true], [1440, 900, false], [1920, 1080, false]];
const plans = SCREENS.flatMap(([width, height, touch]) => {
  const field = planField({ width, height, touch });
  return [1, 2, 3, 4].flatMap((ops) => [1, 2, 3, 4, 5].map((foes) => ({
    name: `${width}×${height} ${ops} 对 ${foes}`, field, ops, foes,
    plan: planStage({ width: field.width, height: field.height, rem: field.rem, ops, foes, summons: [false, true] }),
  })));
});

test('所有人都站在画面里，敌人在我方右边', () => {
  for (const { name, field, plan } of plans) {
    for (const { x } of [...plan.ops, ...plan.summons, ...plan.foes]) assert.ok(x > field.rem * 0.4 && x < field.width - field.rem * 0.4, name);
    assert.ok(Math.min(...plan.foes.map((spot) => spot.x)) > Math.max(...plan.ops.map((spot) => spot.x)), name);
  }
});

test('敌人的血条互不重叠', () => {
  for (const { name, plan } of plans) {
    plan.foes.slice(1).forEach((spot, index) => assert.ok(spot.x - plan.foes[index].x >= plan.tag, name));
  }
});

test('脚底在手牌上面，给血条留了位置；头顶放得下意图', () => {
  for (const { name, field, plan } of plans) {
    assert.ok(field.height - plan.floor >= plan.hand + field.rem * 0.3, name);
    assert.ok(plan.floor - plan.scale * UNIT >= field.rem * 0.7, name);
  }
});

test('手机横屏上小人占到屏高四成左右', () => {
  const { plan, field } = plans.find((item) => item.name === '844×390 3 对 2');
  const share = (plan.scale * UNIT) / field.height;
  assert.ok(share > 0.36 && share < 0.46, String(share));
});

test('重装和近卫站在前面', () => {
  const squad = ['sniper', 'medic', 'tank', 'warrior'].map((profession) => ({ profession }));
  assert.deepEqual(byFront(squad).map((member) => member.profession), ['tank', 'warrior', 'medic', 'sniper']);
});
