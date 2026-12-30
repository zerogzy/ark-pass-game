/** 残响远征的公平：意图上的数字就是会挨的数字，同一回合不能无限打下去。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PLAY_CAP, SHUFFLE_CAP } from '../app/expedition/content/balance.js';
import { CARD_IDS, CARDS } from '../app/expedition/content/cards.js';
import { BOSSES_BY_ACT, ELITES_BY_ACT } from '../app/expedition/content/enemies-strong.js';
import { ENCOUNTERS } from '../app/expedition/content/enemies-normal.js';
import { BOSS_RELICS, NORMAL_RELICS } from '../app/expedition/content/relics.js';
import { endTurn, forecast, playCard } from '../app/expedition/engine/battle.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { findLoops, longestTurn } from '../tools/expedition-loops.mjs';
import { card, CODES, fight, use } from './expedition-kit.mjs';
import { seeded } from './seeded.mjs';

const GROUPS = [...ENCOUNTERS.flatMap((act) => [...act.easy, ...act.hard]), ...[...ELITES_BY_ACT, ...BOSSES_BY_ACT].flat().map((id) => [id])];
const RELIC_IDS = [...NORMAL_RELICS, ...BOSS_RELICS];
const attacksOf = (intent) => intent.parts.filter((part) => part.type === 'attack').flatMap((part) => Array(part.times).fill(part.n));

/** 随便摆一个局面：队里有谁、敌人是谁、走到哪一步、多少血、身上有什么、有哪些收藏品和持续牌，都是随机的。 */
function scramble(random) {
  const int = (max) => Math.floor(random() * max);
  const pick = (list) => list[int(list.length)];
  const squad = [...new Set([pick(CODES), pick(CODES)])];
  const enemies = random() < 0.3 ? Array.from({ length: 3 }, () => pick(pick(GROUPS))) : pick(GROUPS);
  const relics = [...new Set(Array.from({ length: int(5) }, () => pick(RELIC_IDS)))];
  const powers = CARD_IDS.filter((id) => CARDS.get(id).kind === 'power' && (!CARDS.get(id).op || squad.includes(CARDS.get(id).op)));
  const hand = Array.from({ length: int(3) }, () => card(pick(powers), random() < 0.5));
  const scene = fight({ enemies, relics, squad, kind: pick(['battle', 'elite', 'boss']), hand });
  const { battle, me } = scene;
  for (const item of hand) use(scene, item);
  Object.assign(me, { maxHp: 120, hp: 1 + int(120), block: int(3) * 8 });
  for (const enemy of battle.enemies) {
    Object.assign(enemy, { maxHp: 100, hp: 1 + int(100), step: int(12), block: int(2) * 9 });
    if (random() < 0.3) enemy.bombs = [{ n: 1 + int(20), left: 1 + int(2) }];
  }
  for (const unit of [me, ...battle.enemies]) {
    for (const id of ['vulnerable', 'weak', 'burn', 'bind', 'strength', 'regen', 'thorns', 'plate', 'veil', 'dodge']) {
      // 闪开的攻击没有命中，数不出来，只给敌人。
      if (random() < 0.2 && !(unit === me && id === 'dodge')) unit.status[id] = 1 + int(5);
    }
  }
  if (squad.includes('surtr') && random() < 0.5) me.status.dusk = 1 + int(4);
  battle.turn = 1 + int(16);
  return scene;
}

/** 把一次敌人回合里每名敌人的动作和逐段攻击收起来。 */
function actsIn(events) {
  const end = events.findIndex((event) => event.type === 'turn');
  const acts = new Map();
  let who = '';
  for (const event of end < 0 ? events : events.slice(0, end)) {
    if (event.type === 'enemy_act') {
      who = event.who;
      acts.set(who, { move: event.move, hits: [] });
    } else if (event.type === 'bound' && event.who !== 'me') acts.set(event.who, { move: 'bound', hits: [] });
    // 被反击打倒后的遗招不是这次行动，倒下以后的攻击不算。
    else if (event.type === 'death' && event.who === who) who = '';
    else if (event.type === 'hit' && event.from === who) acts.get(who).hits.push(event.n);
  }
  return acts;
}

test('意图：直接结束回合，每段攻击都等于意图上的数字', () => {
  const random = seeded(20);
  const seen = { acts: 0, hits: 0, whole: 0, several: 0 };
  for (let round = 0; round < 1500; round += 1) {
    const { run, battle, me } = scramble(random);
    const plan = forecast(run);
    for (const enemy of publicRun(run).battle.enemies) assert.deepEqual(enemy.intent, plan.get(enemy.uid) || null);
    const events = [];
    endTurn(run, events);
    const acts = actsIn(events);
    // 圣聆初雪挨了致命一击会把全场冻住，预演时玩家倒不下，算不到这一步。
    if (events.some((event) => event.type === 'blessing')) continue;
    const saved = events.some((event) => event.type === 'status' && event.id === 'ember');
    for (const [who, act] of acts) {
      const wanted = attacksOf(plan.get(who));
      assert.equal(act.move, plan.get(who).move, `第 ${round} 个局面`);
      assert.deepEqual(act.hits, wanted.slice(0, act.hits.length), `第 ${round} 个局面`);
      // 只有一方中途倒下，才会少打几段。
      const cut = me.hp <= 0 || saved || battle.enemies.find((enemy) => enemy.uid === who).hp <= 0;
      if (!cut) assert.equal(act.hits.length, wanted.length, `第 ${round} 个局面`);
      seen.acts += 1;
      seen.hits += act.hits.length;
      seen.whole += cut ? 0 : 1;
    }
    seen.several += acts.size > 1 ? 1 : 0;
  }
  assert.ok(seen.hits > 1000 && seen.whole > 900 && seen.several > 300, JSON.stringify(seen));
});

