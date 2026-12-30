/** 问号房间的专项测试（下）：动脑小游戏、改造牌、探索和特殊作战，每个都核对规则说的和真发生的一样。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARDS } from '../app/expedition/content/cards.js';
import { SWAP_DECK } from '../app/expedition/content/cards-room.js';
import { roomOptions, roomView } from '../app/expedition/engine/rooms.js';
import { perform } from '../app/expedition/engine/run.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { choose, has, inside, winFight } from './expedition-rooms-kit.mjs';

const seeds = Array.from({ length: 30 }, (_, i) => i + 1);
const optionOf = (run, id) => roomOptions(run).find((option) => option.id === id);
const toughen = (run, hp = 9999) => {
  for (const enemy of run.battle.enemies) Object.assign(enemy, { hp, maxHp: hp });
};

test('三只杯子：掀开的一定是空的、不是你指的那只；换不换都按真的位置算', () => {
  let switched = 0;
  for (const seed of seeds) {
    const run = inside('cups', { seed });
    const stake = run.deck[0];
    choose(run, 'stake', { uids: [stake.uid] });
    choose(run, 'point', { index: 0 });
    const { lifted } = run.event.d;
    const { at } = run.event.hidden;
    assert.ok(lifted !== 0 && lifted !== at);

    const count = run.deck.filter((card) => card.id === stake.id).length;
    const size = run.deck.length;
    choose(run, 'switch');
    const won = at !== 0;
    switched += won ? 1 : 0;
    assert.equal(run.deck.length, size + (won ? 1 : -1));
    if (won) assert.equal(run.deck.filter((card) => card.id === stake.id).length, count + 1);
    assert.equal(run.event.done, true);
  }
  assert.ok(switched >= 13, `换的赢面应当过半：${switched}/30`);
});

test('从不连着出：对面真的不会连出同一手，输赢和补给对得上，赢满三把有汤喝', () => {
  let soup = 0;
  for (const seed of seeds) {
    const run = inside('rps', { seed });
    run.hp = 40;
    let expected = 200;
    for (let i = 0; i < 5; i += 1) {
      // 出能赢对面上一手的下一手：对面只剩两种，出这手不会输。
      const last = run.event.d.theirs.at(-1);
      const mine = { rock: 'scissors', paper: 'rock', scissors: 'paper' }[last] || 'rock';
      choose(run, mine);
      const result = run.event.d.result.at(-1);
      if (last) assert.notEqual(result, 'lose');
      expected += { win: 25, lose: -15, tie: 0 }[result];
      assert.equal(run.supply, expected);
    }
    const { theirs, result } = run.event.d;
    assert.ok(theirs.every((hand, i) => !i || hand !== theirs[i - 1]));
    const wins = result.filter((item) => item === 'win').length;
    assert.equal(run.hp, wins >= 3 ? 55 : 40);
    soup += wins >= 3 ? 1 : 0;
  }
  assert.ok(soup > 5);
});

test('凑够七点：点数照费用加，正好七点精修并多得一张，超了失去一张翻开的', () => {
  const seen = { double: 0, refine: 0, bust: 0 };
  for (const seed of seeds) {
    const run = inside('seven', { seed });
    const size = run.deck.length;
    while (!run.event.done && !run.event.d.prize) {
      const { sum } = roomView(run).board;
      choose(run, sum >= 5 && seed % 2 ? 'stop' : 'draw');
    }
    if (run.event.done) {
      seen.bust += 1;
      assert.equal(run.deck.length, size - 1);
      continue;
    }
    const { prize, uids } = run.event.d;
    seen[prize] += 1;
    const outside = run.deck.find((card) => !uids.includes(card.uid));
    assert.throws(() => choose(structuredClone(run), 'prize', { uids: [outside.uid] }));
    const [uid] = optionOf(run, 'prize').pick.uids;
    choose(run, 'prize', { uids: [uid] });
    assert.equal(run.deck.find((card) => card.uid === uid).up, true);
    assert.equal(run.deck.length, size + (prize === 'double' ? 1 : 0));
  }
  assert.ok(Object.values(seen).every((n) => n > 1), JSON.stringify(seen));
});

test('金库密码：提示说的是真的，照提示排除五次内多半能开；同一组不能试两次', () => {
  const codeOf = (index) => [Math.floor(index / 25), Math.floor(index / 5) % 5, index % 5];
  const compare = (a, b) => {
    const exact = a.filter((n, i) => n === b[i]).length;
    return [exact, a.filter((n) => b.includes(n)).length - exact];
  };
  let opened = 0;
  for (const seed of seeds) {
    const run = inside('vault', { seed });
    const { code } = run.event.hidden;
    while (!run.event.done) {
      const { guesses } = run.event.d;
      const index = optionOf(run, 'guess').slots.find((slot) => guesses
        .every((guess) => compare(guess.code, codeOf(slot)).join() === [guess.exact, guess.near].join()));
      choose(run, 'guess', { index });
      const last = run.event.d.guesses.at(-1);
      assert.deepEqual([last.exact, last.near], compare(last.code, code));
      if (!run.event.done) assert.throws(() => choose(structuredClone(run), 'guess', { index }));
    }
    const right = run.event.d.guesses.at(-1).exact === 3;
    opened += right ? 1 : 0;
    assert.equal(run.relics.length + run.chips.length > 0, right);
    assert.equal(run.hp, right ? run.maxHp : run.maxHp - 8);
  }
  assert.ok(opened >= 24, `${opened}/30`);
});

/** 从手里的东西出发，按摊主的要求排出能走通的 steps 步。 */
function route(traders, wants, steps) {
  if (!steps) return [];
  for (const trader of traders.filter((item) => item.wants === wants)) {
    const rest = route(traders.filter((item) => item !== trader), trader.gives, steps - 1);
    if (rest) return [trader.i, ...rest];
  }
  return null;
}

