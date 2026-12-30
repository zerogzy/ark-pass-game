/** 残响远征的六位干员：灵动、弹药、炸弹、剑势、嘲讽和反击、黄昏，每条规则摆出局面算一遍。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HAND_MAX } from '../app/expedition/content/balance.js';
import { endTurn } from '../app/expedition/engine/battle.js';
import { loseHp } from '../app/expedition/engine/effects.js';
import { nextMove } from '../app/expedition/engine/intent.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { card, cast, fight, numbers, use } from './expedition-kit.mjs';

const plays = (events) => events.filter((event) => event.type === 'play').map((event) => event.id);
const count = (list, id) => list.filter((item) => item.id === id).length;
const finish = ({ run }) => {
  const events = [];
  endTurn(run, events);
  return events;
};
const gauge = ({ run }, id) => publicRun(run).battle.gauges.find((item) => item.id === id)?.n;
const context = ({ run, battle }, events = []) => ({ run, battle, events, src: battle.me, target: null, up: false, power: 1 });

test('德克萨斯：灵动牌被效果弃掉就免费打出，回合末的弃牌不算', () => {
  const squad = ['texas'];
  const { events, battle } = cast('texas_back', { squad, extra: [card('texas_rain')] });
  assert.deepEqual(plays(events), ['texas_back', 'texas_rain']);
  const auto = events.find((event) => event.type === 'play' && event.auto);
  assert.equal(auto.cost, 0);
  assert.equal(battle.energy, 10);
  assert.ok(count(battle.discard, 'texas_rain') === 1);

  const idle = fight({ squad, hand: [card('texas_rain')] });
  assert.deepEqual(plays(finish(idle)), []);
});

test('德克萨斯：传统让回合末的灵动牌也打出，独行打两次，叙拉古的雨全放出去', () => {
  const squad = ['texas'];
  const scene = fight({ squad, hand: [card('texas_tradition'), card('texas_solo'), card('texas_rain')] });
  use(scene, scene.battle.hand[0]);
  use(scene, scene.battle.hand[0]);
  assert.equal(numbers(finish(scene)).filter((n) => n === 4).length, 4, '两名敌人各挨两次');

  const rain = cast('texas_syracusa', { squad, extra: [card('texas_rain'), card('noise'), card('texas_dagger')] });
  assert.deepEqual(plays(rain.events).sort(), ['texas_dagger', 'texas_rain', 'texas_syracusa']);
  assert.ok(count(rain.battle.hand, 'noise') >= 1, '不灵动的留在手里');
});

test('德克萨斯：弃牌数算进了结和剑雨滂沱；天赋每回合只抽一张', () => {
  const squad = ['texas'];
  const finishOff = cast('texas_finish', { squad, prepare: ({ battle }) => { battle.discards = 3; } });
  assert.deepEqual(numbers(finishOff.events), [17]);
  const pour = cast('texas_downpour', { squad, extra: [card('noise'), card('noise'), card('noise')] });
  assert.deepEqual(numbers(pour.events), Array(6).fill(5));
  assert.equal(pour.events.filter((event) => event.type === 'talent').length, 1);
});

test('能天使：子弹打出后消耗，没打完的回合末进弃牌堆，每回合开始得一颗', () => {
  const squad = ['exusiai'];
  const scene = cast('exusiai_reload', { squad });
  assert.equal(count(scene.battle.hand, 'bullet'), 3);
  assert.deepEqual(numbers(use(scene, scene.battle.hand[0])), [3]);
  assert.equal(gauge(scene, 'shots'), 1);
  finish(scene);
  assert.deepEqual([count(scene.battle.exhaust, 'bullet'), count(scene.battle.discard, 'bullet'), count(scene.battle.hand, 'bullet')], [1, 2, 1]);
});

test('能天使：扫射打光子弹，过载打两次，公证所把子弹留下并越放越疼', () => {
  const squad = ['exusiai'];
  const spray = cast('exusiai_spray', { squad, extra: [card('bullet'), card('bullet')] });
  assert.deepEqual(numbers(spray.events), [5, 5]);
  assert.equal(count(spray.battle.hand, 'bullet'), 0);

  const over = cast('exusiai_overload', { squad, extra: [card('bullet')] });
  assert.equal(numbers(use(over, over.battle.hand[0])).length, 2);

  const notary = cast('exusiai_notary', { squad, extra: [card('bullet')] });
  finish(notary);
  const old = notary.battle.hand.find((item) => item.id === 'bullet' && item.aged);
  assert.deepEqual(numbers(use(notary, old)), [5]);
});

test('能天使：手牌满了不再加子弹；X 费按花掉的费用给', () => {
  const squad = ['exusiai'];
  const full = cast('exusiai_heaven', { squad, prepare: ({ battle }) => { battle.energy = 5; } });
  assert.equal(full.battle.hand.length, HAND_MAX);
  assert.equal(full.battle.energy, 0);
  const two = cast('exusiai_heaven', { squad, prepare: ({ battle }) => { battle.energy = 2; } });
  assert.equal(count(two.battle.hand, 'bullet'), 6);
});

test('W：炸弹倒数到 0 才炸，挂上束缚；提前引爆、延后、转手', () => {
  const scene = cast('w_jack');
  assert.deepEqual(publicRun(scene.run).battle.enemies[0].bombs.map(({ n, left }) => [n, left]), [[12, 2]]);
  assert.ok(!finish(scene).some((event) => event.type === 'boom'));
  const events = finish(scene);
  assert.equal(events.filter((event) => event.type === 'boom').length, 1);
  assert.equal(scene.foe.hp, 488);
  assert.equal(scene.foe.status.bind, 1);

  const now = cast('w_now', { prepare: ({ foe }) => { foe.bombs = [{ n: 10, left: 3 }]; } });
  assert.equal(now.foe.hp, 490);
  const late = cast('w_delay', { prepare: ({ foe }) => { foe.bombs = [{ n: 10, left: 1 }]; } });
  assert.deepEqual([late.foe.bombs[0].n, late.foe.bombs[0].left], [16, 2]);
  const pass = cast('w_pass', { prepare: ({ foe }) => { foe.bombs = [{ n: 10, left: 1 }]; } });
  assert.deepEqual([pass.foe.bombs.length, pass.battle.enemies[1].bombs[0].n], [0, 13]);
});

test('W：带炸弹的敌人倒下，炸弹掉给别人', () => {
  const scene = fight({ hand: [card('w_grenade')] });
  scene.foe.bombs = [{ n: 10, left: 2 }];
  scene.foe.hp = 1;
  use(scene, scene.battle.hand[0]);
  assert.equal(scene.battle.enemies[1].bombs.length, 1);
});

test('陈：每段攻击攒 1 点剑势，拔刀花光，上限 12', () => {
  const squad = ['chen'];
  const scene = fight({ squad, hand: [card('chen_combo'), card('chen_draw')] });
  use(scene, scene.battle.hand[0]);
  assert.equal(gauge(scene, 'sword'), 4);
  assert.deepEqual(numbers(use(scene, scene.battle.hand[0])), [12]);
  assert.equal(gauge(scene, 'sword'), 1, '拔刀这一下自己也算一段');
  const full = cast('chen_shadow', { squad, prepare: ({ battle }) => { battle.gauge.sword = 9; } });
  assert.equal(gauge(full, 'sword'), 12);
});

test('陈：剑心不花剑势，云裂打全体，无鞘留底，归鞘换护盾', () => {
  const squad = ['chen'];
  const armed = (id, n = 6) => {
    const scene = fight({ squad, hand: [card(id), card('chen_draw')] });
    use(scene, scene.battle.hand[0]);
    scene.battle.gauge.sword = n;
    return { scene, events: use(scene, scene.battle.hand[0]) };
  };
  assert.equal(gauge(armed('chen_clear').scene, 'sword'), 7);
  assert.deepEqual(numbers(armed('chen_cloud').events), [16, 16]);
  assert.equal(gauge(armed('chen_naked').scene, 'sword'), 4);
  const sheathed = cast('chen_return', { squad, prepare: ({ battle }) => { battle.gauge.sword = 5; } });
  assert.equal(sheathed.me.block, 13);
});

test('星熊：护盾回合开始留一半，般若之面不减；反击整场不掉', () => {
  const squad = ['hoshiguma'];
  const kept = (hand) => {
    const scene = fight({ squad, hand });
    for (const item of hand) use(scene, item);
    Object.assign(scene.me, { block: 100 });
    scene.me.status.thorns = 2;
    const lost = finish(scene).filter((event) => event.type === 'hit').reduce((sum, event) => sum + event.n, 0);
    return [scene.me.block, 100 - lost, scene.me.status.thorns];
  };
  const [half, rest, thorns] = kept([]);
  assert.deepEqual([half, thorns], [Math.floor(rest / 2), 2]);
  const [whole, all] = kept([card('hoshiguma_face')]);
  assert.equal(whole, all);
});

test('星熊：嘲讽让不打算攻击的敌人改成攻击；投盾花光护盾；以牙还牙按挡下的还', () => {
  const squad = ['hoshiguma'];
  const taunt = cast('hoshiguma_hannya', { squad, enemies: ['bow'], prepare: ({ foe }) => { foe.step = 1; } });
  assert.ok(nextMove(taunt.foe).fx.some((fx) => fx.op === 'hit'));
  const shield = cast('hoshiguma_throw', { squad, prepare: ({ me }) => { me.block = 20; } });
  assert.deepEqual([numbers(shield.events), shield.me.block], [[20], 0]);

  const back = cast('hoshiguma_riposte', { squad, enemies: ['soldier'], up: true, prepare: ({ foe }) => { foe.step = 0; } });
  back.me.block = 50;
  finish(back);
  assert.equal(back.foe.hp, 500 - 8);
});

test('星熊：战意要花 8 点护盾才抽牌，不够就什么也不发生', () => {
  const squad = ['hoshiguma'];
  const drew = (block) => {
    const { events, me } = cast('hoshiguma_will', { squad, prepare: (scene) => { scene.me.block = block; } });
    return [events.filter((event) => event.type === 'draw').length, me.block];
  };
  assert.deepEqual([drew(10), drew(7)], [[2, 2], [0, 7]]);
});

test('史尔特尔：黄昏里攻击多一半，每回合失血 2、4、6，不灭不再涨', () => {
  const squad = ['surtr'];
  const scene = fight({ squad, enemies: ['soldier'], hand: [card('surtr_ember'), card('surtr_slash')] });
  use(scene, scene.battle.hand[0]);
  assert.deepEqual(numbers(use(scene, scene.battle.hand.find((item) => item.id === 'surtr_slash'))), [10]);
  const bleed = () => {
    scene.me.hp = 100;
    return finish(scene).filter((event) => event.type === 'lose' && event.who === 'me').map((event) => event.n);
  };
  assert.deepEqual([bleed(), bleed(), bleed()], [[2], [4], [6]]);
});

test('史尔特尔：余烬每场救一次，救过再倒就真的倒下', () => {
  const scene = fight({ squad: ['surtr'] });
  loseHp(context(scene), scene.me, 999, 'effect');
  assert.deepEqual([scene.me.hp, scene.battle.over], [1, '']);
  finish(scene);
  finish(scene);
  assert.equal(scene.battle.over, 'lose');
});

test('史尔特尔：焚尽拿一半生命换全体伤害，莱万汀溅射一半', () => {
  const squad = ['surtr'];
  const burn = cast('surtr_immolate', { squad });
  assert.deepEqual([burn.me.hp, burn.foe.hp, burn.battle.enemies[1].hp], [50, 440, 440]);
  const splash = fight({ squad, hand: [card('surtr_laevatain'), card('surtr_slash')] });
  use(splash, splash.battle.hand[0]);
  use(splash, splash.battle.hand[0]);
  assert.deepEqual([splash.foe.hp, splash.battle.enemies[1].hp], [493, 497]);
});

test('保留的牌过回合还在手里，守夜越留越厚，打出后从头算', () => {
  const scene = fight({ squad: ['hoshiguma'], hand: [card('hoshiguma_watch')] });
  finish(scene);
  finish(scene);
  const watch = scene.battle.hand.find((item) => item.id === 'hoshiguma_watch');
  scene.me.block = 0;
  scene.battle.energy = 3;
  use(scene, watch);
  assert.equal(scene.me.block, 14);
  assert.equal(scene.battle.discard.find((item) => item.id === 'hoshiguma_watch').waited, undefined);
});
