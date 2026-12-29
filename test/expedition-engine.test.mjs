/** 残响远征的规则：结算顺序、状态、敌人意图、阶段、路线、整局流程和计分。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { REWARD } from '../app/expedition/content/balance.js';
import { depthMods, MAX_DEPTH } from '../app/expedition/content/depths.js';
import { ENCOUNTERS } from '../app/expedition/content/enemies-normal.js';
import { BOSS_BY_ACT, ELITES_BY_ACT } from '../app/expedition/content/enemies-strong.js';
import { EVENTS } from '../app/expedition/content/events.js';
import { endTurn, playCard } from '../app/expedition/engine/battle.js';
import { intentOf } from '../app/expedition/engine/intent.js';
import { createMap, nextNodes, ROWS } from '../app/expedition/engine/map.js';
import { previewCard } from '../app/expedition/engine/preview.js';
import { createRun, perform, step } from '../app/expedition/engine/run.js';
import { coinsOf, scoreOf } from '../app/expedition/engine/score.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { nextAction } from '../tools/expedition-bot.mjs';
import { card, fight, newRun, PLAIN } from './expedition-kit.mjs';
import { seeded } from './seeded.mjs';

const use = ({ run }, item, more = {}) => {
  const events = [];
  playCard(run, { uid: item.uid, target: 'e1', ...more }, events);
  return events;
};
const hitsIn = (events) => events.filter((event) => event.type === 'hit');

test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命', () => {
  const it = card('warrior_cleave');
  const scene = fight({ hand: [it] });
  scene.me.status = { strength: 3, weak: 1 };
  scene.foe.status.vulnerable = 1;
  scene.foe.block = 5;
  const [hit] = hitsIn(use(scene, it));
  // (15 + 3) × 0.75 × 1.5 = 20.25
  assert.deepEqual([hit.n, hit.blocked, hit.lost, hit.hp], [20, 5, 15, 485]);
});

test('穿透不看护盾；连击逐段结算，每段都挨反击', () => {
  const [cloud, combo] = [card('sniper_cloud'), card('warrior_double')];
  const scene = fight({ hand: [cloud, combo] });
  scene.foe.block = 50;
  assert.equal(hitsIn(use(scene, cloud))[0].lost, 20);
  scene.foe.status.thorns = 2;
  const events = use(scene, combo);
  assert.deepEqual(events.filter((event) => ['hit', 'lose'].includes(event.type)).map((event) => event.type), ['hit', 'lose', 'hit', 'lose']);
  assert.equal(scene.me.hp, 96);
});

test('灼燃：行动前按层数失去生命再减 1 层，不看护盾', () => {
  const scene = fight();
  scene.foe.status.burn = 5;
  scene.foe.block = 99;
  const events = [];
  endTurn(scene.run, events);
  assert.deepEqual(events.find((event) => event.type === 'lose'), { type: 'lose', who: 'e1', n: 5, hp: 495, why: 'burn' });
  assert.equal(scene.foe.status.burn, 4);
  const order = events.map((event) => event.type);
  assert.ok(order.indexOf('lose') < order.indexOf('enemy_act'));
});

test('再生在回合结束时回复；易伤和虚弱每回合减 1 层，敌人刚挂上的留到下一轮', () => {
  const scene = fight({ enemies: ['lappland'] });
  scene.me.hp = 50;
  scene.me.status.regen = 3;
  scene.foe.status.weak = 2;
  scene.foe.step = 1; // 冷笑：攻击并挂虚弱
  const events = [];
  endTurn(scene.run, events);
  assert.equal(events.find((event) => event.type === 'heal').n, 3);
  assert.equal(scene.me.status.regen, 2);
  assert.equal(scene.foe.status.weak, 1);
  assert.equal(scene.me.status.weak, 1);
  scene.foe.step = 0;
  endTurn(scene.run, []);
  assert.equal(scene.me.status.weak, undefined);
});

test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用', () => {
  const scene = fight({ enemies: ['texas'] });
  scene.foe.status.bind = 3;
  assert.equal(intentOf(scene.run, scene.foe).parts[0].type, 'bound');
  const events = [];
  scene.me.status.bind = 3;
  endTurn(scene.run, events);
  assert.equal(hitsIn(events).length, 0);
  assert.equal(scene.foe.cap, 4);
  assert.equal(scene.battle.energy, 2);
  assert.deepEqual([scene.foe.status.bind, scene.me.status.bind], [undefined, undefined]);
});

test('护盾到自己回合清空；手牌回合末弃掉，抽牌堆空了会洗牌', () => {
  const scene = fight();
  scene.me.block = 200;
  scene.battle.draw.splice(2);
  const events = [];
  endTurn(scene.run, events);
  assert.equal(scene.me.block, 0);
  assert.equal(scene.battle.hand.length, 5);
  assert.ok(events.some((event) => event.type === 'shuffle'));
  assert.equal(scene.me.hp, 100);
});

test('不合规矩的出牌会被挡下，局面不变', () => {
  const [heavy, junk, toss] = [card('warrior_cleave'), card('noise'), card('special_throw')];
  const scene = fight({ hand: [heavy, junk, toss] });
  const bad = (more, message) => assert.throws(() => playCard(scene.run, more, []), message);
  bad({ uid: 1 }, /不在手里/);
  bad({ uid: junk.uid }, /打不出去/);
  bad({ uid: heavy.uid }, /选择一名敌人/);
  bad({ uid: toss.uid, target: 'e1', picks: [toss.uid] }, /选好要处理/);
  bad({ uid: toss.uid, target: 'e1', picks: [] }, /选好要处理/);
  scene.battle.energy = 1;
  bad({ uid: heavy.uid, target: 'e1' }, /费用不够/);
  assert.equal(scene.battle.hand.length, 3);
});

test('预计伤害和真打出去的一样，算预计不改动局面', () => {
  for (const id of ['warrior_double', 'sniper_pierce', 'caster_orb', 'sig_silverash', 'warrior_pursue', 'special_throw', 'sig_hoshiguma']) {
    const it = card(id);
    const scene = fight({ hand: [it, card('noise')] });
    Object.assign(scene.me.status, { strength: 2, weak: 1, thorns: 2 });
    scene.foe.status.vulnerable = 1;
    scene.foe.block = 4;
    const before = JSON.stringify(scene.run);
    const preview = previewCard(scene.run, it);
    assert.equal(JSON.stringify(scene.run), before);
    const actual = hitsIn(use(scene, it, { picks: id === 'special_throw' ? [scene.battle.hand[1].uid] : [] }));
    const list = (preview.e1 || preview.all).flatMap((entry) => entry.hits.map((n) => [entry.to, n]));
    const sort = (items) => items.map(String).sort();
    assert.deepEqual(sort(list), sort(actual.map((event) => [event.to, event.n])), id);
  }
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
  assert.equal(own.filter((event) => event.type === 'add_card').length, noise);
}

test('每个敌人的意图和实际行动一致，行动顺序有规律', () => {
  const all = [...ENCOUNTERS.flatMap((act) => [...act.easy, ...act.hard].flat()), ...ELITES_BY_ACT.flat(), ...BOSS_BY_ACT];
  for (const id of new Set(all)) {
    const scene = fight({ enemies: [id], hp: 1000 });
    scene.run.maxHp = 9999;
    Object.assign(scene.me, { hp: 9999, maxHp: 9999 });
    const moves = [];
    for (let turn = 0; turn < 12; turn += 1) {
      // 打到半血、残血，各阶段都走到。
      if (turn === 4) scene.foe.hp = 450;
      if (turn === 8) scene.foe.hp = 200;
      const scratch = card('pioneer_first');
      scene.battle.hand.push(scratch);
      use(scene, scratch);
      const shown = intentOf(scene.run, scene.foe);
      const events = [];
      endTurn(scene.run, events);
      const act = events.find((event) => event.type === 'enemy_act');
      checkActs(shown, events, act);
      moves.push(act.move);
    }
    assert.ok(new Set(moves).size >= 2, id);
  }
});

test('首领换阶段：越过血线立刻换，立刻更新意图', () => {
  const it = card('sniper_cloud');
  const scene = fight({ enemies: ['civilight'], hand: [it], kind: 'boss' });
  scene.foe.hp = 301;
  scene.foe.status.burn = 3;
  const events = use(scene, it);
  const phase = events.find((event) => event.type === 'phase');
  assert.deepEqual([phase.phase, phase.name], [2, '记忆']);
  assert.equal(scene.foe.status.burn, undefined);
  assert.ok(events.findIndex((event) => event.type === 'intent') > events.indexOf(phase));
});

test('拖到后面敌人会越来越强，不能无限拖下去', () => {
  const scene = fight({ enemies: ['susuro'] });
  Object.assign(scene.me, { hp: 9999, maxHp: 9999 });
  for (let i = 0; i < 14; i += 1) endTurn(scene.run, []);
  assert.ok(scene.foe.status.strength >= 4);
});

test('路线：第一排作战、首领前休整，没有交叉、断头和连着的重复，每层都有行商、强敌和际遇', () => {
  for (let seed = 1; seed <= 300; seed += 1) {
    const run = { rng: seed };
    const eliteEarly = seed % 2;
    const { nodes } = createMap(run, { eliteEarly });
    const byId = new Map(nodes.map((node) => [node.id, node]));
    const parents = (id) => nodes.filter((node) => node.next.includes(id));
    for (const node of nodes) {
      if (node.kind === 'boss') continue;
      assert.ok(node.next.length >= 1 && node.next.every((id) => byId.has(id)), `${seed} ${node.id} 断头`);
      if (node.row === 0) assert.equal(node.kind, 'battle');
      else assert.ok(parents(node.id).length >= 1);
      if (node.row === ROWS - 1) assert.equal(node.kind, 'rest');
      if (node.kind === 'elite') assert.ok(node.row >= (eliteEarly ? 1 : 2));
      for (const next of node.next.map((id) => byId.get(id))) {
        if (node.kind !== 'battle') assert.notEqual(next.kind, node.kind, `${seed} ${node.id}`);
        else if (next.kind === 'battle') assert.ok(next.next.every((id) => byId.get(id).kind !== 'battle'), `${seed} 连着三场作战`);
      }
      for (const other of nodes.filter((item) => item.row === node.row && item.col === node.col + 1)) {
        assert.ok(!(node.next.includes(`${node.row + 1}-${other.col}`) && other.next.includes(`${node.row + 1}-${node.col}`)), `${seed} 交叉`);
      }
    }
    const count = (kind) => nodes.filter((node) => node.kind === kind).length;
    assert.ok(count('shop') >= 1 && count('elite') >= 1 && count('event') >= 2 && count('boss') === 1);
  }
});

test('只能走相邻的节点；画面不对的动作会被挡下', () => {
  const run = newRun();
  assert.throws(() => step(run, { type: 'move', node: 'boss' }), /走不到/);
  assert.throws(() => step(run, { type: 'end_turn' }), /现在不能/);
  assert.throws(() => step(run, { type: 'constructor' }), /现在不能/);
  const before = JSON.stringify(run);
  const { run: next } = step(run, { type: 'move', node: nextNodes(run.map)[0] });
  assert.equal(JSON.stringify(run), before);
  assert.equal(next.screen, 'battle');
});

/** 直接到某个画面。 */
function at(screen, more = {}) {
  const run = newRun();
  Object.assign(run, { screen, ...more });
  return run;
}

