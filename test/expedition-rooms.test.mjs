/**
 * 问号房间：每个房间随机走很多遍都能走完、能存取；没翻开的内容不下发；篡改的动作挡得住；
 * 每个房间写在选项里的得失和真的发生的一样。
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARDS } from '../app/expedition/content/cards.js';
import { EVENT_BY_ID, EVENTS } from '../app/expedition/content/events.js';
import { chooseRoom, openRoom, roomOptions, roomView } from '../app/expedition/engine/rooms.js';
import { perform } from '../app/expedition/engine/run.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { pickRoom, revealUnknown } from '../app/expedition/engine/visits.js';
import { nextAction, roomAction } from '../tools/expedition-bot.mjs';
import { newRun, PLAIN } from './expedition-kit.mjs';

function sampler(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** 直接进某个房间；有主的房间把本人放进队里。 */
function inside(id, { seed = 1, act = 1, supply = 200, relics = [] } = {}) {
  const { op } = EVENT_BY_ID.get(id);
  const run = newRun({ seed: seed * 7919, ...(op ? { squad: [`${op}:1`, ...PLAIN.slice(0, 3)] } : {}) });
  Object.assign(run, { act, supply, relics: relics.map((key) => ({ id: key, n: 0 })) });
  openRoom(run, id, []);
  return run;
}

const choose = (run, id, more = {}) => perform(run, { type: 'choose', id, ...more });
const has = (run, id) => roomOptions(run).some((option) => option.id === id && !option.locked);

/** 把战斗直接打赢，房间会接着往下走。 */
function winFight(run) {
  for (const enemy of run.battle.enemies) enemy.hp = 0;
  return perform(run, { type: 'end_turn' });
}

test('每个房间随机走 40 遍：都能走完离开，中途存取不影响，没翻开的不下发', () => {
  for (const { id } of EVENTS) {
    for (let seed = 1; seed <= 40; seed += 1) {
      const random = sampler(seed);
      let run = inside(id, { seed, act: 1 + (seed % 3), supply: [0, 60, 400][seed % 3], relics: seed % 2 ? ['watch', 'flare'] : [] });
      const other = inside(id, { seed: seed + 1000 }).event.hidden;
      let steps = 0;
      while (run.event) {
        steps += 1;
        assert.ok(steps < 200, `${id} 走不完`);
        if (run.screen === 'battle') {
          winFight(run);
          continue;
        }
        const view = JSON.stringify(roomView(run));
        // 换掉没下发的内容，看到的必须一模一样；画面和选项里也不能有读不到的东西。
        assert.equal(JSON.stringify(roomView({ ...run, event: { ...run.event, hidden: other } })), view, `${id} 泄露了没翻开的内容`);
        assert.ok(!view.includes('undefined') && !view.includes('NaN'), `${id}：${view}`);
        run = JSON.parse(JSON.stringify(run));
        perform(run, roomAction(run, random));
        assert.ok(run.hp >= 1 && run.hp <= run.maxHp && run.supply >= 0, id);
        assert.equal(new Set(run.deck.map((card) => card.uid)).size, run.deck.length);
        assert.ok(run.deck.every((card) => CARDS.has(card.id)), id);
      }
      assert.ok(['map', 'shop', 'rest'].includes(run.screen), id);
    }
  }
});

test('每个房间：文案齐全、选项不重名，乱填的格子、牌和选项都挡得住', () => {
  for (const { id, name, kind, group } of EVENTS) {
    const run = inside(id, { supply: 400, relics: ['watch'] });
    const view = roomView(run);
    assert.ok(name && kind && group && view.text, id);
    const keys = view.options.map((option) => option.id);
    assert.equal(new Set(keys).size, keys.length, id);
    const bad = (action) => assert.throws(() => chooseRoom(structuredClone(run), action, []), undefined, `${id} ${JSON.stringify(action)}`);
    bad({ id: '没有这个' });
    bad({});
    for (const { id: key, slots, pick } of view.options) {
      if (slots) [-1, 99, 1.5, '0', null].forEach((index) => bad({ id: key, index }));
      if (pick) [[], [999999], '1', run.deck.map((card) => card.uid).concat(run.deck[0].uid, 5555)].forEach((uids) => bad({ id: key, uids }));
    }
    assert.throws(() => perform(structuredClone(run), { type: 'leave' }), /先做个选择/, id);
  }
});

