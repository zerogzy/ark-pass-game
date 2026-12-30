/** 残响远征的持续牌：到了时机就触发，次数和效果与说明一致。收藏品在 expedition-relics.test.mjs 里测。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARD_IDS, CARDS } from '../app/expedition/content/cards.js';
import { endTurn } from '../app/expedition/engine/battle.js';
import { drawCards, exhaustCard, gainBlock, healUnit, loseHp } from '../app/expedition/engine/effects.js';
import { triggerText } from '../app/expedition/engine/text.js';
import { val } from '../app/expedition/engine/values.js';
import { card, cast, fight, use } from './expedition-kit.mjs';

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