test('休整二选一；行商买牌、买收藏品、删牌，补给不够就买不了', () => {
  const rest = at('rest', { hp: 10 });
  perform(rest, { type: 'rest' });
  assert.equal(rest.hp, 10 + Math.round(rest.maxHp * 0.3));
  assert.equal(rest.screen, 'map');
  const refine = at('rest');
  const { uid } = refine.deck[0];
  perform(refine, { type: 'refine', uid });
  assert.equal(refine.deck[0].up, true);
  assert.throws(() => perform(at('rest', { deck: refine.deck }), { type: 'refine', uid }), /不能选/);

  const run = newRun();
  const shop = run.map.nodes.find((node) => node.kind === 'shop');
  run.map.at = run.map.nodes.find((node) => node.next.includes(shop.id)).id;
  perform(run, { type: 'move', node: shop.id });
  assert.deepEqual([run.shop.cards.length, run.shop.relics.length], [5, 3]);
  run.supply = 1000;
  const size = run.deck.length;
  perform(run, { type: 'buy_card', index: 0 });
  assert.throws(() => perform(structuredClone(run), { type: 'buy_card', index: 0 }), /已经卖/);
  perform(run, { type: 'buy_relic', index: 1 });
  assert.ok(run.relics.length === 1);
  perform(run, { type: 'buy_remove', uid: run.deck[0].uid });
  assert.equal(run.deck.length, size);
  assert.throws(() => perform(structuredClone(run), { type: 'buy_remove', uid: run.deck[0].uid }), /只能删一张/);
  run.supply = 0;
  assert.throws(() => perform(structuredClone(run), { type: 'buy_card', index: 1 }), /补给不够/);
  perform(run, { type: 'leave' });
  assert.equal(run.screen, 'map');
});

