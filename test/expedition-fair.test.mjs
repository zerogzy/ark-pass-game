/** 残响远征的公平：意图上的数字就是会挨的数字，同一回合不能无限打下去。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PLAY_CAP } from '../app/expedition/content/balance.js';
import { CARD_IDS, CARDS } from '../app/expedition/content/cards.js';
import { BOSS_BY_ACT, ELITES_BY_ACT } from '../app/expedition/content/enemies-strong.js';
import { ENCOUNTERS } from '../app/expedition/content/enemies-normal.js';
import { BOSS_RELICS, NORMAL_RELICS } from '../app/expedition/content/relics.js';
import { endTurn, forecast, playCard } from '../app/expedition/engine/battle.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { findLoops, longestTurn } from '../tools/expedition-loops.mjs';
import { card, fight } from './expedition-kit.mjs';
import { seeded } from './seeded.mjs';

const GROUPS = [...ENCOUNTERS.flatMap((act) => [...act.easy, ...act.hard]), ...[...ELITES_BY_ACT.flat(), ...BOSS_BY_ACT].map((id) => [id])];
const RELIC_IDS = [...NORMAL_RELICS, ...BOSS_RELICS];
const attacksOf = (intent) => intent.parts.filter((part) => part.type === 'attack').flatMap((part) => Array(part.times).fill(part.n));

/** 随便摆一个局面：谁在场、走到哪一步、多少血、身上有什么、有哪些收藏品和持续牌，都是随机的。 */
function scramble(random) {
  const int = (max) => Math.floor(random() * max);
  const pick = (list) => list[int(list.length)];
  const enemies = random() < 0.3 ? Array.from({ length: 3 }, () => pick(pick(GROUPS))) : pick(GROUPS);
  const relics = [...new Set(Array.from({ length: int(5) }, () => pick(RELIC_IDS)))];
  const powers = CARD_IDS.filter((id) => CARDS.get(id).kind === 'power');
  const scene = fight({ enemies, relics, kind: pick(['battle', 'elite', 'boss']), hand: Array.from({ length: int(3) }, () => card(pick(powers), random() < 0.5)) });
  const { run, battle, me } = scene;
  for (const item of battle.hand.filter(({ id }) => id !== 'noise')) playCard(run, { uid: item.uid, target: 'e1' }, []);
  Object.assign(me, { maxHp: 120, hp: 1 + int(120), block: int(3) * 8 });
  for (const enemy of battle.enemies) {
    enemy.maxHp = 100;
    enemy.hp = 1 + int(100);
    enemy.step = int(12);
    enemy.block = int(2) * 9;
  }
  for (const unit of [me, ...battle.enemies]) {
    for (const id of ['vulnerable', 'weak', 'burn', 'bind', 'strength', 'regen', 'thorns']) {
      if (random() < 0.25) unit.status[id] = 1 + int(5);
    }
  }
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
    for (const [who, act] of acts) {
      const wanted = attacksOf(plan.get(who));
      assert.equal(act.move, plan.get(who).move, `第 ${round} 个局面`);
      assert.deepEqual(act.hits, wanted.slice(0, act.hits.length), `第 ${round} 个局面`);
      // 只有一方中途倒下，才会少打几段。
      const cut = me.hp <= 0 || battle.enemies.find((enemy) => enemy.uid === who).hp <= 0;
      if (!cut) assert.equal(act.hits.length, wanted.length, `第 ${round} 个局面`);
      seen.acts += 1;
      seen.hits += act.hits.length;
      seen.whole += cut ? 0 : 1;
    }
    seen.several += acts.size > 1 ? 1 : 0;
  }
  assert.ok(seen.hits > 1000 && seen.whole > 1000 && seen.several > 300, JSON.stringify(seen));
});

test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发', () => {
  const kill = card('sniper_cloud');
  const scene = fight({ enemies: ['meteo', 'lappland'], hand: [kill] });
  scene.battle.enemies[0].step = 1;
  scene.battle.enemies[1].step = 0;
  const before = attacksOf(forecast(scene.run).get('e2'))[0];
  scene.foe.hp = 5;
  const events = [];
  playCard(scene.run, { uid: kill.uid, target: 'e1' }, events);
  const again = events.find((event) => event.type === 'intent' && event.who === 'e2');
  assert.equal(before, Math.floor(attacksOf(again.intent)[0] * 1.5));
  assert.deepEqual(publicRun(scene.run).battle.enemies[1].intent, again.intent);

  const snare = card('support_snare', true);
  const second = fight({ enemies: ['mudfall', 'poison'], hand: [snare] });
  second.battle.enemies[0].step = 0;
  const stronger = attacksOf(forecast(second.run).get('e2'))[0];
  const bound = [];
  playCard(second.run, { uid: snare.uid, target: 'e1' }, bound);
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

test('循环：薄牌组加上所有抽牌、回费、弃牌的牌和收藏品，同一回合也打得完', () => {
  const { checked, loops } = findLoops({ part: 3, parts: 12, extra: 1500 });
  assert.ok(checked > 1000);
  assert.deepEqual(loops, []);
});

test('保底：一回合打满次数后不再抽牌，提示一次，下回合恢复', () => {
  assert.ok(longestTurn(Array(6).fill(['special_throw', true])).plays < PLAY_CAP);
  const plan = card('pioneer_plan');
  const more = card('pioneer_plan');
  const scene = fight({ hand: [plan, more] });
  scene.battle.played = PLAY_CAP;
  const events = [];
  playCard(scene.run, { uid: plan.uid }, events);
  playCard(scene.run, { uid: more.uid }, events);
  assert.deepEqual(events.filter((event) => ['draw', 'draw_stop'].includes(event.type)), [{ type: 'draw_stop', n: PLAY_CAP }]);
  assert.equal(publicRun(scene.run).battle.draw_stopped, true);
  scene.me.hp = 100;
  endTurn(scene.run, events);
  assert.equal(scene.battle.drawStopped, false);
  assert.ok(scene.battle.hand.length >= 5);
});
