/** 残响远征的规则：结算顺序、状态、敌人意图、阶段、选牌、深度和计分。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { REWARD } from '../app/expedition/content/balance.js';
import { depthMods, MAX_DEPTH } from '../app/expedition/content/depths.js';
import { ENEMIES } from '../app/expedition/content/enemies.js';
import { endTurn, forecast, pickCards, playCard } from '../app/expedition/engine/battle.js';
import { intentOf } from '../app/expedition/engine/intent.js';
import { previewCard } from '../app/expedition/engine/preview.js';
import { coinsOf, scoreOf } from '../app/expedition/engine/score.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { card, cast, fight, newRun, numbers, use } from './expedition-kit.mjs';

const hitsIn = (events) => events.filter((event) => event.type === 'hit');
const finish = ({ run }) => {
  const events = [];
  endTurn(run, events);
  return events;
};

test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命', () => {
  const { events } = cast('surtr_blade', {
    prepare({ me, foe }) {
      me.status = { strength: 3, weak: 1 };
      foe.status.vulnerable = 1;
      foe.block = 5;
    },
  });
  const [hit] = hitsIn(events);
  // (12 + 3) × 0.75 × 1.5 = 16.9
  assert.deepEqual([hit.n, hit.blocked, hit.lost, hit.hp], [16, 5, 11, 489]);
});

test('装甲每段减伤，隐匿减半，闪避抵掉一段', () => {
  const four = (status) => numbers(cast('exusiai_burst', { up: true, prepare: ({ foe }) => { foe.status = status; } }).events);
  assert.deepEqual(four({ plate: 2 }), [2, 2, 2, 2]);
  assert.deepEqual(four({ veil: 1 }), [2, 2, 2, 2]);
  assert.equal(four({ dodge: 1 }).filter((n) => n === 4).length, 3);
});

test('穿透不看护盾；连击逐段结算，每段都挨反击', () => {
  const through = cast('any_support', { prepare: ({ foe }) => { foe.block = 50; } });
  assert.equal(hitsIn(through.events)[0].lost, 20);
  const { events, me } = cast('chen_reverse', { prepare: ({ foe }) => { foe.status.thorns = 2; } });
  assert.deepEqual(events.map((event) => event.type).filter((type) => ['hit', 'lose'].includes(type)), ['hit', 'lose', 'hit', 'lose']);
  assert.equal(me.hp, 96);
});

test('灼燃：行动前按层数失去生命再减 1 层，不看护盾', () => {
  const scene = fight();
  scene.foe.status.burn = 5;
  scene.foe.block = 99;
  const events = finish(scene);
  const lose = events.find((event) => event.type === 'lose');
  assert.deepEqual([lose.who, lose.n, lose.hp, lose.why], ['e1', 5, 495, 'burn']);
  assert.equal(scene.foe.status.burn, 4);
  assert.ok(events.indexOf(lose) < events.findIndex((event) => event.type === 'enemy_act'));
});

test('再生在回合结束时回复；易伤和虚弱每回合减 1 层，敌人刚挂上的留到下一轮', () => {
  const scene = fight({ enemies: ['bow'] });
  scene.me.hp = 50;
  scene.me.status.regen = 3;
  scene.foe.status.weak = 2;
  scene.foe.step = 1; // 瞄准：挂易伤
  const events = finish(scene);
  assert.equal(numbers(events, 'heal')[0], 3);
  assert.deepEqual([scene.me.status.regen, scene.foe.status.weak, scene.me.status.vulnerable], [2, 1, 1]);
  scene.foe.step = 0;
  finish(scene);
  assert.equal(scene.me.status.vulnerable, undefined);
});

test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用', () => {
  const scene = fight({ enemies: ['soldier'] });
  scene.foe.status.bind = 3;
  scene.me.status.bind = 3;
  assert.equal(intentOf(scene.run, scene.foe).parts[0].type, 'bound');
  assert.equal(hitsIn(finish(scene)).length, 0);
  assert.deepEqual([scene.foe.cap, scene.battle.energy], [4, 2]);
  assert.deepEqual([scene.foe.status.bind, scene.me.status.bind], [undefined, undefined]);
});

test('护盾到自己回合清空；手牌回合末弃掉，抽牌堆空了会洗牌', () => {
  const scene = fight();
  scene.me.block = 200;
  scene.battle.draw.splice(2);
  const events = finish(scene);
  assert.deepEqual([scene.me.block, scene.battle.hand.length, scene.me.hp], [0, 5, 100]);
  assert.ok(events.some((event) => event.type === 'shuffle'));
});

test('不合规矩的出牌会被挡下，局面不变', () => {
  const [heavy, junk] = [card('surtr_blade'), card('noise')];
  const scene = fight({ hand: [heavy, junk] });
  const bad = (more, message) => assert.throws(() => playCard(scene.run, more, []), message);
  bad({ uid: 1 }, /不在手里/);
  bad({ uid: junk.uid }, /打不出去/);
  bad({ uid: heavy.uid }, /选择一名敌人/);
  scene.battle.energy = 0;
  bad({ uid: heavy.uid, target: 'e1' }, /费用不够/);
  assert.equal(scene.battle.hand.length, 2);
});

test('选牌：牌先打出去再问，没选完不能出牌也不能结束回合，选错数量会被挡下，存盘后接得上', () => {
  const [swap, a, b, cut] = [card('texas_swap'), card('noise'), card('any_mark'), card('texas_cut')];
  const scene = fight({ hand: [swap, a, b, cut] });
  const events = [];
  playCard(scene.run, { uid: swap.uid }, events);
  assert.ok(events.some((event) => event.type === 'ask'));
  const { ask, hand } = publicRun(scene.run).battle;
  assert.deepEqual([ask.zone, ask.mode, ask.min, ask.max], ['hand', 'discard', 1, 1]);
  assert.ok(hand.every((item) => !item.playable));
  assert.throws(() => playCard(scene.run, { uid: cut.uid, target: 'e1' }, []), /先选好/);
  assert.throws(() => endTurn(scene.run, []), /先选好/);
  for (const uids of [[], [a.uid, b.uid], [1], 'x', undefined]) assert.throws(() => pickCards(structuredClone(scene.run), { uids }, []), /先选好/);
  const run = JSON.parse(JSON.stringify(scene.run));
  pickCards(run, { uids: [a.uid] }, []);
  assert.deepEqual([run.battle.asks.length, run.battle.discard.some((item) => item.uid === a.uid)], [0, true]);
  assert.throws(() => pickCards(run, { uids: [b.uid] }, []), /不用选/);
});

test('预计伤害和真打出去的一样，算预计不改动局面；靠随机的只说随机', () => {
  const extras = { chen_draw: { sword: 5 }, chen_unsheathe: { sword: 3 } };
  for (const id of ['chen_draw', 'chen_unsheathe', 'chen_combo', 'surtr_core', 'hoshiguma_shove', 'any_support', 'w_grenade', 'hoshiguma_bash']) {
    const it = card(id);
    const scene = fight({ hand: [it, card('noise')], squad: ['chen'] });
    Object.assign(scene.me.status, { strength: 2, weak: 1, thorns: 2 });
    scene.me.block = 10;
    scene.battle.gauge = { ...extras[id] };
    scene.foe.status.vulnerable = 1;
    scene.foe.block = 4;
    const before = JSON.stringify(scene.run);
    const preview = previewCard(scene.run, it);
    assert.equal(JSON.stringify(scene.run), before);
    const list = (preview.e1 || preview.all).filter((entry) => entry.to !== 'me').flatMap((entry) => entry.hits.map((n) => `${entry.to} ${n}`));
    assert.deepEqual(list.sort(), hitsIn(use(scene, it)).map((event) => `${event.to} ${event.n}`).sort(), id);
  }
  const random = card('any_allin');
  assert.deepEqual(previewCard(fight({ hand: [random] }).run, random), { random: true });
});

/** 一次行动里意图报过的东西，和真正发生的对得上。 */
function checkActs(shown, events, act) {
  const mine = events.slice(events.indexOf(act) + 1);
  const until = mine.findIndex((event) => ['enemy_act', 'turn', 'battle_end', 'bound'].includes(event.type));
  const own = mine.slice(0, until < 0 ? undefined : until);
  const label = `${act.who} ${act.name}`;
  assert.equal(act.move, shown.move, label);
  const hits = own.filter((event) => event.type === 'hit' && event.from === act.who);
  const wanted = shown.parts.filter((part) => part.type === 'attack').flatMap((part) => Array(part.times).fill(part.n));
  assert.deepEqual(hits.map((event) => event.n), wanted, label);
  for (const part of shown.parts.filter((item) => item.type === 'debuff')) {
    assert.ok(own.some((event) => event.type === 'status' && event.who === 'me' && event.id === part.id && event.n === part.n), label);
  }
  const noise = shown.parts.filter((part) => part.type === 'noise').reduce((sum, part) => sum + part.n, 0);
  assert.equal(own.filter((event) => event.type === 'create' && event.id === 'noise').length, noise);
}