test('翻牌配对：配上的归自己，翻错的盖回去，次数用完就收走', () => {
  const run = inside('pairs');
  const { items } = run.event.hidden;
  const same = items.findIndex((item, i) => i > 0 && JSON.stringify(item) === JSON.stringify(items[0]));
  const wrong = items.findIndex((item, i) => i > 0 && i !== same);
  choose(run, 'flip', { index: 0 });
  assert.ok(!has(run, 'leave'), '翻开一份之后不能走');
  assert.deepEqual(roomView(run).board.cards.map((card) => card.open), items.map((item, i) => i === 0));
  assert.throws(() => perform(structuredClone(run), { type: 'choose', id: 'flip', index: 0 }), /这一格/);
  choose(run, 'flip', { index: wrong });
  assert.ok(roomView(run).board.cards.every((card) => !card.open));
  choose(run, 'flip', { index: 0 });
  const events = choose(run, 'flip', { index: same });
  assert.ok(events.some((event) => event.what === 'match'));
  assert.ok(events.some((event) => ['card_gain', 'chip_gain', 'relic_gain', 'supply'].includes(event.type)));
  assert.deepEqual(run.event.d.cards.filter((card) => card.got).length, 2);
  for (let i = 0; i < 4; i += 1) {
    const left = items.map((item, n) => n).filter((n) => !run.event.d.cards[n].item);
    const pair = left.find((n) => JSON.stringify(items[n]) !== JSON.stringify(items[left[0]]));
    choose(run, 'flip', { index: left[0] });
    choose(run, 'flip', { index: pair });
  }
  assert.equal(run.event.done, true);
});

test('样品箱：炸了桌上全没，口袋里的还在；收手全拿走', () => {
  const run = inside('crates');
  const { boxes } = run.event.hidden;
  const good = boxes.map((item, i) => [item, i]).filter(([item]) => item.type === 'supply').map(([, i]) => i);
  for (const index of good) choose(run, 'open', { index });
  const [first, second] = run.event.d.table;
  const kept = structuredClone(run);
  choose(run, 'pocket', { index: 0 });
  assert.equal(run.supply, 200 + first.n);
  assert.ok(!has(run, 'pocket'));
  choose(run, 'open', { index: boxes.findIndex((item) => item.type === 'bomb') });
  assert.deepEqual([run.supply, run.hp, run.event.done], [200 + first.n, run.maxHp - 8, true]);
  choose(kept, 'leave');
  assert.equal(kept.supply, 200 + first.n + second.n);
});

test('转盘：涂掉的格子不会停，全涂掉就稳赢；价钱一次比一次贵', () => {
  for (let seed = 1; seed <= 20; seed += 1) {
    const run = inside('wheel', { seed });
    while (has(run, 'erase')) choose(run, 'erase', { index: roomOptions(run).find((option) => option.id === 'erase').slots[0] });
    assert.equal(run.supply, 60);
    choose(run, 'spin');
    assert.equal(run.event.d.slots[run.event.d.landed].bad, false);
  }
  assert.ok(!has(inside('wheel', { supply: 10 }), 'erase'));
});

test('拍卖：别人都不跟才付钱拿货；补给不够不能举牌；快到底价会露样子', () => {
  let sold = 0;
  for (let seed = 1; seed <= 20; seed += 1) {
    const run = inside('auction', { seed, supply: 130 });
    while (!run.event.done) {
      const { price, leading } = roomView(run).board;
      const ask = leading ? price + 15 : price;
      assert.equal(has(run, 'bid'), run.supply >= ask);
      if (!has(run, 'bid')) {
        choose(run, 'pass');
        continue;
      }
      const before = run.supply;
      const limits = run.event.hidden.bidders.map((bidder) => bidder.max);
      const events = choose(run, 'bid');
      const won = events.some((event) => event.what === 'sold');
      assert.equal(won, limits.every((max) => max < ask + 15));
      if (won) assert.equal(events.find((event) => event.type === 'supply').n, -ask);
      if (!won) assert.equal(run.supply, before);
      sold += won ? 1 : 0;
    }
  }
  assert.ok(sold > 5);
});

