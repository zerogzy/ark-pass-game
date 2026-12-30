/** 远征局内的横屏场地：什么时候转、转过来以后坐标和留边怎么对。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { boxIn, edgesIn, planField, pointIn } from '../public/_v024/minigames/pass/expedition/js/field.js';

const phone = planField({ width: 390, height: 844, touch: true });

/** 场地里的一点画到屏幕上在哪：和 field.js 写给 body 的 transform 一致。 */
const toScreen = ({ x, y }, plan) => (plan.turned ? { x: plan.screen - y, y: x } : { x, y: y + plan.top });

test('竖着拿的触屏才转，长边变成宽', () => {
  assert.deepEqual([phone.turned, phone.width, phone.height, phone.rem], [true, 844, 390, 100]);
  assert.equal(planField({ width: 844, height: 390, touch: true }).turned, false);
  assert.equal(planField({ width: 768, height: 1024, touch: true }).turned, true);
  assert.equal(planField({ width: 600, height: 900, touch: false }).turned, false);
});

test('真的转过手机以后，场地大小和竖着拿时一样，画面不用重排', () => {
  for (const [width, height] of [[390, 844], [360, 740], [768, 1024]]) {
    const { turned: a, screen: b, ...upright } = planField({ width, height, touch: true });
    const { turned: c, screen: d, ...sideways } = planField({ width: height, height: width, touch: true });
    assert.deepEqual(upright, sideways);
    assert.notEqual(a, c);
    assert.notEqual(b, d);
  }
});

test('点和矩形换到场地里，再画回屏幕还在原处', () => {
  const plans = [phone, planField({ width: 844, height: 390, touch: true }), planField({ width: 600, height: 900, touch: false })];
  for (const plan of plans) {
    for (const [x, y] of [[0, 0], [12, 700], [389, 843]]) assert.deepEqual(toScreen(pointIn(plan, x, y), plan), { x, y });
    const rect = { left: 30, top: 500, width: 40, height: 90 };
    const box = boxIn(plan, rect);
    assert.deepEqual(toScreen(box, plan), { x: 50, y: 545 }, '中心');
    assert.deepEqual([box.width, box.height], plan.turned ? [90, 40] : [40, 90]);
    assert.deepEqual([box.right - box.left, box.bottom - box.top], [box.width, box.height]);
  }
});

test('转过来：手指往屏幕下划是场地里往右，往左划是往下', () => {
  const from = pointIn(phone, 200, 300);
  const down = pointIn(phone, 200, 340);
  const left = pointIn(phone, 160, 300);
  assert.deepEqual([down.x - from.x, down.y - from.y], [40, 0]);
  assert.deepEqual([left.x - from.x, left.y - from.y], [0, 40]);
});

test('刘海在屏幕顶上，转过来就是场地左边', () => {
  const edges = { top: '47px', right: '0px', bottom: '34px', left: '1px' };
  assert.deepEqual(edgesIn(phone, edges), { top: '0px', right: '34px', bottom: '1px', left: '47px' });
  assert.deepEqual(edgesIn(planField({ width: 844, height: 390, touch: true }), edges), edges);
});

test('窗口太窄的电脑按比例缩小、上下留空；大屏放大但不会一路放大', () => {
  const narrow = planField({ width: 600, height: 900, touch: false });
  assert.deepEqual([narrow.width, narrow.height, narrow.top], [600, 480, 210]);
  assert.ok(narrow.rem < 75);
  const big = planField({ width: 1920, height: 1080, touch: false });
  assert.ok(big.rem > 170 && big.rem < 200);
  assert.deepEqual([big.width, big.height, big.top], [1920, 1080, 0]);
});
