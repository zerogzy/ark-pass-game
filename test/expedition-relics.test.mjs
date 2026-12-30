/** 收藏品：每一件的每条触发到了时机才生效、次数对得上；没有对应机制不出现；改规则的和战斗之外的逐件测。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ACE, CARDS } from '../app/expedition/content/cards.js';
import { BOSS_RELICS, NORMAL_RELICS, OP_TAGS, RELIC_TAGS, RELICS } from '../app/expedition/content/relics.js';
import { OPERATORS } from '../app/expedition/content/roster.js';
import { endTurn, startBattle } from '../app/expedition/engine/battle.js';
import { relicView } from '../app/expedition/engine/describe.js';
import { loseHp } from '../app/expedition/engine/effects.js';
import { gaugeOf } from '../app/expedition/engine/gauges.js';
import { gainRelic, rollRelics } from '../app/expedition/engine/loot.js';
import { note } from '../app/expedition/engine/notes.js';
import { RULE_RELICS } from '../app/expedition/engine/ops/relics.js';
import { openRest, restAmount } from '../app/expedition/engine/rest.js';
import { perform } from '../app/expedition/engine/run.js';
import { priceOf } from '../app/expedition/engine/shop.js';
import { costOf } from '../app/expedition/engine/traits.js';
import { fire } from '../app/expedition/engine/triggers.js';
import { modOf } from '../app/expedition/engine/values.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { fight, makeCard, newRun } from './expedition-rooms-kit.mjs';

const CUT = 'texas_cut'; // 1 费，造成 6 点伤害
const contextOf = ({ run, battle, foe }, events) => (
  { run, battle, events, src: battle.me, target: foe, up: false, power: 1, depth: 0, key: '', by: null, act: 'skill', card: null }
);
const play = (scene, card, target = 'e1') => perform(scene.run, { type: 'play', uid: card.uid, target });
const flashes = (events, id) => events.filter((event) => event.type === 'relic' && event.id === id).length;
const squadFor = ({ needs }) => (needs ? [[needs].flat()[0]] : ['chen']);

/** 让条件成立；返回 false 的是一开始就成立的。 */
const MEET = {
  emptyHand: ({ battle }) => { battle.hand = []; },
  wholeBlock: () => {},
  unhurt: ({ battle }) => { battle.wounds = 0; },
  block8: ({ me }) => { me.block = 8; },
  block20: ({ me }) => { me.block = 20; },
  lowHp: ({ me }) => { me.hp = 20; },
  leanDeck: ({ run }) => { run.deck = run.deck.slice(0, 15); },
  foeHeld: ({ battle, foe }) => { foe.heldTurn = battle.turn; },
  strongFight: ({ battle }) => { battle.kind = 'elite'; },
  sword5: ({ battle }) => { battle.gauge = { ...battle.gauge, sword: 5 }; },
  inDusk: ({ me }) => { me.status.dusk = 1; },
  hasFlow: () => {}, // 流形开场就在
  foeAfloat: ({ foe }) => { foe.status.afloat = 1; },
  quiet: ({ battle }) => { battle.attacks = 0; },
  foeFrozen: ({ foe }) => { foe.status.frozen = 1; },
  anyLow: ({ foe }) => { foe.hp = 100; },
  foePoisoned: ({ foe }) => { foe.status.venom = 3; },
};
const BREAK = {
  emptyHand: ({ battle }) => { battle.hand = [makeCard('noise')]; },
  unhurt: ({ battle }) => { battle.wounds = 1; },
  block8: ({ me }) => { me.block = 7; },
  block20: ({ me }) => { me.block = 19; },
  sword5: ({ battle }) => { battle.gauge = { ...battle.gauge, sword: 4 }; },
  quiet: ({ battle }) => { battle.attacks = 5; },
  lowHp: ({ me }) => { me.hp = 60; },
  leanDeck: ({ run }) => { run.deck = [...run.deck, ...run.deck]; },
  foeHeld: () => {},
  strongFight: () => {},
  inDusk: () => {},
  foeAfloat: () => {},
  foeFrozen: () => {},
  anyLow: () => {},
  foePoisoned: () => {},
  wholeBlock: () => {},
};