test('双生炉：两张同类焊成一张，费用取高，效果都在，精修分别保留；不同类和焊过的不行', () => {
  const run = inside('furnace');
  const attacks = run.deck.filter((card) => CARDS.get(card.id).kind === 'attack');
  const other = run.deck.find((card) => CARDS.get(card.id).kind === 'skill');
  const [a, b] = attacks;
  a.up = true;
  assert.throws(() => perform(structuredClone(run), { type: 'choose', id: 'lay', uids: [a.uid, other.uid] }), /同一类/);
  choose(run, 'lay', { uids: [a.uid, b.uid] });
  assert.equal(roomView(run).board.offers.length, 3);
  const size = run.deck.length;
  choose(run, 'weld');
  assert.equal(run.deck.length, size - 1);
  const made = CARDS.get(run.deck.at(-1).id);
  const [da, db] = [CARDS.get(a.id), CARDS.get(b.id)];
  assert.equal(made.name, `${da.name}·${db.name}`);
  assert.equal(made.fx.length, da.fx.length + db.fx.length);
  assert.equal(made.cost[0], Math.max([da.cost].flat().at(-1), [db.cost].flat()[0]));
  const again = structuredClone(run);
  openRoom(again, 'furnace', []);
  assert.ok(!roomOptions(again).find((option) => option.id === 'lay').pick.uids.includes(run.deck.at(-1).uid));
  assert.equal([...CARDS.keys()].some((key) => key.startsWith('fuse:')), false);
  assert.ok(publicRun(run).deck.at(-1).text.length > 5);
});

test('工作台：二选一，或者两枚盲盒；装芯片在作战之外随时能做，新的顶掉旧的', () => {
  const run = inside('bench');
  const blind = structuredClone(run);
  choose(run, 'take', { index: 1 });
  assert.deepEqual(run.chips, [{ id: run.event.d.offers[1].id }]);
  choose(blind, 'blind');
  assert.deepEqual(blind.chips.map((chip) => chip.id), blind.event.hidden.blind.map((item) => item.id));
  const { uid } = blind.deck[0];
  const [first, second] = blind.chips.map((chip) => chip.id);
  perform(blind, { type: 'install', index: 0, uid });
  assert.equal(blind.deck[0].chip, first);
  const events = perform(blind, { type: 'install', index: 0, uid });
  assert.deepEqual([blind.deck[0].chip, blind.chips, events[0].old], [second, [], first]);
  assert.equal(publicRun(blind).deck[0].chip.id, second);
  assert.throws(() => perform(blind, { type: 'install', index: 0, uid }), /没有这枚/);
});

test('火力演习：全部 0 费，打赢拿奖励，三回合没打完撤出来不算输', () => {
  const run = inside('freefire');
  const lost = structuredClone(run);
  const size = run.deck.length;
  choose(run, 'fight');
  assert.equal(publicRun(run).battle.rule.left, 3);
  assert.ok(publicRun(run).battle.hand.every((card) => card.cost === 0 || card.cost === null));
  winFight(run);
  assert.deepEqual([run.screen, run.event.done, run.chips.length, run.deck.length], ['event', true, 1, size + 1]);

  choose(lost, 'fight');
  lost.battle.me.hp = 9999;
  lost.battle.me.maxHp = 9999;
  lost.maxHp = 9999;
  for (const enemy of lost.battle.enemies) Object.assign(enemy, { hp: 9999, maxHp: 9999 });
  for (let i = 0; i < 3; i += 1) perform(lost, { type: 'end_turn' });
  assert.deepEqual([lost.screen, lost.event.done, lost.chips.length, lost.result], ['event', true, 0, null]);
});