test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发', () => {
  const scene = fight({ enemies: ['bow', 'soldier'], hand: [card('any_support')] });
  scene.battle.enemies[0].step = 1;
  scene.battle.enemies[1].step = 0;
  const before = attacksOf(forecast(scene.run).get('e2'))[0];
  scene.foe.hp = 5;
  const again = use(scene, scene.battle.hand[0]).find((event) => event.type === 'intent' && event.who === 'e2');
  assert.equal(before, Math.floor(attacksOf(again.intent)[0] * 1.5));
  assert.deepEqual(publicRun(scene.run).battle.enemies[1].intent, again.intent);

  const second = fight({ enemies: ['mob', 'soldier'], hand: [card('any_net', true)] });
  second.battle.enemies[0].step = 2;
  second.battle.enemies[1].step = 0;
  const stronger = attacksOf(forecast(second.run).get('e2'))[0];
  const bound = use(second, second.battle.hand[0]);
  const intents = Object.fromEntries(bound.filter((event) => event.type === 'intent').map((event) => [event.who, event.intent]));
  assert.equal(intents.e1.move, 'bound');
  assert.ok(attacksOf(intents.e2)[0] < stronger);
});

test('意图：预演不改动局面，也不受随机种子影响', () => {
  const random = seeded(8);
  for (let round = 0; round < 200; round += 1) {
    const { run } = scramble(random);
    const before = JSON.stringify(run);
    const plan = [...forecast(run)];
    assert.equal(JSON.stringify(run), before);
    run.rng = 12345;
    run.battle.draw.reverse();
    assert.deepEqual([...forecast(run)], plan);
  }
});

test('控场：束缚一直叠满，敌人也不会连续两回合动不了', () => {
  const scene = fight({ enemies: ['frostnova'], kind: 'boss' });
  Object.assign(scene.me, { hp: 9999, maxHp: 9999 });
  const acted = [];
  for (let turn = 0; turn < 9; turn += 1) {
    scene.foe.status.bind = 99;
    const events = [];
    endTurn(scene.run, events);
    acted.push(events.some((event) => event.type === 'enemy_act'));
  }
  assert.deepEqual(acted, [false, true, false, true, false, true, false, true, false]);
});

test('循环：点名的危险搭配和随机薄牌组，加上所有抽牌、回费的收藏品，同一回合也打得完', () => {
  const { checked, loops } = findLoops({ seed: 3, extra: 2500 });
  assert.ok(checked > 2500);
  assert.deepEqual(loops, []);
});

test('保底：一回合最多洗回两次弃牌堆，打满次数也不再抽牌，各提示一次，下回合恢复', () => {
  assert.ok(longestTurn(['texas'], Array(6).fill(['texas_swap', true])).plays < PLAY_CAP);
  const stop = (prepare) => {
    const [plan, more] = [card('any_regroup'), card('any_regroup')];
    const scene = fight({ hand: [plan, more] });
    prepare(scene);
    const events = [...use(scene, plan), ...use(scene, more)];
    assert.equal(publicRun(scene.run).battle.draw_stopped, true);
    scene.me.hp = 100;
    endTurn(scene.run, []);
    assert.equal(scene.battle.drawStopped, false);
    assert.ok(scene.battle.hand.length >= 5);
    return events.filter((event) => ['draw', 'draw_stop'].includes(event.type));
  };
  assert.deepEqual(stop(({ battle }) => { battle.played = PLAY_CAP; }), [{ type: 'draw_stop', why: 'plays', n: PLAY_CAP }]);
  const shuffled = stop(({ battle }) => Object.assign(battle, { shuffles: SHUFFLE_CAP, discard: battle.draw, draw: [] }));
  assert.deepEqual(shuffled, [{ type: 'draw_stop', why: 'shuffles', n: SHUFFLE_CAP }]);
});

test('不合规矩的目标：倒下的敌人不能选', () => {
  const scene = fight({ enemies: ['soldier', 'bow', 'mob'], hand: [card('any_mark')] });
  scene.foe.hp = 0;
  assert.throws(() => playCard(scene.run, { uid: scene.battle.hand[0].uid, target: 'e1' }, []), /选择一名敌人/);
});
