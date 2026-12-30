/** 行商和休整：芯片、特价、卖牌、换货，以及休整的五件事。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { OPERATORS } from '../app/expedition/content/roster.js';
import { TALKS } from '../app/expedition/content/talks.js';
import { startBattle } from '../app/expedition/engine/battle.js';
import { openRest } from '../app/expedition/engine/rest.js';
import { perform } from '../app/expedition/engine/run.js';
import { openShop } from '../app/expedition/engine/shop.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { newRun } from './expedition-rooms-kit.mjs';

function shop({ band = '', supply = 1000, seed = 7 } = {}) {
  const run = newRun({ seed });
  Object.assign(run, { band, task: { n: 0, step: 0, done: 0, kinds: [] }, supply, screen: 'shop' });
  openShop(run);
  return run;
}
function rest(more) {
  const run = newRun(more);
  run.screen = 'rest';
  openRest(run);
  return run;
}
const goodsOf = (run) => {
  const { cards, relics, chips } = publicRun(run).shop;
  return [...cards, ...relics, ...chips];
};

test('行商卖芯片，买到就进行囊，同一件不能买两次', () => {
  const run = shop();
  const [chip] = publicRun(run).shop.chips;
  perform(run, { type: 'buy_chip', index: 0 });
  assert.deepEqual([run.chips, run.supply], [[{ id: chip.id }], 1000 - chip.price]);
  assert.throws(() => perform(run, { type: 'buy_chip', index: 0 }), /卖出去/);
  assert.throws(() => perform(run, { type: 'buy_chip', index: 9 }), /没有这件货/);
});

test('每层第一次遇到行商有一件半价，同一层第二次没有，下一层又有', () => {
  const run = shop();
  const sale = goodsOf(run).filter((item) => item.sale);
  assert.equal(sale.length, 1);
  assert.ok(sale[0].price <= 127, '最贵的收藏品 230 上下浮动一成，再半价');
  openShop(run);
  assert.equal(goodsOf(run).filter((item) => item.sale).length, 0);
  run.act = 2;
  openShop(run);
  assert.equal(goodsOf(run).filter((item) => item.sale).length, 1);
});

test('没有对应分队时不收牌、不换货', () => {
  const run = shop();
  assert.deepEqual([publicRun(run).shop.sell, publicRun(run).shop.sell_left, publicRun(run).shop.refresh], [[], 0, 0]);
  assert.throws(() => perform(run, { type: 'sell', uid: run.deck[0].uid }), /不收牌/);
  assert.throws(() => perform(run, { type: 'refresh' }), /没有别的货/);
});

test('物尽其用：一次最多卖 3 张，按标价给钱，货只换一轮，特价不重复给', () => {
  const run = shop({ band: 'salvage' });
  const before = run.deck.length;
  for (let i = 0; i < 3; i += 1) {
    const [{ uid, price }] = publicRun(run).shop.sell;
    const { supply } = run;
    perform(run, { type: 'sell', uid });
    assert.equal(run.supply, supply + price);
  }
  assert.equal(run.deck.length, before - 3);
  assert.throws(() => perform(run, { type: 'sell', uid: run.deck[0].uid }), /不能选/);
  const old = goodsOf(run).map((item) => item.id).join();
  perform(run, { type: 'refresh' });
  assert.notEqual(goodsOf(run).map((item) => item.id).join(), old);
  assert.equal(goodsOf(run).filter((item) => item.sale).length, 0);
  assert.throws(() => perform(run, { type: 'refresh' }), /没有别的货/);
});

test('卖不出杂音，牌太少也不收', () => {
  const run = shop({ band: 'salvage' });
  run.deck = run.deck.slice(0, 6);
  assert.deepEqual(publicRun(run).shop.sell, []);
  assert.throws(() => perform(run, { type: 'sell', uid: run.deck[0].uid }), /不能选/);
});

test('以人为本：删牌便宜一半', () => {
  assert.equal(publicRun(shop({ band: 'people' })).shop.remove.price * 2, publicRun(shop()).shop.remove.price);
});

test('休整五选一：做完就离开', () => {
  const uid = (run) => run.deck[0].uid;
  for (const action of [() => ({ type: 'rest' }), (run) => ({ type: 'refine', uid: uid(run) }), (run) => ({ type: 'trim', uid: uid(run) }), () => ({ type: 'chip', index: 1 }), () => ({ type: 'talk', code: 'chen' })]) {
    const run = rest();
    perform(run, action(run));
    assert.deepEqual([run.screen, run.rest], ['map', null]);
  }
  const run = rest();
  const [, second] = publicRun(run).rest.chips;
  perform(run, { type: 'chip', index: 1 });
  assert.deepEqual(run.chips, [{ id: second.id }]);
  assert.throws(() => perform(rest(), { type: 'talk', code: 'w' }), /没法和 TA 谈/);
  assert.throws(() => perform(rest(), { type: 'chip', index: 2 }), /没有这一枚/);
});

for (const code of OPERATORS.keys()) {
  test(`谈话：${OPERATORS.get(code).name}帮忙准备下一场，只管一场`, () => {
    const run = rest({ squad: [code] });
    assert.match(publicRun(run).rest.talks[0].boon.text, /^下一场战斗开始时，/);
    perform(run, { type: 'talk', code });
    assert.equal(publicRun(run).boon.name, TALKS[code].name);
    const events = [];
    startBattle(run, 'battle', ['greatsword', 'greatsword'], events);
    const at = events.findIndex((event) => event.type === 'fate' && event.id === 'boon');
    assert.ok(at >= 0 && events.length > at + 1);
    assert.equal(run.flags.boon, undefined);
  });
}
