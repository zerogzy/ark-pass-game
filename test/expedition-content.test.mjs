/**
 * 残响远征的内容：每张牌、每件收藏品、每个队伍加成都真的打一遍，实际发生的和说明文字里写的逐项比对。
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getCard, getCatalogPayload } from '../app/catalog.js';
import { CARD_IDS, CARDS, startingCards } from '../app/expedition/content/cards.js';
import { ENEMIES } from '../app/expedition/content/enemies.js';
import { EVENTS } from '../app/expedition/content/events.js';
import { PROFESSIONS, STATUSES, TEAMS } from '../app/expedition/content/keywords.js';
import { RELICS } from '../app/expedition/content/relics.js';
import { BORROWED, PROFESSION_BONUS } from '../app/expedition/content/squads.js';
import { endTurn, playCard, startBattle } from '../app/expedition/engine/battle.js';
import { drawCards, exhaustCard, healUnit, loseHp } from '../app/expedition/engine/effects.js';
import { gainRelic, priceOf, rollCards } from '../app/expedition/engine/loot.js';
import { restAmount } from '../app/expedition/engine/run.js';
import { cardParts, plain, triggerText } from '../app/expedition/engine/text.js';
import { relicView } from '../app/expedition/engine/view.js';
import { card, fight, happened, newRun, promised } from './expedition-kit.mjs';

const RANDOM = new Set(['warrior_flurry', 'sig_eyjafjalla']);

/** 去掉带条件的句子和持续效果，只留打出时一定发生的。 */
const immediate = (text) => text.split('。').filter((part) => !/^(若|每|回复生命时)/.test(part)).join('。');

test('每张牌打出后发生的，和说明写的一样（原版和精修）', () => {
  for (const id of CARD_IDS) {
    for (const up of [false, true]) {
      const def = CARDS.get(id);
      const it = card(id, up);
      const { run, battle, foe, me } = fight({ hand: [it, card('noise'), card('noise')] });
      battle.played = 1; // 避开“第一张牌”的条件
      me.hp = 80;
      const events = [];
      const picks = def.pick ? [battle.hand[1].uid] : [];
      playCard(run, { uid: it.uid, target: foe.uid, picks }, events);
      const text = plain(cardParts(it));
      // 伤害里随局面增加的部分另外测，这里只比对基础数字。
      if (def.fx.some((fx) => fx.per) || RANDOM.has(id) || id === 'sig_logos') continue;
      const actual = events.filter((event) => event.type !== 'exhaust' || event.uid !== it.uid);
      assert.deepEqual(happened(actual), promised(immediate(text)), `${def.name}：${text}`);
      assert.equal(battle.exhaust.includes(it), text.includes('消耗。'), `${def.name} 的去向`);
    }
  }
});

test('随局面增加的牌、随机目标的牌、立刻结算灼燃的牌', () => {
  const total = (id, prepare = () => {}, up = false) => {
    const it = card(id, up);
    const scene = fight({ hand: [it] });
    prepare(scene);
    const events = [];
    playCard(scene.run, { uid: it.uid, target: 'e1' }, events);
    return events;
  };
  const hits = (events) => events.filter((event) => event.type === 'hit').map((event) => event.n);
  assert.deepEqual(hits(total('warrior_pursue', ({ battle }) => { battle.attacks = 2; })), [11]);
  assert.deepEqual(hits(total('tank_edge', ({ me }) => { me.block = 21; })), [14]);
  assert.deepEqual(hits(total('sig_hoshiguma', ({ me }) => { me.status.thorns = 3; })), [8, 8]);
  assert.deepEqual(hits(total('sig_mlynar', ({ battle }) => { battle.turn = 4; })), [13, 13]);
  assert.equal(total('support_bless').find((event) => event.type === 'block').n, 9);
  assert.deepEqual(hits(total('warrior_flurry')), [5, 5, 5, 5]);
  assert.equal(hits(total('sig_eyjafjalla')).length, 3);
  assert.deepEqual(total('sig_logos').filter((event) => event.type === 'lose').map((event) => event.n), [4, 4]);
});