test('每个敌人的意图和实际行动一致，每个阶段都走得到，行动不止一种', () => {
  for (const [id, def] of ENEMIES) {
    const scene = fight({ enemies: [id], hp: 1000 });
    scene.run.maxHp = 9999;
    Object.assign(scene.me, { hp: 9999, maxHp: 9999 });
    const moves = new Set();
    for (let turn = 0; turn < 12; turn += 1) {
      if (turn === 4) scene.foe.hp = 450;
      if (turn === 8) scene.foe.hp = 200;
      const scratch = card('any_mark');
      scene.battle.hand.push(scratch);
      scene.battle.energy = 3;
      use(scene, scratch);
      const shown = forecast(scene.run).get('e1');
      const events = finish(scene);
      const act = events.find((event) => event.type === 'enemy_act' && event.who === 'e1');
      checkActs(shown, events, act);
      moves.add(act.move);
    }
    assert.equal(scene.foe.phase, def.phases.length - 1, id);
    assert.ok(moves.size >= 2 || Object.keys(def.moves).length === 1, id);
  }
});

test('首领换阶段：越过血线立刻换，立刻更新意图', () => {
  const { events, foe } = cast('any_support', { enemies: ['frostnova'], kind: 'boss', prepare: (scene) => { scene.foe.hp = 230; } });
  const phase = events.find((event) => event.type === 'phase');
  assert.deepEqual([phase.phase, phase.name], [2, '冬痕']);
  assert.equal(foe.hp, 234);
  assert.ok(events.findIndex((event) => event.type === 'intent') > events.indexOf(phase));
});