test('以物易物：从一张牌出发总有三步走得通，付什么得什么都照写的来', () => {
  for (const seed of seeds) {
    const run = inside('barter', { seed });
    const path = route(run.event.d.traders, 'card', 3);
    assert.ok(path, `种子 ${seed} 没有三步走得通的路`);
    for (const i of path) {
      const trader = run.event.d.traders[i];
      const { wants } = trader;
      const option = optionOf(run, `trade${trader.i}`);
      assert.ok(!option.locked, `${seed} ${wants} ${option.locked}`);
      const before = { supply: run.supply, chips: run.chips.length, relics: run.relics.length, deck: run.deck.length };
      choose(run, option.id, { ...(option.pick ? { uids: [option.pick.uids.at(-1)] } : {}), ...(option.slots ? { index: option.slots.at(-1) } : {}) });
      const field = { card: 'deck', rare: 'deck', chip: 'chips', relic: 'relics' }[wants];
      const gained = { card: 'deck', rare: 'deck', chip: 'chips', relic: 'relics' }[trader.gives];
      if (field && field !== gained) assert.equal([run[field]].flat().length, before[field] - 1);
      if (gained && field !== gained) assert.equal(run[gained].length, before[gained] + 1);
      assert.ok(!has(run, option.id), '每人只换一次');
    }
  }
});

test('会还礼的湖：先多一张，再从摊开的三张里失去一张', () => {
  const run = inside('lake');
  const size = run.deck.length;
  const { uids } = run.event.d;
  choose(run, 'copy', { uids: [run.deck[0].uid] });
  assert.equal(run.deck.length, size + 1);
  assert.ok(!has(run, 'leave'), '照完就得还礼');
  choose(run, 'throw', { index: 2 });
  assert.equal(run.deck.length, size);
  assert.ok(!run.deck.some((card) => card.uid === uids[2]));
});

test('改到满意为止：换成同一位干员的另一张，精修和芯片还在，一稿比一稿疼', () => {
  const run = inside('draft');
  const [card] = run.deck.filter((item) => item.key);
  Object.assign(card, { up: true, chip: 'hold' });
  const { key } = card;
  choose(run, 'start', { uids: [card.uid] });
  const pains = [];
  for (let i = 0; i < 3; i += 1) {
    const before = { id: card.id, hp: run.hp };
    choose(run, 'again');
    const now = run.deck.find((item) => item.uid === card.uid);
    assert.notEqual(now.id, before.id);
    assert.deepEqual([now.key, now.up, now.chip], [key, true, 'hold']);
    pains.push(before.hp - run.hp);
  }
  assert.deepEqual(pains, [3, 5, 7]);
});

test('拆机佬：攻击牌拆不出技巧牌的件，最多拆两张', () => {
  const run = inside('scrap');
  const attack = run.deck.find((card) => CARDS.get(card.id).kind === 'attack');
  assert.throws(() => choose(structuredClone(run), 'skill', { uids: [attack.uid] }), /不能选/);
  choose(run, 'attack', { uids: [attack.uid] });
  assert.ok(['reap', 'over', 'echo'].includes(run.chips[0].id));
  assert.ok(!run.deck.includes(attack));
  choose(run, 'skill', { uids: [optionOf(run, 'skill').pick.uids[0]] });
  assert.equal(run.event.done, true);
});