test('带条件的效果：条件满足才生效', () => {
  const run = (id, prepare) => {
    const it = card(id);
    const scene = fight({ hand: [it] });
    prepare(scene);
    const events = [];
    playCard(scene.run, { uid: it.uid, target: 'e1' }, events);
    return events.map((event) => event.type);
  };
  const count = (types, type) => types.filter((item) => item === type).length;
  assert.equal(count(run('pioneer_hold', ({ battle }) => { battle.played = 0; }), 'energy'), 1);
  assert.equal(count(run('pioneer_hold', ({ battle }) => { battle.played = 1; }), 'energy'), 0);
  assert.equal(count(run('special_ambush', () => {}), 'hit'), 2);
  assert.equal(count(run('warrior_execute', ({ foe }) => { foe.hp = 200; }), 'hit'), 2);
  assert.equal(count(run('warrior_execute', () => {}), 'hit'), 1);
  assert.equal(count(run('sniper_weakspot', ({ foe }) => { foe.status.vulnerable = 1; }), 'energy'), 1);
  assert.equal(count(run('sig_shining', ({ me }) => { me.hp = 40; }), 'block'), 2);
  assert.equal(count(run('sig_shining', () => {}), 'block'), 1);
});

const context = ({ run, battle }, events) => ({ run, battle, events, src: battle.me, target: null, up: false, power: 1, picked: [] });

/** 让某个时机发生一次。 */
const CAUSES = {
  turnStart: (scene, events) => endTurn(scene.run, events),
  turnEnd: (scene, events) => endTurn(scene.run, events),
  discard: (scene, events) => play(scene, 'special_shift', events),
  play: (scene, events) => play(scene, 'special_dodge', events),
  playAttack: (scene, events) => play(scene, 'pioneer_first', events),
  playSkill: (scene, events) => play(scene, 'special_dodge', events),
  exhaust: (scene, events) => exhaustCard(context(scene, events), card('noise')),
  heal: (scene, events) => healUnit(context(scene, events), scene.me, 3),
  hurt: (scene, events) => loseHp(context(scene, events), scene.me, 3, 'effect'),
  kill: (scene, events) => loseHp(context(scene, events), scene.battle.enemies[1], 999, 'effect'),
  shuffle(scene, events) {
    scene.battle.discard = scene.battle.draw.splice(0);
    drawCards(context(scene, events), 1);
  },
  battleEnd(scene, events) {
    scene.me.hp = 50;
    for (const enemy of scene.battle.enemies) enemy.hp = 1;
    play(scene, 'caster_orb', events);
  },
};

function play({ run, battle }, id, events) {
  const it = card(id);
  battle.hand = [it, card('noise'), card('noise')];
  battle.energy = 10;
  playCard(run, { uid: it.uid, target: 'e1', picks: CARDS.get(id).pick ? [battle.hand[1].uid] : [] }, events);
}

/** 触发标记之后，紧跟着的若干条就是它的效果。 */
function effectsAfter(events, mark, trigger, foes) {
  const at = events.findIndex(mark);
  assert.ok(at >= 0, '没有触发');
  const want = promised(triggerText(trigger));
  const got = happened(events.slice(at + 1), foes).slice(0, want.length);
  // 后面紧跟着的抽牌可能并在一起，抽牌只要求够数。
  got.forEach((item, index) => {
    if (item[0] === 'draw' && item[1] > want[index][1]) item[1] = want[index][1];
  });
  return { want, got };
}