test('遗招：冰爆源石虫倒下时伤人；梅菲斯特会叫来宿主，场上最多五名', () => {
  const { me } = cast('any_support', { enemies: ['iceslime', 'soldier'], hp: 10 });
  assert.equal(me.hp, 95);
  const scene = fight({ enemies: ['mephisto'] });
  Object.assign(scene.me, { hp: 9999, maxHp: 9999 });
  for (let i = 0; i < 24; i += 1) finish(scene);
  assert.ok(scene.battle.enemies.length > 1);
  assert.ok(scene.battle.enemies.filter((enemy) => enemy.hp > 0).length <= 5);
});

test('拖到后面敌人会越来越强，不能无限拖下去；限回合的作战到点就撤', () => {
  const scene = fight({ enemies: ['crab'] });
  Object.assign(scene.me, { hp: 9999, maxHp: 9999 });
  for (let i = 0; i < 14; i += 1) finish(scene);
  assert.ok(scene.foe.status.strength >= 4);
  const timed = fight();
  timed.battle.turns = 1;
  const events = finish(timed);
  assert.equal(timed.battle.over, 'draw');
  assert.equal(events.at(-1).draw, true);
});

test('深度：限制逐级叠加，起始生命和敌人数值跟着变', () => {
  assert.ok(Object.values(depthMods(1)).every((value) => value === 0));
  assert.ok(Object.values(depthMods(MAX_DEPTH)).every((value) => value !== 0));
  const start = (depth) => newRun({ depth });
  assert.equal(start(2).hp, start(2).maxHp);
  assert.equal(start(3).hp, Math.round(start(3).maxHp * 0.85));
});

test('生命总量和人数无关，起始牌组单人 10 张、双人 10 张、三人 12 张', () => {
  const teams = [['w'], ['w', 'chen'], ['w', 'chen', 'surtr']].map((squad) => newRun({ squad }));
  assert.equal(new Set(teams.map((run) => run.maxHp)).size, 1);
  assert.deepEqual(teams.map((run) => run.deck.length), [10, 10, 12]);
});

test('计分：走得越深分越高，深度加倍率；没打几场就放弃不给缘元，封顶 120', () => {
  const run = newRun();
  assert.equal(scoreOf(run, 'abandon').score, 0);
  Object.assign(run.stats, { nodes: 2, depthNodes: 2, battles: 2 });
  const early = scoreOf(run, 'abandon').score;
  assert.ok(early > 0);
  assert.equal(coinsOf(run, early), 0);
  Object.assign(run.stats, { nodes: 36, depthNodes: 72, battles: 14, elites: 4, bosses: 3 });
  const win = scoreOf(run, 'win').score;
  assert.ok(win > scoreOf(run, 'lose').score);
  assert.ok(coinsOf(run, win) <= REWARD.max && coinsOf(run, win) >= 90);
  run.depth = 8;
  assert.equal(scoreOf(run, 'win').score, Math.round(win * 1.7));
  assert.equal(coinsOf(run, 9999), REWARD.max);
});

test('塔露拉：火墙没打破时焚城打两段，打破了只剩一段', () => {
  const burnt = (block) => {
    const scene = fight({ enemies: ['talulah'] });
    Object.assign(scene.foe, { phase: 1, step: 2, block, status: {} });
    return finish(scene).filter((event) => event.type === 'hit' && event.to === 'me').length;
  };
  assert.deepEqual([burnt(5), burnt(0)], [2, 1]);
});