test('沉船：背包两格，换下来的留在船上；灌满就冲走一件', () => {
  let flooded = 0;
  for (let seed = 1; seed <= 20; seed += 1) {
    const run = inside('wreck', { seed });
    while (has(run, 'down')) {
      if (has(run, 'pack')) choose(run, 'pack');
      const bag = [...run.event.d.bag];
      const { hp } = run;
      choose(run, 'down');
      if (run.event.d.water >= 9) {
        flooded += 1;
        assert.deepEqual([run.event.done, run.event.d.bag.length, run.hp], [true, bag.length - 1, hp - 8]);
      }
    }
    if (run.event.done) continue;
    choose(run, 'swap', { index: 0 });
    choose(run, 'leave');
    assert.ok(run.relics.length >= 1);
  }
  assert.ok(flooded > 3 && flooded < 17, `${flooded}`);
});

test('借钱：到期一定找上门，行商和休整也会先被拦下；能还、能抵、能打、还不上有多少给多少', () => {
  const run = inside('loan');
  choose(run, 'small');
  assert.equal(run.supply, 300);
  perform(run, { type: 'leave' });
  const stop = (kind, more = {}) => {
    const next = Object.assign(structuredClone(run), more);
    const target = next.map.nodes.find((node) => node.kind === kind);
    next.map.at = next.map.nodes.find((node) => node.next.includes(target.id)).id;
    perform(next, { type: 'move', node: target.id });
    return next;
  };
  assert.notEqual(stop('rest').event?.id, 'collector');
  run.stats.nodes = 8;
  const paid = stop('rest');
  assert.equal(paid.event.id, 'collector');
  choose(paid, 'pay');
  perform(paid, { type: 'leave' });
  assert.deepEqual([paid.screen, paid.supply, paid.flags.debt], ['rest', 160, undefined]);
  assert.equal(stop('event').event.id, 'collector');
  const poor = stop('shop', { supply: 20 });
  choose(poor, 'part');
  assert.deepEqual([poor.supply, poor.maxHp - poor.hp], [0, 10]);
  const pawn = stop('shop', { relics: [{ id: 'watch', n: 0 }, { id: 'flare', n: 0 }] });
  choose(pawn, 'pawn', { index: 0 });
  assert.deepEqual(pawn.relics.map((relic) => relic.id), ['flare']);
  const brawl = stop('shop');
  choose(brawl, 'fight');
  assert.equal(brawl.battle.kind, 'elite');
  winFight(brawl);
  assert.deepEqual([brawl.event.done, brawl.supply], [true, 300]);
});

test('叙拉古的雨：扔几张换几张她的，三张以上多一枚芯片；不能扔摊开以外的牌', () => {
  const run = inside('st_texas');
  const { uids } = run.event.d;
  const outside = run.deck.find((card) => !uids.includes(card.uid));
  assert.throws(() => perform(structuredClone(run), { type: 'choose', id: 'toss', uids: [outside.uid] }), /不能选/);
  const size = run.deck.length;
  choose(run, 'toss', { uids: uids.slice(0, 3) });
  assert.equal(run.deck.length, size);
  assert.ok(run.deck.slice(-3).every((card) => card.key.startsWith('char_1028_texas2')));
  assert.deepEqual(run.chips, [{ id: 'nimble' }]);
});

test('问号：可能是房间、作战、行商、宝箱；没撞上的机会会涨；后续和没本人的剧情不会随机遇到', () => {
  const counts = {};
  const run = newRun();
  for (let i = 0; i < 600; i += 1) {
    const becomes = revealUnknown(run, []);
    counts[becomes] = (counts[becomes] || 0) + 1;
  }
  assert.ok(counts.room > 240 && counts.battle > 60 && counts.shop > 25 && counts.chest > 25 && !counts.visit, JSON.stringify(counts));
  for (let seed = 1; seed <= 60; seed += 1) {
    const each = newRun({ seed });
    const seen = Array.from({ length: 6 }, () => EVENT_BY_ID.get(pickRoom(each)));
    assert.ok(seen.every((room) => !room.visit && !room.op));
    assert.ok(seen.every((room, i) => !i || room.group !== seen[i - 1].group));
  }
});

test('电脑玩家打整局，房间都接得上', () => {
  for (let seed = 101; seed <= 106; seed += 1) {
    const run = newRun({ seed });
    run.hp = 900;
    run.maxHp = 900;
    const random = sampler(seed);
    let steps = 0;
    while (run.screen !== 'over') {
      steps += 1;
      assert.ok(steps < 4000);
      perform(run, nextAction(run, random));
    }
  }
});
