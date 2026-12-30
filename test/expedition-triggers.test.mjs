/** 残响远征的持续牌和收藏品：到了时机就触发，次数和效果与说明一致；常驻修正逐个生效。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARD_IDS, CARDS } from '../app/expedition/content/cards.js';
import { RELICS } from '../app/expedition/content/relics.js';
import { endTurn, startBattle } from '../app/expedition/engine/battle.js';
import { drawCards, exhaustCard, gainBlock, healUnit, loseHp } from '../app/expedition/engine/effects.js';
import { gainRelic } from '../app/expedition/engine/loot.js';
import { priceOf } from '../app/expedition/engine/shop.js';
import { restAmount } from '../app/expedition/engine/rest.js';
import { triggerText } from '../app/expedition/engine/text.js';
import { val } from '../app/expedition/engine/values.js';
import { relicView } from '../app/expedition/engine/describe.js';
import { card, cast, fight, happened, newRun, numbers, promised, use } from './expedition-kit.mjs';

const context = ({ run, battle }, events) => ({ run, battle, events, src: battle.me, target: null, up: false, power: 1 });

function play(scene, id, events, extra = []) {
  const it = card(id);
  scene.battle.hand = [it, ...extra];
  scene.battle.energy = 10;
  events.push(...use(scene, it));
}

/** 让某个时机发生一次。 */
const CAUSES = {
  turnStart: (scene, events) => endTurn(scene.run, events),
  turnEnd: (scene, events) => endTurn(scene.run, events),
  discard: (scene, events) => play(scene, 'texas_back', events, [card('noise')]),
  play: (scene, events) => play(scene, 'any_cleanse', events),
  playAttack: (scene, events) => play(scene, 'texas_cut', events),
  playSkill: (scene, events) => play(scene, 'any_cleanse', events),
  exhaust: (scene, events) => exhaustCard(context(scene, events), card('noise')),
  heal: (scene, events) => healUnit(context(scene, events), scene.me, 3),
  hurt: (scene, events) => loseHp(context(scene, events), scene.me, 3, 'effect'),
  guard: (scene, events) => gainBlock(context(scene, events), scene.me, 5),
  kill: (scene, events) => loseHp(context(scene, events), scene.battle.enemies[1], 999, 'effect'),
  sword: (scene, events) => play(scene, 'texas_cut', events),
  shots: (scene, events) => play(scene, 'bullet', events),
  boom(scene, events) {
    scene.foe.bombs = [{ n: 5, left: 3 }];
    play(scene, 'w_now', events);
  },
  blocked(scene, events) {
    scene.me.block = 999;
    endTurn(scene.run, events);
  },
  shuffle(scene, events) {
    scene.battle.discard = scene.battle.draw.splice(0);
    drawCards(context(scene, events), 1);
  },
  battleEnd(scene, events) {
    scene.me.hp = 50;
    for (const enemy of scene.battle.enemies) enemy.hp = 1;
    play(scene, 'texas_rain', events);
  },
};

/** 另外六位的持续牌在 expedition-ops2.test.mjs 里测。 */
const FIRST = ['texas', 'exusiai', 'w', 'chen', 'hoshiguma', 'surtr'];
const POWERS = CARD_IDS.filter((id) => {
  const { kind, op, link } = CARDS.get(id);
  return kind === 'power' && (link || (op ? [op] : [])).every((code) => FIRST.includes(code));
});

test('持续牌：到了时机就触发，不早也不晚', () => {
  let checked = 0;
  for (const id of POWERS) {
    for (const aura of CARDS.get(id).fx.filter((fx) => fx.op === 'aura')) {
      for (const up of [false, true]) {
        const def = CARDS.get(id);
        const it = card(id, up);
        const scene = fight({ hand: [it], squad: def.link || (def.op ? [def.op] : undefined) });
        scene.me.hp = 60;
        use(scene, it);
        assert.equal(scene.battle.auras.length, 1);
        if (aura.when === 'inDusk') play(scene, 'surtr_ember', []);
        const every = val(aura.every, up) || 1;
        const events = [];
        for (let i = 0; i < every; i += 1) {
          assert.ok(!events.some((event) => event.type === 'aura_fire'), `${id} 触发早了`);
          CAUSES[aura.on](scene, events);
        }
        assert.ok(events.some((event) => event.type === 'aura_fire'), `${id}：${triggerText(aura, { up })}`);
        checked += 1;
      }
    }
  }
  assert.ok(checked >= 20);
});

test('改规则的持续牌：打出后规则记下来，列在生效的持续牌里', () => {
  for (const id of POWERS) {
    const [rule] = CARDS.get(id).fx.filter((fx) => fx.op === 'rule');
    if (!rule) continue;
    const { battle } = cast(id, { squad: [CARDS.get(id).op] });
    assert.ok(battle.rules[rule.id] >= 1, id);
    assert.equal(battle.auras.length, 1, id);
  }
});

test('只管这回合的效果到回合末就没了', () => {
  const scene = cast('exusiai_overload', { squad: ['exusiai'] });
  assert.equal(scene.battle.rules.overload, 1);
  endTurn(scene.run, []);
  assert.equal(scene.battle.rules.overload, 0);
  const game = cast('w_game');
  play(game, 'any_cleanse', []);
  assert.equal(game.battle.enemies.flatMap((enemy) => enemy.bombs || []).length, 1, '打出它自己不算');
  endTurn(game.run, []);
  assert.equal(game.battle.auras.length, 0);
});