for (const [id, relic] of RELICS) {
  for (const trigger of relic.triggers || []) {
    test(`${relic.name}：${relicView(id).text}`, () => {
      const scene = fight({ relics: [id], squad: squadFor(relic) });
      const cause = (whole = true) => {
        const events = [];
        fire({ ...contextOf(scene, events), whole, lost: 3, blocked: 3 }, trigger.on);
        return events;
      };
      const holder = scene.run.relics[0];
      const reset = () => {
        for (const key of ['n', 'used', 'turn']) holder[key] = 0;
        scene.battle.hand = [makeCard(CUT), makeCard(CUT)];
        scene.me.hp = 60;
      };
      if (trigger.on === 'battleStart') {
        assert.ok(flashes(scene.opening, id) >= 1);
        return;
      }
      if (trigger.when && BREAK[trigger.when]) {
        reset();
        BREAK[trigger.when](scene);
        for (let i = 0; i < (trigger.every || 1); i += 1) assert.equal(flashes(cause(false), id), 0, '条件不成立不该生效');
      }
      reset();
      MEET[trigger.when]?.(scene);
      for (let i = 1; i < (trigger.every || 1); i += 1) assert.equal(flashes(cause(), id), 0, '次数没到就生效了');
      const events = cause();
      const at = events.findIndex((event) => event.type === 'relic' && event.id === id);
      assert.ok(at >= 0, '没有生效');
      const delayed = scene.battle.later.length || Object.values(scene.battle.ops).length || scene.battle.hand.some((card) => card.cut);
      assert.ok(events.length > at + 1 || delayed || id === 'ash', '生效了却什么都没发生');
      if (!trigger.limit) return;
      let more = 0;
      for (let i = 0; i < 40 && !scene.battle.over; i += 1) {
        MEET[trigger.when]?.(scene);
        more += flashes(cause(), id);
      }
      assert.equal(more, trigger.limit - 1, '每回合次数不对');
    });
  }
}

/** 改规则的几件，一件一个。 */
const RULE_TESTS = {
  domino() {
    const [a, b, c] = [makeCard('any_swap'), makeCard(CUT), makeCard('texas_dagger')];
    const scene = fight({ relics: ['domino'], hand: [makeCard('any_mark'), b, c, a] });
    play(scene, scene.battle.hand[0]);
    assert.equal(flashes(play(scene, b), 'domino'), 1, '0 费后 1 费');
    assert.equal(flashes(play(scene, c), 'domino'), 0, '每回合只有一次');
    endTurn(scene.run, []);
    const again = [makeCard('any_mark'), makeCard(CUT)];
    scene.battle.hand = again;
    play(scene, again[0]);
    assert.equal(flashes(play(scene, again[1]), 'domino'), 1, '下回合又有');
  },

  fifth() {
    const scene = fight({ relics: ['fifth'], hand: Array.from({ length: 7 }, () => makeCard(CUT)) });
    const lost = [...scene.battle.hand].map((card) => {
      const { hp } = scene.foe;
      play(scene, card);
      return hp - scene.foe.hp;
    });
    assert.deepEqual(lost, [6, 6, 6, 6, 6, 12, 6]);
  },

  spring() {
    const scene = fight({ relics: ['spring'], hand: [makeCard(CUT), makeCard(CUT)] });
    const [first, second] = scene.battle.hand;
    assert.equal(publicRun(scene.run).battle.hand[0].preview.e1[0].total, 12);
    play(scene, first);
    play(scene, second);
    assert.equal(scene.foe.maxHp - scene.foe.hp, 18);
    assert.equal(scene.opening.filter((event) => event.type === 'draw').length, 5);
  },

  anchor() {
    const scene = fight({ relics: ['anchor'] });
    scene.battle.energy = 5;
    endTurn(scene.run, []);
    assert.equal(scene.battle.energy, 4);
    scene.battle.energy = 0;
    endTurn(scene.run, []);
    assert.equal(scene.battle.energy, 3);
  },

  tassel() {
    const card = makeCard('chen_draw');
    const scene = fight({ relics: ['tassel'], squad: ['chen'], hand: [card] });
    scene.battle.gauge = { ...scene.battle.gauge, sword: 6 };
    play(scene, card);
    assert.equal(gaugeOf(scene.battle, 'sword'), 3, '留下 2 点，打中一段又攒 1 点');
  },

  rain_shard() {
    const [swap, one, two] = [makeCard('texas_swap'), makeCard(CUT, { chip: 'nimble' }), makeCard(CUT, { chip: 'nimble' })];
    const scene = fight({ relics: ['rain_shard'], squad: ['texas'], hand: [swap, one, two], enemies: ['greatsword'] });
    play(scene, swap);
    while (scene.battle.asks.length) perform(scene.run, { type: 'pick', uids: [scene.battle.hand[0].uid] });
    assert.equal(scene.foe.maxHp - scene.foe.hp, 12);
  },

  wolf_tag() {
    const [nimble, plain] = [makeCard(CUT, { chip: 'nimble' }), makeCard(CUT)];
    const scene = fight({ relics: ['wolf_tag'], squad: ['texas'], hand: [nimble, plain] });
    endTurn(scene.run, []);
    const uids = scene.battle.hand.map((card) => card.uid);
    assert.deepEqual([uids.includes(nimble.uid), uids.includes(plain.uid)], [true, false]);
  },

  suitcase() {
    const hand = [makeCard(CUT), makeCard(CUT)];
    const scene = fight({ relics: ['suitcase'], hand });
    endTurn(scene.run, []);
    assert.deepEqual(scene.battle.hand.map((card) => card.uid).slice(0, 2), hand.map((card) => card.uid));
    assert.equal(scene.battle.hand.length, 8);
  },

  crown() {
    const ace = [...CARDS.values()].find((def) => def.op === 'chen' && def.tier === ACE && def.cost > 0);
    const hand = [makeCard(ace.id), makeCard(ace.id)];
    const scene = fight({ relics: ['crown'], squad: ['chen'], hand });
    assert.deepEqual(hand.map((card) => costOf(scene.run, card)), [ace.cost - 1, ace.cost - 1]);
    play(scene, hand[0]);
    assert.equal(costOf(scene.run, hand[1]), ace.cost);
    endTurn(scene.run, []);
    assert.equal(costOf(scene.run, hand[1]), ace.cost - 1);
  },
};
for (const id of RULE_RELICS) test(`改规则：${RELICS.get(id).name}，${relicView(id).text}`, RULE_TESTS[id]);