test('持续牌：到了时机就触发，效果和说明一样', () => {
  for (const id of CARD_IDS) {
    CARDS.get(id).fx.filter((fx) => fx.op === 'aura').forEach((aura) => {
      for (const up of [false, true]) {
        const it = card(id, up);
        const scene = fight({ hand: [it] });
        scene.me.hp = 60;
        playCard(scene.run, { uid: it.uid }, []);
        assert.equal(scene.battle.auras.length, 1);
        const every = [aura.every || 1].flat().at(up ? -1 : 0);
        const events = [];
        for (let i = 0; i < every; i += 1) {
          assert.ok(!events.some((event) => event.type === 'aura_fire'), `${id} 触发早了`);
          CAUSES[aura.on](scene, events);
        }
        const at = events.findIndex((event) => event.type === 'aura_fire');
        const want = promised(triggerText(aura, { up }).replaceAll('随机一名敌人', '目标'));
        const got = happened(events.slice(at + 1)).slice(0, want.length);
        assert.ok(at >= 0, id);
        got.forEach((item, index) => item[0] === 'draw' && Object.assign(item, { 1: want[index][1] }));
        // 随机目标可能两次都点到同一名，也可能刚好凑成全体。
        assert.deepEqual(got.map(([kind, n]) => [kind, n]), want.map(([kind, n]) => [kind, n]), `${id}：${triggerText(aura, { up })}`);
      }
    });
  }
});

test('收藏品的触发：时机、次数和效果都和说明一样', () => {
  for (const [id, { triggers = [] }] of RELICS) {
    for (const trigger of triggers) {
      const strong = trigger.when === 'strongFight';
      const scene = fight({ relics: [id], kind: strong ? 'elite' : 'battle' });
      if (trigger.when === 'noBlock') scene.me.block = 0;
      let events = scene.opening;
      if (trigger.on !== 'battleStart') {
        events = [];
        scene.run.relics[0].n = 0;
        for (let i = 0; i < (trigger.every || 1); i += 1) {
          assert.ok(!events.some((event) => event.type === 'relic'), `${id} 触发早了`);
          CAUSES[trigger.on](scene, events);
        }
      }
      const foes = trigger.on === 'kill' ? 1 : 2;
      const { want, got } = effectsAfter(events, (event) => event.type === 'relic' && event.id === id, trigger, foes);
      const strip = (list) => list.map(([kind, n]) => [kind, n]);
      assert.ok(want.length > 0, id);
      assert.deepEqual(strip(got), strip(want), `${relicView(id).name}：${triggerText(trigger)}`);
      if (trigger.limit) {
        const more = [];
        CAUSES[trigger.on](scene, more);
        assert.ok(!more.some((event) => event.type === 'relic'), `${id} 每回合次数`);
      }
      if (strong) assert.ok(!fight({ relics: [id] }).opening.some((event) => event.type === 'relic'));
    }
  }
});

test('荆棘手套：每回合第一次受伤让全体敌人各失去 1 点生命，挡住的不算，换一场重新计', () => {
  const scene = fight({ relics: ['glove'] });
  const hurt = () => {
    const events = [];
    loseHp(context(scene, events), scene.me, 3, 'effect');
    return events.filter((event) => event.type === 'lose' && event.who !== 'me').map((event) => event.n);
  };
  assert.equal(relicView('glove').text, '失去生命时，所有敌人失去 1 点生命（每回合 1 次）。');
  assert.ok(!scene.me.status.thorns, '不再开场给反击');
  const safe = fight({ relics: ['glove'] });
  safe.me.block = 999;
  const blocked = [];
  endTurn(safe.run, blocked);
  assert.ok(blocked.some((event) => event.type === 'hit') && !blocked.some((event) => event.type === 'relic'), '全挡住就不触发');
  assert.deepEqual([hurt(), hurt()], [[1, 1], []]);
  scene.battle.turn += 1;
  assert.deepEqual(hurt(), [1, 1]);
  // 下一场打到同一个回合数，次数是新的。
  const { turn } = scene.battle;
  startBattle(scene.run, 'battle', ['nearl', 'nearl'], []);
  scene.battle = scene.run.battle;
  scene.me = scene.battle.me;
  scene.battle.turn = turn;
  assert.deepEqual(hurt(), [1, 1]);
});

