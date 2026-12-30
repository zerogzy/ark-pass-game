/** 芯片：每一枚装在牌上之后，战斗里发生的和说明写的一样；预演不会把一次性的用掉。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CHIP_IDS } from '../app/expedition/content/chips.js';
import { forkBattle } from '../app/expedition/engine/fork.js';
import { playCard } from '../app/expedition/engine/battle.js';
import { perform } from '../app/expedition/engine/run.js';
import { costOf, powerOf } from '../app/expedition/engine/traits.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { fight, makeCard } from './expedition-rooms-kit.mjs';

const CUT = 'texas_cut'; // 1 费，造成 6 点伤害
const tested = new Set();
const chipTest = (id, name, run) => {
  tested.add(id);
  test(`${id}：${name}`, run);
};
const lostBy = (foe) => foe.maxHp - foe.hp;
const play = (run, card, target = 'e1') => perform(run, { type: 'play', uid: card.uid, target });

chipTest('nimble', '因效果弃掉时自己打出去', () => {
  const [swap, cut] = [makeCard('texas_swap'), makeCard(CUT, { chip: 'nimble' })];
  const { run, battle } = fight({ hand: [swap, cut], enemies: ['greatsword'] });
  const events = play(run, swap);
  events.push(...perform(run, { type: 'pick', uids: [cut.uid] }));
  assert.ok(events.some((event) => event.type === 'play' && event.uid === cut.uid && event.auto));
  assert.equal(lostBy(battle.enemies[0]), 6);
});

chipTest('hold', '回合结束留在手里', () => {
  const [kept, gone] = [makeCard(CUT, { chip: 'hold' }), makeCard(CUT)];
  const { run, battle } = fight({ hand: [kept, gone] });
  perform(run, { type: 'end_turn' });
  assert.ok(battle.hand.some((card) => card.uid === kept.uid) && !battle.hand.some((card) => card.uid === gone.uid));
});

chipTest('circuit', '打出时抽 1 张', () => {
  const card = makeCard(CUT, { chip: 'circuit' });
  const { run, battle } = fight({ hand: [card] });
  const events = play(run, card);
  assert.equal(events.filter((event) => event.type === 'draw').length, 1);
  assert.equal(battle.hand.length, 1);
});

chipTest('echo', '每场第一次打出结算两次，第二次就是一次', () => {
  const card = makeCard(CUT, { chip: 'echo' });
  const { run, battle, foe } = fight({ hand: [card] });
  play(run, card);
  assert.equal(lostBy(foe), 12);
  battle.hand = [battle.discard.find((item) => item.uid === card.uid)];
  battle.discard = [];
  play(run, card);
  assert.equal(lostBy(foe), 18);
});

chipTest('recall', '第一次打出后回到手里，会消耗的也回来，第二次照常离开', () => {
  const card = makeCard('any_ration', { chip: 'recall', key: '' });
  const { run, battle } = fight({ hand: [card] });
  play(run, card);
  assert.deepEqual([battle.hand.length, battle.exhaust.length], [1, 0]);
  play(run, card);
  assert.deepEqual([battle.hand.length, battle.exhaust.length], [0, 1]);
});

chipTest('light', '费用少 1 点，最低 0', () => {
  const { run } = fight();
  assert.equal(costOf(run, makeCard(CUT, { chip: 'light' })), 0);
  assert.equal(costOf(run, makeCard('texas_swap', { chip: 'light' })), 0);
  assert.equal(costOf(run, makeCard('texas_dagger', { chip: 'light' })), 1);
});

chipTest('over', '伤害多一半，自己失去 2 点生命；牌面数字也跟着变', () => {
  const card = makeCard(CUT, { chip: 'over' });
  const { run, me, foe } = fight({ hand: [card] });
  assert.match(publicRun(run).battle.hand[0].text, /9/);
  play(run, card);
  assert.deepEqual([lostBy(foe), me.hp], [9, 98]);
});

chipTest('prime', '开场一定在手里', () => {
  for (let i = 0; i < 10; i += 1) {
    const card = makeCard(CUT, { chip: 'prime' });
    const { battle } = fight({ deck: [card, ...Array.from({ length: 25 }, () => makeCard('noise'))] });
    assert.ok(battle.hand.some((item) => item.uid === card.uid));
  }
});

chipTest('relay', '下一张不同种类的便宜 1 点，用过就没了，不过回合', () => {
  const [first, same, other, later] = [makeCard(CUT, { chip: 'relay' }), makeCard(CUT), makeCard('texas_step'), makeCard('texas_step')];
  const { run, battle } = fight({ hand: [first, same, other, later] });
  play(run, first);
  assert.deepEqual([costOf(run, same), costOf(run, other)], [1, 0]);
  play(run, other);
  assert.equal(costOf(run, later), 1);
  battle.relay = 'attack';
  perform(run, { type: 'end_turn' });
  assert.equal(costOf(run, later), 1);
});

chipTest('reap', '击倒敌人返还费用并抽 1 张，没击倒就没有', () => {
  const card = makeCard(CUT, { chip: 'reap' });
  const { run, battle, foe } = fight({ hand: [card] });
  play(run, card);
  assert.deepEqual([battle.energy, battle.hand.length], [9, 0]);
  foe.hp = 1;
  battle.hand = [card];
  battle.discard = [];
  play(run, card);
  assert.deepEqual([battle.energy, battle.hand.length], [9, 1]);
});

chipTest('notch', '每场永久加一刀，最多加到六成，预演不算', () => {
  const card = makeCard(CUT, { chip: 'notch' });
  const { run } = fight({ hand: [card], deck: [card] });
  playCard(forkBattle(run), { uid: card.uid, target: 'e1' }, []);
  assert.equal(run.deck[0].notch, undefined);
  play(run, card);
  assert.equal(run.deck[0].notch, 0.06);
  assert.equal(powerOf(null, { ...card, notch: 0.6 }), 1.6);
  run.deck[0].notch = 0.6;
  const again = fight({ hand: [run.deck[0]], deck: [run.deck[0]] });
  play(again.run, run.deck[0]);
  assert.equal(again.run.deck[0].notch, 0.6);
});

chipTest('charge', '抽到时得 1 点费用，同一回合只有一次', () => {
  const card = makeCard(CUT, { chip: 'charge' });
  const { battle, opening } = fight({ deck: [card] });
  assert.ok(battle.hand.some((item) => item.uid === card.uid));
  assert.equal(opening.filter((event) => event.type === 'chip' && event.id === 'charge').length, 1);
  assert.equal(opening.findLast((event) => event.type === 'energy').value, 4);
});

chipTest('resonate', '手里每有另一张装了芯片的牌多 15%，自己不算', () => {
  const card = makeCard(CUT, { chip: 'resonate' });
  const mates = [makeCard('noise', { chip: 'hold' }), makeCard('noise', { chip: 'light' })];
  const { run } = fight({ hand: [card, ...mates, makeCard('noise')] });
  assert.equal(Math.round(powerOf(run, card) * 100), 130);
});

test('每一枚芯片都测到了', () => assert.deepEqual([...tested].sort(), [...CHIP_IDS].sort()));

test('预计伤害把芯片算在内，算预计不会用掉双响', () => {
  const card = makeCard(CUT, { chip: 'echo' });
  const { run, foe } = fight({ hand: [card] });
  assert.equal(publicRun(run).battle.hand[0].preview.e1[0].total, 12);
  publicRun(run);
  play(run, card);
  assert.equal(lostBy(foe), 12);
});