/** 战斗之外起作用的。 */
const holding = (id) => Object.assign(newRun(), { relics: [{ id, n: 0 }] });
const tell = (run, what, data) => {
  const events = [];
  note(run, what, data, events);
  return events;
};
const OUTSIDE_TESTS = {
  coin(run) {
    const { supply } = run;
    tell(run, 'shop_left', { spent: 30 });
    assert.equal(run.supply, supply);
    tell(run, 'shop_left', { spent: 0 });
    assert.equal(run.supply, supply + 40);
  },
  heart(run) {
    const { maxHp } = run;
    tell(run, 'battle_won', { kind: 'battle' });
    tell(run, 'battle_won', { kind: 'elite' });
    assert.equal(run.maxHp, maxHp + 2);
  },
  toolbox(run) {
    tell(run, 'act', { act: 2 });
    assert.equal(run.deck.filter((card) => card.up).length, 1);
  },
  stamp(run) {
    for (const kind of ['event', 'battle', 'event']) tell(run, 'node', { kind });
    assert.equal(run.chips.length, 0);
    tell(run, 'node', { kind: 'event' });
    assert.equal(run.chips.length, 1);
  },
  vaultkey(run) {
    tell(run, 'act', { act: 2 });
    assert.equal(run.relics.length, 2);
  },
  scissors(run) {
    const { maxHp } = run;
    run.screen = 'rest';
    openRest(run);
    perform(run, { type: 'trim', uid: run.deck[0].uid });
    assert.equal(run.maxHp, maxHp + 2);
  },
};
for (const [id, { outside, name }] of RELICS) if (outside) test(`行路：${name}`, () => OUTSIDE_TESTS[id](holding(id)));

const MOD_TESTS = {
  burnPlus: () => {
    const scene = fight({ relics: ['stove', 'thermometer'] });
    fire(contextOf(scene, []), 'exhaust');
    assert.equal(scene.foe.status.burn, 2);
  },
  bindPlus: () => {
    const net = makeCard('any_net', { key: '' });
    const scene = fight({ relics: ['rope'], hand: [net] });
    play(scene, net);
    assert.equal(scene.foe.status.bind, 3);
  },
  vulnerable: () => {
    const card = makeCard(CUT);
    const scene = fight({ relics: ['lens'], hand: [card] });
    scene.foe.status.vulnerable = 1;
    play(scene, card);
    assert.equal(scene.foe.maxHp - scene.foe.hp, 10);
  },
  revive: () => {
    const scene = fight({ relics: ['needle'] });
    loseHp(contextOf(scene, []), scene.me, 999, 'effect');
    assert.equal(scene.me.hp, 10);
    loseHp(contextOf(scene, []), scene.me, 999, 'effect');
    assert.equal(scene.battle.over, 'lose');
  },
  energy: () => assert.equal(fight({ relics: ['reactor'] }).opening.find((event) => event.type === 'energy').value, 4),
  draw: () => assert.equal(fight({ relics: ['recorder'] }).opening.filter((event) => event.type === 'draw').length, 6),
  price: () => assert.equal(priceOf(holding('card'), { price: 100 }), 80),
  restHeal: () => assert.ok(restAmount(holding('lunchbox')) > restAmount(newRun())),
  supply: () => assert.equal(modOf(holding('map'), 'supply'), 0.2),
  choices: () => assert.equal(modOf(holding('sketchbook'), 'choices'), 1),
  keepBlock: () => {
    const scene = fight({ relics: ['bulwark'], squad: ['chen'] });
    scene.me.block = 400;
    const events = [];
    endTurn(scene.run, events);
    assert.equal(scene.me.block, Math.floor(events.filter((event) => event.type === 'hit').at(-1).block / 4));
  },
};
test('常驻修正每一种都生效', () => {
  const used = new Set([...RELICS.values()].flatMap((relic) => Object.keys(relic.mods || {})));
  assert.deepEqual([...used].sort(), Object.keys(MOD_TESTS).sort());
  for (const check of Object.values(MOD_TESTS)) check();
});