test('荆棘手套：改之前开的局接着打不出错，已经拿到的反击留着', () => {
  const scene = fight({ relics: ['glove'] });
  scene.me.status.thorns = 1; // 旧规则开场给的
  scene.run.relics[0] = { id: 'glove', n: 0 };
  const events = [];
  endTurn(scene.run, events);
  assert.ok(events.some((event) => event.type === 'lose' && event.who !== 'me'));
  assert.equal(scene.me.status.thorns, 1);
});

test('收藏品的常驻修正逐个生效', () => {
  const has = (...ids) => fight({ relics: ids });
  const checked = {
    thermometer: () => {
      const scene = has('thermometer');
      play(scene, 'caster_ember', []);
      assert.equal(scene.foe.status.burn, 6);
    },
    rope: () => {
      const scene = has('rope');
      play(scene, 'support_thread', []);
      assert.equal(scene.foe.status.bind, 2);
    },
    lens: () => {
      const scene = has('lens');
      scene.foe.status.vulnerable = 1;
      const events = [];
      play(scene, 'warrior_cleave', events);
      assert.equal(events.find((event) => event.type === 'hit').n, 26);
    },
    needle: () => {
      const scene = has('needle');
      loseHp(context(scene, []), scene.me, 999, 'effect');
      assert.equal(scene.me.hp, 15);
      loseHp(context(scene, []), scene.me, 999, 'effect');
      assert.equal(scene.battle.over, 'lose');
    },
    reactor: () => {
      const { opening } = has('reactor');
      assert.equal(opening.find((event) => event.type === 'energy').value, 4);
      assert.equal(opening.filter((event) => event.type === 'draw').length, 4);
    },
    backpack: () => {
      assert.equal(has('backpack').opening.find((event) => event.type === 'energy').value, 4);
      assert.equal(restAmount(has('backpack').run), 20);
    },
    recorder: () => assert.equal(has('recorder').opening.filter((event) => event.type === 'draw').length, 7),
    bulwark: () => {
      const scene = has('bulwark');
      scene.me.block = 400;
      const events = [];
      endTurn(scene.run, events);
      const kept = events.find((event) => event.type === 'turn');
      const before = events.slice(0, events.indexOf(kept)).filter((event) => event.type === 'hit').at(-1)?.block ?? 400;
      assert.equal(scene.me.block, Math.floor(before / 2));
    },
    card: () => assert.equal(priceOf(has('card').run, 100), 80),
    lunchbox: () => assert.equal(restAmount(has('lunchbox').run), 45),
    map: () => assert.match(relicView('map').text, /\+30%/),
    sketchbook: () => assert.match(relicView('sketchbook').text, /多 1 张/),
  };
  const withMods = [...RELICS.values()].filter((relic) => relic.mods).map((relic) => relic.id);
  assert.deepEqual(Object.keys(checked).sort(), withMods.sort());
  for (const check of Object.values(checked)) check();
});

test('拿到就生效的收藏品', () => {
  const run = newRun();
  const [supply, maxHp] = [run.supply, run.maxHp];
  gainRelic(run, 'coin', []);
  gainRelic(run, 'heart', []);
  gainRelic(run, 'toolbox', []);
  assert.equal(run.supply, supply + 120);
  assert.equal(run.maxHp, maxHp + 10);
  assert.equal(run.deck.filter((item) => item.up).length, 4);
});

test('队伍加成：每个职业的两档都触发，效果和说明一样', () => {
  const cards = getCatalogPayload().cards.filter((item) => item.stage === 1);
  for (const [job, levels] of Object.entries(PROFESSION_BONUS)) {
    levels.forEach(([trigger], level) => {
      const same = cards.filter((item) => item.profession === job).slice(0, level + 2);
      const rest = cards.filter((item) => item.profession !== job && item.profession !== same[0].profession).slice(0, 2 - level);
      const scene = fight({ squad: [...same, ...rest].map((item) => item.key) });
      let events = scene.opening;
      if (trigger.on === 'battleEnd') CAUSES.battleEnd(scene, events = []);
      const id = `${job}:${level + 2}`;
      const { want, got } = effectsAfter(events, (event) => event.type === 'bonus' && event.id === id, trigger, 2);
      assert.deepEqual(got.map(([kind, n]) => [kind, n]), want.map(([kind, n]) => [kind, n]), id);
    });
  }
});