test('三种声音：同一种声音一趟里结果不变，开过的会标出来', () => {
  for (const seed of seeds) {
    const run = inside('lift', { seed });
    const heard = {};
    while (!run.event.done) {
      const [door] = roomView(run).board.doors;
      const before = run.hp;
      choose(run, 'door', { index: 0 });
      const result = run.event.d.known[door.sound];
      assert.equal(result, heard[door.sound] || result);
      assert.equal(run.hp < before, result === 'bad');
      heard[door.sound] = result;
    }
    assert.deepEqual(Object.values(heard).sort(), [...new Set(Object.values(heard))].sort());
  }
});

test('跟着脚印：全走缓坡会倒在半路，一路陡坡能走到头拿包', () => {
  const run = inside('snow');
  const tired = structuredClone(run);
  for (let i = 0; i < 4; i += 1) choose(run, 'steep');
  assert.ok(run.event.done && run.relics.length === 1 && run.hp < run.maxHp - 11);
  for (let i = 0; i < 3; i += 1) choose(tired, 'gentle');
  assert.deepEqual([tired.event.done, tired.relics.length, tired.event.d.got.length], [true, 0, 2]);
});

test('加速的钟：敌人攻击从一半开始，每回合翻倍', () => {
  const run = inside('doubling');
  choose(run, 'fight');
  toughen(run);
  const first = run.battle.enemies.map((enemy) => enemy.attack);
  perform(run, { type: 'end_turn' });
  assert.deepEqual(run.battle.enemies.map((enemy) => enemy.attack), first.map((n) => n * 2));
  winFight(run);
  assert.equal(run.relics.length, 1);
});

test('静默区：攻击牌打不出去并说明原因，别的牌打一张敌人就掉一次血', () => {
  const run = inside('hush');
  choose(run, 'fight');
  toughen(run);
  run.battle.energy = 9;
  const attack = run.deck.find((card) => CARDS.get(card.id).kind === 'attack');
  const skill = run.deck.find((card) => CARDS.get(card.id).kind === 'skill' && CARDS.get(card.id).fx.every((fx) => fx.op === 'block'));
  run.battle.hand = [{ ...attack }, { ...skill }];
  const [foe] = run.battle.enemies;
  assert.throws(() => perform(structuredClone(run), { type: 'play', uid: attack.uid, target: foe.uid }), /静默区/);
  perform(run, { type: 'play', uid: skill.uid });
  assert.ok(run.battle.enemies.every((enemy) => enemy.hp === 9999 - 5));
});

test('角色互换：手里是敌人的招式，对手打的是我牌组里的牌，打完牌组原样还回来', () => {
  const run = inside('swap');
  const before = JSON.stringify(run.deck);
  choose(run, 'fight');
  const { battle } = run;
  assert.ok([...battle.hand, ...battle.draw].every((card) => SWAP_DECK.includes(card.id)));
  const shown = publicRun(run).battle.mimic;
  assert.equal(shown.length, 2);
  assert.ok(shown.every((card) => run.deck.some((item) => item.id === card.id)));

  const [foe] = battle.enemies;
  battle.me.block = 0;
  const { hp } = battle.me;
  const attack = Math.round(foe.attack);
  perform(run, { type: 'end_turn' });
  assert.equal(hp - run.battle.me.hp, attack);
  winFight(run);
  assert.equal(JSON.stringify(run.deck.slice(0, JSON.parse(before).length)), before);
});

test('会呼吸的箱子：线索大约四分之三是真的；是活的先咬一口再开打，打赢照拿', () => {
  let right = 0;
  let total = 0;
  const real = ['灰尘很匀', '锁孔里是冷的', '碰撞的闷响', '防潮纸'];
  for (let seed = 1; seed <= 200; seed += 1) {
    const run = inside('mimic', { seed });
    const { alive } = run.event.hidden;
    for (const clue of roomView(run).board.clues) {
      total += 1;
      right += real.some((part) => clue.includes(part)) === alive ? 0 : 1;
    }
    if (seed > 12) continue;
    const { hp } = run;
    choose(run, 'open');
    assert.equal(run.screen, alive ? 'battle' : 'event');
    assert.equal(run.hp, alive ? hp - 9 : hp);
    if (alive) winFight(run);
    assert.deepEqual([run.event.done, run.relics.length], [true, 1]);
  }
  assert.ok(Math.abs(right / total - 0.75) < 0.05, `${right}/${total}`);
});