test('没有对应机制就不出现：挨个单带每位干员，掉出来的都用得上', () => {
  for (const code of OPERATORS.keys()) {
    const run = newRun({ squad: [code] });
    const all = rollRelics(run, 999);
    assert.ok(all.every((id) => [RELICS.get(id).needs || code].flat().includes(code)));
    const own = all.filter((id) => RELICS.get(id).needs);
    assert.ok(own.length >= 4 && own.length <= 6, `${code} ${own.length}`);
    assert.ok(!all.includes('thermometer'), '手里没有灼燃的来源');
    assert.equal(new Set(all).size, all.length);
  }
  assert.ok(rollRelics(holding('stove'), 999).includes('thermometer'));
});

test('一共一百多件：每个流派至少 6 件，首领 12 件，名字和说明都不重复', () => {
  const list = [...RELICS.keys()].map(relicView);
  assert.ok(list.length >= 100 && list.length <= 120, String(list.length));
  assert.equal(BOSS_RELICS.length, 12);
  assert.equal(list.length, NORMAL_RELICS.length + BOSS_RELICS.length + 2);
  for (const tag of Object.keys(RELIC_TAGS)) assert.ok(list.filter((relic) => relic.tag === tag).length >= 6, tag);
  for (const key of ['name', 'text']) assert.equal(new Set(list.map((relic) => relic[key])).size, list.length);
  assert.ok(list.every((relic) => relic.text && RELIC_TAGS[relic.tag]));
  const flat = NORMAL_RELICS.filter((id) => RELICS.get(id).triggers?.some(({ on }) => on === 'battleStart'));
  assert.deepEqual(flat, [], '普通收藏品不做「开局加几点」');
});

test('每位干员对应的流派：第一个就是 TA 的专属收藏品最多的那个', () => {
  assert.deepEqual(Object.keys(OP_TAGS).sort(), [...OPERATORS.keys()].sort());
  for (const [code, tags] of Object.entries(OP_TAGS)) {
    assert.ok(tags.length >= 2 && tags.every((tag) => RELIC_TAGS[tag]), code);
    const own = [...RELICS.values()].filter((relic) => [relic.needs].flat().includes(code));
    assert.ok(own.filter((relic) => relic.tag === tags[0]).length * 2 >= own.length, code);
    assert.ok(own.every((relic) => tags.includes(relic.tag)), code);
  }
});

test('同一流派已经有几件，更容易再遇到同伴', () => {
  const count = (relics) => {
    let hits = 0;
    for (let seed = 1; seed <= 400; seed += 1) {
      const run = Object.assign(newRun({ seed }), { relics: relics.map((id) => ({ id, n: 0 })) });
      hits += rollRelics(run, 1).filter((id) => RELICS.get(id).tag === 'exhaust').length;
    }
    return hits;
  };
  assert.ok(count(['stove', 'compost']) > count(['watch', 'card']) * 0.9);
});

test('拿到就生效的；每回合次数换一场重新计', () => {
  const run = newRun();
  gainRelic(run, 'toolbox', []);
  assert.equal(run.deck.filter((card) => card.up).length, 1);
  gainRelic(run, 'contract', []);
  assert.equal(run.deck.filter((card) => card.id === 'noise').length, 4);
  const scene = fight({ relics: ['glove'] });
  const hurt = () => {
    const events = [];
    loseHp(contextOf(scene, events), scene.run.battle.me, 3, 'effect');
    return flashes(events, 'glove');
  };
  assert.deepEqual([hurt(), hurt()], [1, 0]);
  startBattle(scene.run, 'battle', ['greatsword'], []);
  Object.assign(scene, { battle: scene.run.battle, foe: scene.run.battle.enemies[0] });
  assert.equal(hurt(), 1);
});