test('收藏品的触发：时机、次数和效果都和说明一样', () => {
  for (const [id, { triggers = [], needs }] of RELICS) {
    for (const trigger of triggers) {
      const strong = trigger.when === 'strongFight';
      const scene = fight({ relics: [id], kind: strong ? 'elite' : 'battle', squad: needs ? [needs] : undefined });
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
      const at = events.findIndex((event) => event.type === 'relic' && event.id === id);
      assert.ok(at >= 0, `${id} 没有触发`);
      const want = promised(triggerText(trigger));
      const got = happened(events.slice(at + 1), trigger.on === 'kill' ? 1 : 2).slice(0, want.length);
      assert.ok(want.length > 0, id);
      // 后面紧跟着的抽牌可能并在一起，抽牌只要求够数。
      const strip = (list) => list.map(([kind, n], index) => [kind, kind === 'draw' ? Math.min(n, want[index][1]) : n]);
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

test('荆棘手套：每回合一次，全挡住不算，换一场重新计', () => {
  const scene = fight({ relics: ['glove'] });
  const hurt = () => {
    const events = [];
    loseHp(context(scene, events), scene.me, 3, 'effect');
    return events.filter((event) => event.type === 'lose' && event.who !== 'me').map((event) => event.n);
  };
  assert.deepEqual([hurt(), hurt()], [[1, 1], []]);
  scene.battle.turn += 1;
  assert.deepEqual(hurt(), [1, 1]);
  const safe = fight({ relics: ['glove'] });
  safe.me.block = 999;
  const blocked = [];
  endTurn(safe.run, blocked);
  assert.ok(blocked.some((event) => event.type === 'hit') && !blocked.some((event) => event.type === 'relic'));
  // 下一场打到同一个回合数，次数是新的。
  const { turn } = scene.battle;
  startBattle(scene.run, 'battle', ['soldier', 'soldier'], []);
  Object.assign(scene, { battle: scene.run.battle, me: scene.run.battle.me });
  scene.battle.turn = turn;
  assert.deepEqual(hurt(), [1, 1]);
});

test('收藏品的常驻修正逐个生效', () => {
  const has = (...ids) => fight({ relics: ids });
  const opened = (id, type) => has(id).opening.filter((event) => event.type === type);
  const checked = {
    thermometer: () => {
      const scene = has('thermometer');
      const ember = { op: 'status', id: 'burn', n: 2 };
      scene.battle.auras = [{ uid: 'a1', card: null, key: '', up: false, power: 1, fx: { on: 'play', fx: [{ ...ember, to: 'foes' }] }, n: 0 }];
      play(scene, 'any_cleanse', []);
      assert.equal(scene.foe.status.burn, 3);
    },
    rope: () => {
      const scene = has('rope');
      play(scene, 'any_net', []);
      assert.equal(scene.foe.status.bind, 3);
    },
    lens: () => {
      const scene = has('lens');
      scene.foe.status.vulnerable = 1;
      const events = [];
      play(scene, 'any_support', events);
      assert.equal(numbers(events)[0], 35);
    },
    needle: () => {
      const scene = has('needle');
      loseHp(context(scene, []), scene.me, 999, 'effect');
      assert.equal(scene.me.hp, 15);
      loseHp(context(scene, []), scene.me, 999, 'effect');
      assert.equal(scene.battle.over, 'lose');
    },
    reactor: () => {
      assert.equal(opened('reactor', 'energy')[0].value, 4);
      assert.equal(opened('reactor', 'draw').length, 4);
    },
    backpack: () => {
      assert.equal(opened('backpack', 'energy')[0].value, 4);
      assert.equal(restAmount(has('backpack').run), 20);
    },
    recorder: () => assert.equal(opened('recorder', 'draw').length, 7),
    bulwark: () => {
      const scene = has('bulwark');
      scene.me.block = 400;
      const events = [];
      endTurn(scene.run, events);
      const before = events.filter((event) => event.type === 'hit').at(-1).block;
      assert.equal(scene.me.block, Math.floor(before / 2));
    },
    card: () => assert.equal(priceOf(has('card').run, { price: 100 }), 80),
    lunchbox: () => assert.equal(restAmount(has('lunchbox').run), 45),
    map: () => assert.match(relicView('map').text, /\+30%/),
    sketchbook: () => assert.match(relicView('sketchbook').text, /多 1 张/),
  };
  const withMods = [...RELICS.values()].filter((relic) => relic.mods).map((relic) => relic.id);
  assert.deepEqual(withMods.filter((id) => !checked[id]), []);
  for (const check of Object.values(checked)) check();
});

test('拿到就生效的收藏品；名字和效果各不相同', () => {
  const run = newRun();
  const [supply, maxHp] = [run.supply, run.maxHp];
  gainRelic(run, 'coin', []);
  gainRelic(run, 'heart', []);
  gainRelic(run, 'toolbox', []);
  assert.deepEqual([run.supply, run.maxHp], [supply + 120, maxHp + 10]);
  assert.equal(run.deck.filter((item) => item.up).length, 4);
  const list = [...RELICS.keys()].map(relicView);
  assert.equal(new Set(list.map((relic) => relic.name)).size, list.length);
  assert.equal(new Set(list.map((relic) => relic.text)).size, list.length);
});