test('战斗奖励：强敌给收藏品，速写本多一张可选，路线图多给补给；首领三选一后进下一层', () => {
  const win = (kind, relics = []) => {
    const run = newRun();
    run.relics = relics.map((id) => ({ id, n: 0 }));
    run.screen = 'battle';
    const { battle } = fight({ kind, hand: [] });
    run.battle = battle;
    const orb = card('caster_orb');
    battle.hand = [orb];
    for (const enemy of battle.enemies) enemy.hp = 1;
    perform(run, { type: 'play', uid: orb.uid });
    return run;
  };
  assert.equal(win('battle').reward.cards.length, 3);
  assert.equal(win('battle', ['sketchbook']).reward.cards.length, 4);
  assert.ok(win('battle', ['map']).reward.supply >= 23);
  assert.equal(win('elite').relics.length, 1);
  const boss = win('boss');
  boss.hp = 1;
  assert.equal(boss.reward.relics.length, 3);
  perform(boss, { type: 'take_relic', index: 0 });
  assert.equal(boss.act, 1);
  perform(boss, { type: 'skip_card' });
  assert.deepEqual([boss.act, boss.screen, boss.map.at], [2, 'map', null]);
  assert.ok(boss.hp > 30);
});

test('际遇：每个选项都能选，补给和牌的条件挡得住，选完才能走', () => {
  for (const { id, options } of EVENTS) {
    options.forEach((option, index) => {
      for (const seed of [1, 2, 3, 4]) {
        const run = at('event', { event: { id, done: null }, supply: 200, rng: seed });
        const uid = option.pick ? run.deck[0].uid : undefined;
        assert.throws(() => perform(structuredClone(run), { type: 'leave' }), /先做个选择/);
        perform(run, { type: 'choose', index, uid });
        assert.ok(run.event.done.text, `${id} ${index}`);
        perform(run, { type: 'leave' });
        assert.equal(run.screen, 'map');
      }
      if (option.need) assert.throws(() => perform(at('event', { event: { id, done: null }, supply: 0 }), { type: 'choose', index }), /补给不够/);
    });
  }
  const weak = at('event', { event: { id: 'convoy', done: null }, hp: 3 });
  perform(weak, { type: 'choose', index: 1 });
  assert.equal(weak.result.outcome, 'lose');
});