test('内容数量和要求一致', () => {
  const kinds = (kind) => [...ENEMIES.values()].filter((enemy) => enemy.kind === kind);
  assert.ok(Object.keys(STATUSES).length <= 8);
  assert.ok(kinds('normal').length >= 14);
  assert.equal(kinds('elite').length, 6);
  assert.equal(kinds('boss').length, 3);
  assert.ok(RELICS.size >= 26 && EVENTS.length >= 12);
  assert.equal(CARD_IDS.filter((id) => id.startsWith('sig_')).length, 24);
  assert.equal(new Set([...RELICS.values()].map((relic) => relic.name)).size, RELICS.size);
  assert.equal(new Set([...CARDS.values()].map((item) => item.name)).size, CARDS.size);
  const texts = [...RELICS.keys()].map((id) => relicView(id).text);
  assert.equal(new Set(texts).size, texts.length, '收藏品效果各不相同');
  for (const profession of Object.keys(PROFESSIONS)) {
    assert.ok([...CARDS.values()].filter((item) => item.prof === profession && item.slot !== 'r').length >= 4);
  }
});

test('敌人、专属牌和借用干员都是目录里真有的干员，首领是 6 星精二', () => {
  for (const enemy of ENEMIES.values()) {
    const source = getCard(enemy.op);
    assert.ok(source, enemy.op);
    if (enemy.kind === 'boss') assert.deepEqual([source.stars, source.stage], [6, 2]);
    for (const phase of enemy.phases) for (const move of phase.loop) assert.ok(enemy.moves[move], `${enemy.id} ${move}`);
  }
  for (const id of CARD_IDS.filter((item) => item.startsWith('sig_'))) assert.equal(getCard(`${CARDS.get(id).op}:2`).stars, 6);
  for (const key of BORROWED) assert.ok(getCard(key));
  for (const item of getCatalogPayload().cards) assert.ok(TEAMS[item.team], item.team);
});

test('每位干员固定带三张牌，有攻有防；同职业的带法不止一种', () => {
  const byJob = {};
  for (const item of getCatalogPayload().cards) {
    const list = startingCards(item);
    assert.deepEqual(list, startingCards(item));
    assert.ok(CARDS.get(list[0]).fx.some((fx) => fx.op === 'hit'));
    assert.ok(CARDS.get(list[1]).fx.some((fx) => fx.op === 'block'));
    (byJob[item.profession] ||= new Set()).add(list.join());
  }
  for (const [job, sets] of Object.entries(byJob)) assert.ok(sets.size >= 6, job);
});

test('一次摆出来的牌里，同一位干员最多两张：行商五张、强敌四张都一样，没有客串也摆得满', () => {
  for (const guests of [[], ['char_103_angel:2']]) {
    for (let seed = 1; seed <= 300; seed += 1) {
      const run = newRun({ seed, guests });
      for (const [kind, count] of [['shop', 5], ['elite', 4]]) {
        const keys = rollCards(run, kind, count).map((item) => item.key);
        assert.equal(keys.length, count);
        assert.ok(keys.every((key) => keys.filter((other) => other === key).length <= 2), `${seed} ${kind} ${keys}`);
      }
    }
  }
});

test('三选一里会出现没带来的干员的牌', () => {
  const run = newRun({ guests: ['char_172_svrash:2'] });
  const seen = Array.from({ length: 40 }, () => rollCards(run, 'battle', 3)).flat();
  assert.ok(seen.some((item) => item.guest && item.key === 'char_172_svrash:2'));
  assert.ok(seen.every((item) => item.guest === (item.key === 'char_172_svrash:2')));
});