test('深度：限制逐级叠加，起始生命和敌人数值跟着变', () => {
  assert.deepEqual(depthMods(1), { hp: 0, startHp: 0, attack: 0, eliteEarly: 0, eliteHp: 0, restHeal: 0, strongStrength: 0 });
  assert.ok(Object.values(depthMods(MAX_DEPTH)).every((value) => value !== 0));
  const start = (depth) => newRun({ depth });
  assert.equal(start(2).hp, start(2).maxHp);
  assert.equal(start(3).hp, Math.round(start(3).maxHp * 0.85));
});

test('计分：走得越深分越高，深度加倍率；没打几场就放弃不给缘元，封顶 120', () => {
  const run = newRun();
  assert.equal(scoreOf(run, 'abandon').score, 0);
  Object.assign(run.stats, { nodes: 2, depthNodes: 2, battles: 2 });
  const early = scoreOf(run, 'abandon').score;
  assert.ok(early > 0);
  assert.equal(coinsOf(run, early), 0);
  Object.assign(run.stats, { nodes: 24, depthNodes: 48, battles: 10, elites: 3, bosses: 3 });
  const win = scoreOf(run, 'win').score;
  assert.ok(win > scoreOf(run, 'lose').score);
  assert.ok(coinsOf(run, win) <= REWARD.max && coinsOf(run, win) >= 90);
  run.depth = 8;
  assert.equal(scoreOf(run, 'win').score, Math.round(win * 1.7));
  assert.equal(coinsOf(run, 9999), 120);
});

/** 公开局面里不能出现的东西：种子、内部的牌堆、没翻开的遭遇。 */
function checkHidden(run) {
  const view = publicRun(run);
  const text = JSON.stringify(view);
  for (const key of ['"rng"', '"seed"', '"seen"', '"guests"', '"nextUid"', '"loop"']) assert.ok(!text.includes(key), key);
  if (!view.battle) return;
  const order = run.battle.draw.map((item) => item.uid);
  const shown = view.battle.draw.cards.map((item) => item.uid);
  assert.deepEqual([...shown].sort((a, b) => a - b), [...order].sort((a, b) => a - b));
  // 换一个抽牌顺序，发出去的内容必须一模一样。
  const shuffled = structuredClone(run);
  shuffled.battle.draw.reverse();
  shuffled.rng = 99;
  assert.equal(JSON.stringify(publicRun(shuffled)), text);
}

test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的', () => {
  for (let seed = 1; seed <= 10; seed += 1) {
    const play = (reload) => {
      const random = seeded(seed);
      let run = createRun({ runId: 'x', seed, depth: 1 + (seed % 8), guests: ['char_172_svrash:2'], squad: newRun({ squad: PLAIN }).squad });
      let steps = 0;
      const log = [];
      while (run.screen !== 'over') {
        steps += 1;
        assert.ok(steps < 3000);
        if (reload) {
          checkHidden(run);
          run = JSON.parse(JSON.stringify(run));
        }
        log.push(...perform(run, nextAction(run, random)));
        assert.ok(run.hp >= 0 && run.hp <= run.maxHp && run.supply >= 0);
        assert.equal(new Set(run.deck.map((item) => item.uid)).size, run.deck.length);
      }
      return JSON.stringify([run, log]);
    };
    assert.equal(play(true), play(false), `第 ${seed} 局`);
  }
});
